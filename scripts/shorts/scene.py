"""Scene engine: keyframe/camera helpers, rule checks and the TypeScript story writer.

A story's `scenes(T)` function builds plain dicts with these helpers; `write_story()` checks them
(actor spacing, 2-3 s camera cuts, shot coverage) and writes src/story/currentStory.ts.
"""
from __future__ import annotations

import math

FPS = 30
HALF = math.pi / 2          # rotationY: 0 faces the camera (+Z), HALF faces +X (screen right), -HALF faces -X
OFF = [0, -80, 0]           # parking spot for an actor that is swapped out (other hair, crown, ...)
MIN_GAP = 4.5               # min distance between two actor centers (an R6 actor is ~4 studs wide with arms)
MIN_CAM_DIST = 5.5          # min distance from camera to any visible actor center
MIN_CAM_RAY_CLEAR = 3.2     # min distance from camera->target ray to any non-target actor
LARGE_AURA_PROPS = frozenset({
    "golden_awakened_symbol", "golden_arms_aura", "origin_core",
    "creator_aura", "villain_dark_aura", "villain_wind_gust",
})
SHOT_MIN = 1.0              # seconds: shorter shots feel like glitches
SHOT_MAX = 3.5              # seconds: the references cut every ~1.2-3 s; never hold a shot longer than this


# ---------------------------------------------------------------------------
# Building blocks
# ---------------------------------------------------------------------------
def kf(frame, pos, ry, anim, expr, prop=None, rx=None, rz=None, bubble=None, glow=None, glow_i=None):
    """One character keyframe. Position/rotation/glowIntensity interpolate to the next keyframe; anim/expression/prop switch."""
    out = {"frame": int(frame), "position": [float(v) for v in pos], "rotationY": ry}
    if rx is not None:
        out["rotationX"] = rx
    if rz is not None:
        out["rotationZ"] = rz
    out["anim"] = anim
    out["expression"] = expr
    if prop:
        out["prop"] = prop
    if bubble:
        out["chatBubble"] = bubble
    if glow is not None:
        out["glowColor"] = glow
        out["glowIntensity"] = 1.0 if glow_i is None else float(glow_i)
    elif glow_i is not None:
        out["glowIntensity"] = float(glow_i)
    return out


def hold(a, b, pos, ry, anim, expr, prop=None, glow=None, glow_i=None):
    """Actor stays in place from frame a to b."""
    return [
        kf(a, pos, ry, anim, expr, prop, glow=glow, glow_i=glow_i),
        kf(b, pos, ry, anim, expr, prop, glow=glow, glow_i=glow_i),
    ]


def face(src, dst) -> float:
    """rotationY that makes an actor at `src` look at `dst` (both [x, y, z])."""
    return math.atan2(dst[0] - src[0], dst[2] - src[2])


def crowd(a, b, actors=None, z_back=-8.5, x_span=14.0, y=0.0, walkers=2):
    """Generate background extras (`life`) for exterior/school/cafeteria scenes so backgrounds never look empty.
    Returns a dict `{actorId: [keyframes]}` ready to unpack into `scene['characters']`: `**crowd(a, b)`.
    """
    pool = actors or ["kid_boy", "kid_girl", "mom", "dad", "bully", "teacher"]
    out = {}
    for i, aid in enumerate(pool):
        if i < walkers:
            direction = 1 if i % 2 == 0 else -1
            x0 = -direction * x_span
            x1 = direction * x_span
            z = z_back - (i * 5.2)
            ry = HALF if direction > 0 else -HALF
            out[aid] = [
                kf(a, [x0, y, z], ry, "walk", "smile"),
                kf(b, [x1, y, z], ry, "walk", "smile"),
            ]
        else:
            idx = i - walkers
            x = -x_span * 0.75 + idx * 5.5
            z = z_back - 3.5 - (idx % 2) * 5.0
            ry = 0.35 if idx % 2 == 0 else -0.35
            anim = "talk" if idx % 2 == 0 else "idle"
            out[aid] = hold(a, b, [x, y, z], ry, anim, "smile")
    return out


