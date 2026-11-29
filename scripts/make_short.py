"""One-command Roblox Short pipeline.

    python scripts/make_short.py stories/<slug>.py            # voice+music+SFX -> scenes -> checks -> typecheck
    python scripts/make_short.py stories/<slug>.py --stills   # + preview stills (one per camera shot) + contact sheets
    python scripts/make_short.py stories/<slug>.py --render   # + final 1080x1920 MP4 -> out/<slug>.mp4
    --skip-tts      reuse public/soundtrack.wav + kokoro-cues.json (only when BEATS/SFX/MUSIC did not change)
    --frames 120,480  render these stills instead of one per shot
    --force         render even if rule checks report problems

A story file defines TITLE, BEATS, SFX, MUSIC, CAST and scenes(T). See .agents/skills/roblox-shorts-director/SKILL.md.
"""
from __future__ import annotations

import argparse
import importlib.util
import json
import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "scripts"))
os.chdir(ROOT)

from shorts.audio import build_soundtrack, resolve_time  # noqa: E402
from shorts.scene import FPS, write_story  # noqa: E402

REMOTION = ["node", os.path.join("node_modules", "@remotion", "cli", "remotion-cli.js")]
BUNDLE = os.path.join("out", "bundle")


class Timing:
    """Frame lookups for scenes(T): T.B['b3'] start frame, T.E['b3'] end frame, T.END, T.f('b3+0.5')."""

    def __init__(self, cues):
        self.cues = cues
        self.timings = cues["beatTimings"]
        self.B = {k: v["startFrame"] for k, v in self.timings.items()}
        self.E = {k: v["endFrame"] for k, v in self.timings.items()}
        self.END = cues["durationInFrames"]

    def f(self, ref) -> int:
        return int(round(resolve_time(ref, self.timings) * FPS))


def run(cmd, **kw):
    print("$", " ".join(cmd))
    return subprocess.run(cmd, check=True, **kw)