def shot(a, b, from_pos, to_pos, from_t, to_t, fov=50, shake=None, roll=None):
    """Camera move from frame a to b (position + look-at target interpolate linearly)."""
    s = {"startFrame": int(a), "endFrame": int(b), "fromPos": list(from_pos), "toPos": list(to_pos),
         "fromTarget": list(from_t), "toTarget": list(to_t), "fov": fov}
    if shake:
        s["shake"] = shake
    if roll:
        s["roll"] = roll
    return s


def close_up(a, b, actor_pos, scale=1.0, dist=14.0, side=0.0, fov=52, shake=None, push=1.0):
    """Character-focus shot on an actor at actor_pos, pulled back enough to show body & surroundings."""
    x, _, z = actor_pos
    h = 3.6 * scale
    return shot(a, b, [x + side, h + 1.4, z + dist], [x + side * 0.8, h + 1.2, z + dist - push],
                [x, h, z], [x, h, z], fov, shake)


def medium(a, b, center, dist=20.0, height=6.5, fov=56, drift=(0.0, 0.0, -1.2), shake=None):
    """Full-body shot of 1-3 actors around `center` with surrounding environment context."""
    x, _, z = center
    p0 = [x, height, z + dist]
    p1 = [x + drift[0], height + drift[1] - 0.3, z + dist + drift[2]]
    return shot(a, b, p0, p1, [x, 3.5, z], [x + drift[0] * 0.5, 3.5, z], fov, shake)


def wide(a, b, center=(0, 0, 0), dist=28.0, height=9.0, fov=62, push=2.0):
    """Wide establishing shot showing the full stage, environment, and all actors."""
    x, _, z = center
    return shot(a, b, [x, height, z + dist], [x, height - 0.5, z + dist - push], [x, 3.8, z - 1], [x, 3.7, z - 1], fov)


def split_shots(a, b, makers):
    """Cut the window [a, b) into len(makers) equal shots. makers: list of fn(a, b) -> shot (e.g. lambda a, b: wide(a, b))."""
    n = len(makers)
    edges = [a + round((b - a) * i / n) for i in range(n + 1)]
    return [m(edges[i], edges[i + 1]) for i, m in enumerate(makers)]


def cover(a, b, makers, target_sec=2.5):
    """Fill [a, b) with cuts of ~target_sec (2-3 s), cycling through the camera makers.
    e.g. cover(a, b, [lambda a, b: wide(a, b), lambda a, b: close_up(a, b, HERO)])"""
    n = max(1, round((b - a) / (target_sec * FPS)))
    return split_shots(a, b, [makers[i % len(makers)] for i in range(n)])


def low_angle(a, b, target, dist=14.0, height=1.4, side=2.0, fov=60, shake=None):
    """Dramatic low-angle shot looking up at an actor or towering building."""
    x, y, z = target
    return shot(a, b, [x + side, height, z + dist], [x + side * 0.7, height + 0.3, z + dist - 1.5],
                [x, y + 4.0, z], [x, y + 4.3, z], fov, shake)


def worms_eye(a, b, target, dist=10.5, height=0.75, side=1.5, fov=64, shake=None):
    """Extreme worm's-eye low-angle from ground level looking steeply up at giant/powerful subject."""
    x, y, z = target
    return shot(a, b, [x + side, height, z + dist], [x + side * 0.6, height + 0.15, z + dist - 1.2],
                [x, y + 4.8, z], [x, y + 5.2, z], fov, shake)


def dutch_close(a, b, actor_pos, scale=1.0, dist=7.5, side=0.6, tilt_deg=8.0, fov=38, shake=None):
    """Tight reaction/shock close-up with Dutch tilt (camera roll) and narrow cinematic FOV."""
    x, y, z = actor_pos
    h = y + 4.1 * scale
    return shot(a, b, [x + side, h + 0.2, z + dist], [x + side * 0.5, h + 0.15, z + dist - 0.8],
                [x, h, z], [x, h, z], fov, shake, roll=tilt_deg)


def floor_pov(a, b, target_pos, dist=9.0, height=0.95, side=1.2, fov=54, shake=None):
    """Floor-level / under-the-bed / tight-space camera looking across at ground height."""
    x, y, z = target_pos
    return shot(a, b, [x + side, height, z + dist], [x + side * 0.7, height, z + dist - 0.8],
                [x, y + 1.5, z], [x, y + 1.5, z], fov, shake)


def top_down(a, b, center, height=16.5, dist=3.0, fov=52, shake=None):
    """Overhead / high-angle shot looking down at lying character or room layout."""
    x, y, z = center
    return shot(a, b, [x, y + height, z + dist], [x, y + height - 1.0, z + dist - 0.5],
                [x, y + 1.2, z], [x, y + 1.2, z], fov, shake)


def doorway_peek(a, b, viewer_pos, target_pos, side=3.8, height=4.4, back=6.5, fov=46, shake=None):
    """Peeking / tight-gap framing from behind an edge/doorframe toward target."""
    vx, vy, vz = viewer_pos
    tx, ty, tz = target_pos
    dx, dz = tx - vx, tz - vz
    length = max(0.01, math.hypot(dx, dz))
    ux, uz = dx / length, dz / length
    rx, rz = -uz, ux
    cam0 = [vx - ux * back + rx * side, vy + height, vz - uz * back + rz * side]
    cam1 = [cam0[0] + ux * 0.6, cam0[1], cam0[2] + uz * 0.6]
    return shot(a, b, cam0, cam1, [tx, ty + 3.5, tz], [tx, ty + 3.5, tz], fov, shake)


def over_shoulder(a, b, viewer_pos, target_pos, side=3.8, height=5.0, back=6.8, fov=54, shake=None):
    """Over-the-shoulder shot from behind viewer_pos looking toward target_pos (clears MIN_CAM_DIST & ray checks)."""
    vx, vy, vz = viewer_pos
    tx, ty, tz = target_pos
    dx, dz = tx - vx, tz - vz
    length = max(0.01, math.hypot(dx, dz))
    ux, uz = dx / length, dz / length
    rx, rz = -uz, ux
    cam0 = [vx - ux * back + rx * side, vy + height, vz - uz * back + rz * side]
    cam1 = [cam0[0] + ux * 0.8, cam0[1] - 0.1, cam0[2] + uz * 0.8]
    return shot(a, b, cam0, cam1, [tx, ty + 3.4, tz], [tx, ty + 3.4, tz], fov, shake)


def orbit(a, b, center=(0, 0, 0), radius=22.0, start_deg=20.0, end_deg=70.0, height=8.0, fov=56, shake=None):
    """Smooth angled/orbiting camera sweep around `center`."""
    cx, cy, cz = center
    r0, r1 = math.radians(start_deg), math.radians(end_deg)
    p0 = [cx + radius * math.sin(r0), cy + height, cz + radius * math.cos(r0)]
    p1 = [cx + radius * math.sin(r1), cy + height - 0.4, cz + radius * math.cos(r1)]
    return shot(a, b, p0, p1, [cx, cy + 3.5, cz], [cx, cy + 3.5, cz], fov, shake)


def aerial(a, b, center=(0, 0, 0), height=55.0, dist=65.0, side=-10.0, fov=58):
    """High aerial establishing shot for any custom city/world."""
    cx, cy, cz = center
    return shot(a, b, [cx + side, height, cz + dist], [cx + side * 0.5, height - 8.0, cz + dist - 10.0],
                [cx, cy + 2.0, cz], [cx, cy + 2.0, cz - 4.0], fov)