def load_story(path):
    spec = importlib.util.spec_from_file_location("story", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    for name in ("TITLE", "BEATS", "CAST", "scenes"):
        if not hasattr(mod, name):
            sys.exit(f"{path}: missing {name}")
    return mod


def still_frames(scenes):
    frames = []
    for sc in scenes:
        for s in sc["cameraShots"]:
            frames.append((s["startFrame"] + s["endFrame"]) // 2)
    return sorted(set(frames))


def contact_sheets(paths, out_dir, per_row=6):
    from PIL import Image

    sheets = []
    for n in range(0, len(paths), per_row * 2):
        chunk = paths[n: n + per_row * 2]
        rows = (len(chunk) + per_row - 1) // per_row
        sheet = Image.new("RGB", (270 * per_row, 480 * rows), "black")
        for i, p in enumerate(chunk):
            sheet.paste(Image.open(p).resize((270, 480)), ((i % per_row) * 270, (i // per_row) * 480))
        out = os.path.join(out_dir, f"sheet-{n // (per_row * 2) + 1}.png")
        sheet.save(out)
        sheets.append(out)
    return sheets


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("story")
    ap.add_argument("--skip-tts", action="store_true")
    ap.add_argument("--stills", action="store_true")
    ap.add_argument("--render", action="store_true")
    ap.add_argument("--frames", default="")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--gl", default="")
    args = ap.parse_args()

    gl_backend = args.gl or os.environ.get("REMOTION_GL") or (
        ("angle" if os.environ.get("DISPLAY") else "angle-egl")
        if sys.platform.startswith("linux") and os.path.exists("/data/data/com.termux")
        else ("angle" if os.environ.get("DISPLAY") else "swiftshader")
    )

    mod = load_story(args.story)
    slug = os.path.splitext(os.path.basename(args.story))[0]

    # 1. Audio: narration + captions + music + SFX
    cues_path = os.path.join("public", "kokoro-cues.json")
    if args.skip_tts and os.path.exists(cues_path):
        cues = json.load(open(cues_path, encoding="utf-8"))
        print(f"Reusing {cues_path} ({cues['durationInFrames']} frames)")
    else:
        cues = build_soundtrack(mod.BEATS, getattr(mod, "SFX", []), getattr(mod, "MUSIC", None))

    # 2. Scenes -> src/story/currentStory.ts + rule checks
    scenes = mod.scenes(Timing(cues))
    problems = write_story(
        mod.TITLE, scenes, mod.CAST, cues,
        hide_captions=getattr(mod, "HIDE_CAPTIONS", False),
        end_card_text=getattr(mod, "END_CARD_TEXT", None),
    )
    if problems:
        print("\nRULE CHECKS FAILED:")
        for p in problems:
            print("  " + p)
    else:
        print("Rule checks: OK (scenes contiguous, cuts every 1-3.5 s, no overlapping actors)")

    # 3. Typecheck
    run(["node", os.path.join("node_modules", "typescript", "bin", "tsc"), "-p", "."])
    if problems and not args.force and (args.stills or args.render):
        if args.render:
            sys.exit("Fix the rule problems above (or pass --force) before rendering.")

    if not (args.stills or args.render):
        return

    # 4. Bundle once, then stills / render from the bundle
    run(REMOTION + ["bundle", "src/index.ts", f"--out-dir={BUNDLE}"], stdout=subprocess.DEVNULL)

    if args.stills:
        out_dir = os.path.join("out", "preview", slug)
        os.makedirs(out_dir, exist_ok=True)
        for f in os.listdir(out_dir):
            os.remove(os.path.join(out_dir, f))
        frames = [int(x) for x in args.frames.split(",") if x.strip()] or still_frames(scenes)
        paths = []
        for fr in frames:
            p = os.path.join(out_dir, f"f{fr:05d}.png")
            run(REMOTION + ["still", BUNDLE, "RobloxShort", p, f"--frame={fr}", f"--gl={gl_backend}", "--scale=0.5"],
                stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
            paths.append(p)
        for s in contact_sheets(paths, out_dir):
            print("Contact sheet:", s)

    if args.render:
        import re
        import time

        out = getattr(mod, "OUTPUT_PATH", os.path.join("out", f"{slug}.mp4"))
        scenes_dir = os.path.join("out", "scenes") if slug == "pickles_part1" else os.path.join("out", f"scenes_{slug}")
        os.makedirs(scenes_dir, exist_ok=True)
        subprocess.run(["pkill", "-9", "-f", "[t]ype=gpu-process"], check=False)

        total_frames = cues["durationInFrames"]
        total_sec = cues["durationSeconds"]
        progress_file = os.path.join("out", "render_progress.log")
        start_time = time.time()

        with open(progress_file, "w") as pf:
            pf.write(f"START total_frames={total_frames} total_sec={total_sec} scenes={len(scenes)}\n")

        last_milestone = 0
        scene_Raw_files = []
        scene_mp4_files = []

        for idx, sc in enumerate(scenes, start=1):
            sc_name = f"scene_{idx:02d}"
            sc_mp4 = os.path.join(scenes_dir, f"{sc_name}.mp4")
            sc_raw = os.path.join(scenes_dir, f"_{sc_name}_raw.mp4")
            s_start = int(sc["startFrame"])
            s_end = int(sc["endFrame"])
            s_len = max(1, s_end - s_start)

            scene_mp4_files.append(sc_mp4)
            scene_Raw_files.append(sc_raw)

            # Resume support: if scene_XX.mp4 already exists and is non-empty, skip rendering it!
            if os.path.exists(sc_mp4) and os.path.getsize(sc_mp4) > 10000:
                print(f"[SKIP] {sc_mp4} already exists ({s_start}..{s_end - 1})")
                pct = int((s_end / total_frames) * 100)
                while pct >= last_milestone + 10 and last_milestone < 100:
                    last_milestone += 10
                    done_f = int(round((last_milestone / 100.0) * total_frames))
                    rem_f = total_frames - done_f
                    msg = f"[RENDER PROGRESS] {last_milestone}% | Done: {done_f}/{total_frames} frames | Remaining: {rem_f} frames | ETA: resumed\n"
                    print(msg, flush=True)
                    with open(progress_file, "a") as pf:
                        pf.write(msg)
                continue

            # Render scene in 100-frame chunks with per-chunk resume support
            CHUNK_FRAMES = 100
            chunk_files = []
            for c_start in range(s_start, s_end, CHUNK_FRAMES):
                c_end = min(s_end, c_start + CHUNK_FRAMES)
                c_len = c_end - c_start
                c_mp4 = os.path.join(scenes_dir, f"_{sc_name}_c_{c_start}_{c_end - 1}.mp4")
                chunk_files.append(c_mp4)
                if os.path.exists(c_mp4) and os.path.getsize(c_mp4) > 5000:
                    print(f"[SKIP CHUNK] {c_mp4} ({c_start}..{c_end - 1})", flush=True)
                    continue

                render_cmd = REMOTION + [
                    "render", BUNDLE, "RobloxShort", c_mp4,
                    f"--frames={c_start}-{c_end - 1}",
                    f"--gl={gl_backend}", "--concurrency=1", "--scale=1", "--muted", "--timeout=120000", "--log=verbose"
                ]
                print("$", " ".join(render_cmd), flush=True)
                proc = subprocess.Popen(render_cmd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, bufsize=1)

                for line in proc.stdout:
                    sys.stdout.write(line)
                    sys.stdout.flush()
                    m = re.search(r"Rendered\s+(\d+)\s*/\s*(\d+)", line) or re.search(r"(\d+)\s*/\s*(\d+)", line)
                    if m:
                        cur_c, tot_c = int(m.group(1)), int(m.group(2))
                        if tot_c == c_len:
                            global_cur = c_start + cur_c
                            pct = int((global_cur / total_frames) * 100)
                            if pct >= last_milestone + 10 and last_milestone < 100:
                                last_milestone = (pct // 10) * 10
                                elapsed = max(1.0, time.time() - start_time)
                                fps_rate = max(0.05, (global_cur - s_start) / elapsed) if global_cur > s_start else 0.1
                                rem_frames = max(0, total_frames - global_cur)
                                eta_sec = int(round(rem_frames / fps_rate))
                                msg = (
                                    f"[RENDER PROGRESS] {last_milestone}% | "
                                    f"Done: {global_cur}/{total_frames} frames | "
                                    f"Remaining: {rem_frames} frames | "
                                    f"Elapsed: {int(elapsed)}s | ETA: {eta_sec}s ({eta_sec // 60}m {eta_sec % 60}s)\n"
                                )
                                print(f"\n{'='*60}\n{msg}{'='*60}\n", flush=True)
                                with open(progress_file, "a") as pf:
                                    pf.write(msg)

                proc.wait()
                subprocess.run(["pkill", "-9", "-f", "[t]ype=gpu-process"], check=False)
                if proc.returncode != 0:
                    sys.exit(f"Render failed on {sc_name} chunk {c_start}..{c_end - 1} with return code {proc.returncode}")

            if len(chunk_files) == 1:
                os.replace(chunk_files[0], sc_raw)
            else:
                c_list = os.path.join(scenes_dir, f"_{sc_name}_chunks.txt")
                with open(c_list, "w") as cf:
                    for cp in chunk_files:
                        cf.write(f"file '{os.path.abspath(cp)}'\n")
                run(["ffmpeg", "-y", "-hide_banner", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", c_list, "-c", "copy", sc_raw])
                for cp in chunk_files:
                    if os.path.exists(cp):
                        os.remove(cp)
                if os.path.exists(c_list):
                    os.remove(c_list)

            # Convert scene clip to strict CFR 1080x1920 @ 30fps with its audio slice into out/scenes/scene_XX.mp4
            t_start = s_start / FPS
            t_dur = s_len / FPS
            run([
                "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
                "-i", sc_raw,
                "-ss", f"{t_start:.4f}", "-t", f"{t_dur:.4f}", "-i", os.path.join("public", "soundtrack.wav"),
                "-vf", "scale=1080:1920:flags=lanczos", "-r", "30", "-fps_mode", "cfr",
                "-c:v", "libx264", "-profile:v", "high", "-level:v", "4.1", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
                "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
                "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-ac", "2", "-shortest", sc_mp4,
            ])
            if os.path.exists(sc_raw):
                os.remove(sc_raw)
            print(f"[SCENE DONE] {sc_mp4} ({s_start}..{s_end - 1})", flush=True)
            with open(progress_file, "a") as pf:
                pf.write(f"[SCENE DONE] {sc_name} ({s_end}/{total_frames} frames)\n")

        # Join all scene clips in order into out/pickles_part1.mp4 with continuous soundtrack
        concat_list = os.path.join(scenes_dir, "concat_list.txt")
        with open(concat_list, "w") as cf:
            for mp4_path in scene_mp4_files:
                cf.write(f"file '{os.path.abspath(mp4_path)}'\n")

        joined_muted = os.path.join("out", f"_{slug}_joined_video.mp4")
        run([
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-f", "concat", "-safe", "0", "-i", concat_list,
            "-an", "-c:v", "copy", joined_muted,
        ])
        run([
            "ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
            "-i", joined_muted,
            "-i", os.path.join("public", "soundtrack.wav"),
            "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-ac", "2",
            "-movflags", "+faststart", "-shortest", out,
        ])
        if os.path.exists(joined_muted):
            os.remove(joined_muted)
        with open(progress_file, "a") as pf:
            pf.write(f"COMPLETED {out}\n")
        print("Rendered:", out, flush=True)


if __name__ == "__main__":
    main()