def side_track(a, b, start_pos, end_pos, dist=18.0, height=5.5, fov=55):
    """Side-tracking shot following movement from start_pos to end_pos."""
    sx, sy, sz = start_pos
    ex, ey, ez = end_pos
    return shot(a, b, [sx, sy + height, sz + dist], [ex, ey + height, ez + dist],
                [sx, sy + 3.2, sz], [ex, ey + 3.2, ez], fov)


def building(pos, size, color, roof_color=None, roof_style="flat", window_color=None,
             glowing_windows=False, rot_y=0.0, appear_frame=None, destroy_frame=None, rubble_color=None):
    """Build or destroy a custom building in `world(...)`."""
    b = {"pos": list(pos), "size": list(size), "color": color, "roofStyle": roof_style, "rotY": rot_y}
    if roof_color:
        b["roofColor"] = roof_color
    if window_color:
        b["windowColor"] = window_color
    if glowing_windows:
        b["glowingWindows"] = True
    if appear_frame is not None:
        b["appearFrame"] = int(appear_frame)
    if destroy_frame is not None:
        b["destroyFrame"] = int(destroy_frame)
    if rubble_color:
        b["rubbleColor"] = rubble_color
    return b


def obj(shape, pos, color, size=(2, 2, 2), secondary_color=None, emissive=False,
        rot_y=0.0, appear_frame=None, destroy_frame=None):
    """Add or destroy any 3D object/prop/tree/car/portal/fire/crater in `world(...)`."""
    o = {"shape": shape, "pos": list(pos), "size": list(size), "color": color, "rotY": rot_y}
    if secondary_color:
        o["secondaryColor"] = secondary_color
    if emissive:
        o["emissive"] = True
    if appear_frame is not None:
        o["appearFrame"] = int(appear_frame)
    if destroy_frame is not None:
        o["destroyFrame"] = int(destroy_frame)
    return o


def world(ground_style="grass", ground_color=None, ground_size=260, road_width=0, road_color=None,
          sidewalk_color=None, exterior=True, fog_range=None, buildings=None, objects=None):
    """Define a custom city/world (or extra destructible overlay) for a scene."""
    w = {"exterior": exterior, "groundStyle": ground_style, "groundSize": ground_size}
    if ground_color:
        w["groundColor"] = ground_color
    if road_width:
        w["roadWidth"] = road_width
    if road_color:
        w["roadColor"] = road_color
    if sidewalk_color:
        w["sidewalkColor"] = sidewalk_color
    if fog_range:
        w["fogRange"] = list(fog_range)
    if buildings:
        w["buildings"] = list(buildings)
    if objects:
        w["objects"] = list(objects)
    return w


# ---------------------------------------------------------------------------
# Checks
# ---------------------------------------------------------------------------
def _pos_at(keys, f):
    if f <= keys[0]["frame"]:
        return keys[0]["position"]
    for a, b in zip(keys, keys[1:]):
        if a["frame"] <= f <= b["frame"]:
            if b["frame"] == a["frame"]:
                return b["position"]
            t = (f - a["frame"]) / (b["frame"] - a["frame"])
            return [a["position"][i] + (b["position"][i] - a["position"][i]) * t for i in range(3)]
    return keys[-1]["position"]


def _scale(actor, cast):
    entry = cast.get(actor)
    return entry.get("scale", 1.0) if isinstance(entry, dict) else 1.0


def check_spacing(scenes, cast) -> list[str]:
    msgs, seen = [], set()
    for sc in scenes:
        actors = list(sc["characters"].items())
        for f in range(sc["startFrame"], sc["endFrame"], 2):
            pts = [(n, _pos_at(k, f)) for n, k in actors if k]
            pts = [(n, p) for n, p in pts if p[1] > -10]
            for i in range(len(pts)):
                for j in range(i + 1, len(pts)):
                    (n1, p1), (n2, p2) = pts[i], pts[j]
                    need = MIN_GAP * (_scale(n1, cast) + _scale(n2, cast)) / 2
                    d = math.hypot(p1[0] - p2[0], p1[2] - p2[2])
                    if d < need and (sc["id"], n1, n2) not in seen:
                        seen.add((sc["id"], n1, n2))
                        msgs.append(f"SPACING {sc['id']} frame {f}: {n1} <-> {n2} only {d:.2f} apart (min {need:.2f})")
    return msgs


def _prop_at(keys, f):
    prop = keys[0].get("prop")
    for k in keys:
        if k["frame"] <= f:
            prop = k.get("prop")
        else:
            break
    return prop


def check_camera_clearance(scenes, cast) -> list[str]:
    """Fail if any camera shot gets too close to an actor or sweeps through a non-target actor."""
    msgs, seen = [], set()
    for sc in scenes:
        actors = list(sc["characters"].items())
        if not actors:
            continue
        for s in sc["cameraShots"]:
            a, b = s["startFrame"], s["endFrame"]
            p0, p1 = s["fromPos"], s["toPos"]
            t0, t1 = s["fromTarget"], s["toTarget"]
            for f in range(a, b + 1, 2):
                u = 0.0 if b == a else (f - a) / (b - a)
                cp = [p0[k] + (p1[k] - p0[k]) * u for k in range(3)]
                ct = [t0[k] + (t1[k] - t0[k]) * u for k in range(3)]
                vx, vy, vz = ct[0] - cp[0], ct[1] - cp[1], ct[2] - cp[2]
                v2 = vx * vx + vy * vy + vz * vz
                for name, keys in actors:
                    if not keys:
                        continue
                    ap = _pos_at(keys, f)
                    if ap[1] < -10:
                        continue
                    sc_val = _scale(name, cast)
                    ac = [ap[0], ap[1] + 3.0 * sc_val, ap[2]]
                    prop = _prop_at(keys, f)
                    aura_pad = 1.5 if prop in LARGE_AURA_PROPS else 0.0
                    min_cam = MIN_CAM_DIST * sc_val + aura_pad
                    d_cam = math.sqrt(sum((cp[k] - ac[k]) ** 2 for k in range(3)))
                    if d_cam < min_cam and (sc["id"], a, b, name, "close") not in seen:
                        seen.add((sc["id"], a, b, name, "close"))
                        msgs.append(
                            f"CAMERA {sc['id']} {a}..{b} (f={f}): camera only {d_cam:.2f} studs from {name} "
                            f"(min {min_cam:.2f} — camera clips character/aura)"
                        )
                    if v2 > 1e-6:
                        proj = max(0.0, min(1.0, ((ac[0] - cp[0]) * vx + (ac[1] - cp[1]) * vy + (ac[2] - cp[2]) * vz) / v2))
                        qx, qy, qz = cp[0] + proj * vx, cp[1] + proj * vy, cp[2] + proj * vz
                        d_ray = math.sqrt((ac[0] - qx) ** 2 + (ac[1] - qy) ** 2 + (ac[2] - qz) ** 2)
                        d_tgt = math.sqrt(sum((ct[k] - ac[k]) ** 2 for k in range(3)))
                        min_ray = MIN_CAM_RAY_CLEAR * sc_val + aura_pad * 0.6
                        if d_tgt > 2.5 and proj < 0.92 and d_ray < min_ray and (sc["id"], a, b, name, "block") not in seen:
                            seen.add((sc["id"], a, b, name, "block"))
                            msgs.append(
                                f"CAMERA {sc['id']} {a}..{b} (f={f}): line of sight passes {d_ray:.2f} studs from {name} "
                                f"(min {min_ray:.2f} — camera shoots through {name})"
                            )
    return msgs


def check_shots(scenes) -> list[str]:
    msgs = []
    for sc in scenes:
        shots = sorted(sc["cameraShots"], key=lambda s: s["startFrame"])
        if not shots:
            msgs.append(f"SHOTS {sc['id']}: no camera shots")
            continue
        if shots[0]["startFrame"] > sc["startFrame"] or shots[-1]["endFrame"] < sc["endFrame"]:
            msgs.append(f"SHOTS {sc['id']}: shots cover {shots[0]['startFrame']}..{shots[-1]['endFrame']}, scene is {sc['startFrame']}..{sc['endFrame']}")
        for s1, s2 in zip(shots, shots[1:]):
            if s2["startFrame"] > s1["endFrame"]:
                msgs.append(f"SHOTS {sc['id']}: gap between frames {s1['endFrame']} and {s2['startFrame']}")
        for s in shots:
            dur = (s["endFrame"] - s["startFrame"]) / FPS
            if dur > SHOT_MAX:
                msgs.append(f"SHOTS {sc['id']} {s['startFrame']}..{s['endFrame']}: {dur:.1f}s is too long (cut every 2-3 s, max {SHOT_MAX}s)")
            if dur < SHOT_MIN:
                msgs.append(f"SHOTS {sc['id']} {s['startFrame']}..{s['endFrame']}: {dur:.1f}s is too short (min {SHOT_MIN}s)")
    return msgs


def check_scenes(scenes, end) -> list[str]:
    msgs = []
    ordered = sorted(scenes, key=lambda s: s["startFrame"])
    if ordered[0]["startFrame"] != 0:
        msgs.append("SCENES: first scene must start at frame 0")
    for a, b in zip(ordered, ordered[1:]):
        if a["endFrame"] != b["startFrame"]:
            msgs.append(f"SCENES: {a['id']} ends at {a['endFrame']} but {b['id']} starts at {b['startFrame']}")
    if ordered[-1]["endFrame"] != end:
        msgs.append(f"SCENES: last scene ends at {ordered[-1]['endFrame']}, audio ends at {end}")
    return msgs


# ---------------------------------------------------------------------------
# TypeScript writer
# ---------------------------------------------------------------------------
def ts(v, indent=0):
    pad = "  " * indent
    if isinstance(v, str):
        return "'" + v.replace("\\", "\\\\").replace("'", "\\'") + "'"
    if isinstance(v, bool):
        return "true" if v else "false"
    if isinstance(v, (int, float)):
        return str(round(v, 4)) if isinstance(v, float) else str(v)
    if isinstance(v, dict):
        lines = [f"{pad}  {k if k.isidentifier() else ts(k)}: {ts(val, indent + 1)}," for k, val in v.items() if val is not None]
        return "{\n" + "\n".join(lines) + f"\n{pad}" + "}"
    if isinstance(v, (list, tuple)):
        return "[" + ", ".join(ts(x, indent) for x in v) + "]"
    raise TypeError(repr(v))


def write_story(title, scenes, cast, cues, out_path="src/story/currentStory.ts", hide_captions=False, end_card_text=None) -> list[str]:
    end = cues["durationInFrames"]
    problems = check_scenes(scenes, end) + check_shots(scenes) + check_spacing(scenes, cast) + check_camera_clearance(scenes, cast)
    story = {
        "title": title, "fps": FPS, "durationInFrames": end, "width": 1080, "height": 1920,
        "hideCaptions": hide_captions, "endCardText": end_card_text,
        "cast": cast or None, "scenes": scenes, "captions": cues["captions"],
    }
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("// GENERATED by scripts/make_short.py from stories/*.py. Do not edit by hand.\n")
        f.write("import { RobloxShortStory } from '../types/schema';\n\n")
        f.write("export const CURRENT_STORY: RobloxShortStory = " + ts(story) + ";\n")
    print(f"Story: {out_path} ({end} frames, {len(scenes)} scenes, "
          f"{sum(len(s['cameraShots']) for s in scenes)} camera shots)")
    return problems
