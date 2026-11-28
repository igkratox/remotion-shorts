"""Pickles Power Part 6 — THE CREATOR (Direct Continuation of Part 5)."""
from shorts.scene import building, face, hold, kf, obj, shot, wide, world

TITLE = "PICKLES POWER PART 6: THE CREATOR"
OUTPUT_PATH = "out/pickles_part6.mp4"
HIDE_CAPTIONS = False
END_CARD_TEXT = "PICKLES POWER – PART 7: THE FINAL BATTLE"

AUDIO = "/storage/emulated/0/voicefile/Pickle Sick Superpower/part 6/lv_0_20261127154034.mp3"

BEATS = [
    # ====================================================
    # SCENE 1 — THE CREATOR ARRIVES
    # ====================================================
    {"id": "b01_portal", "text": "", "silent_dur": 1.80, "pause": 0.10},
    {"id": "b02", "text": "So... the Origin Power has finally awakened.",
     "audio": (AUDIO, 74.08, 78.08), "pause": 0.80},
    {"id": "b03", "text": "The entire world went silent.",
     "audio": (AUDIO, 0.00, 1.72), "pause": 0.08},
    {"id": "b04", "text": "The mysterious figure stood before Pickles.",
     "audio": (AUDIO, 1.88, 3.78), "pause": 0.08},
    {"id": "b05", "text": "Even the Villain, who had once controlled the entire city, was afraid.",
     "audio": (AUDIO, 3.88, 6.84), "pause": 0.60},
    {"id": "b06", "text": "Who are you?",
     "audio": (AUDIO, 6.96, 7.76), "pause": 0.06},
    {"id": "b07", "text": "And why does everyone seem to know about me except me?",
     "audio": (AUDIO, 7.80, 9.96), "pause": 0.12},
    {"id": "b08", "text": "I am the Creator.",
     "audio": (AUDIO, 78.68, 80.36), "pause": 0.10},
    {"id": "b09", "text": "I designed your world, your powers, your enemies, and your destiny.",
     "audio": (AUDIO, 80.68, 85.92), "pause": 0.50},
    {"id": "b10", "text": "Wait... Are you saying everything that happened to us was planned?",
     "audio": (AUDIO, 25.72, 28.72), "pause": 0.12},
    {"id": "b11", "text": "Every battle, every loss, every moment of suffering was part of my experiment.",
     "audio": (AUDIO, 86.36, 92.72), "pause": 0.25},

    # ====================================================
    # SCENE 2 — PICKLES' TRUE ORIGIN
    # ====================================================
    {"id": "b12_holo", "text": "", "silent_dur": 1.30, "pause": 0.08},
    {"id": "b13", "text": "Long before you existed, I discovered the Origin Core, the source of all power in this universe.",
     "audio": (AUDIO, 92.92, 99.96), "pause": 0.15},
    {"id": "b14", "text": "What does that have to do with me?",
     "audio": (AUDIO, 10.04, 11.20), "pause": 0.14},
    {"id": "b15", "text": "You were created from a fragment of it.",
     "audio": (AUDIO, 100.36, 102.76), "pause": 0.08},
    {"id": "b16", "text": "You were never ordinary.",
     "audio": (AUDIO, 103.04, 104.84), "pause": 0.08},
    {"id": "b17", "text": "You were designed to become its perfect vessel.",
     "audio": (AUDIO, 105.08, 108.08), "pause": 0.80},
    {"id": "b18", "text": "You created him just to use him?",
     "audio": (AUDIO, 29.00, 30.72), "pause": 0.14},
    {"id": "b19", "text": "But something went wrong.",
     "audio": (AUDIO, 109.60, 111.48), "pause": 0.10},
    {"id": "b20", "text": "Pickles developed something I never programmed.",
     "audio": (AUDIO, 112.00, 114.68), "pause": 0.70},
    {"id": "b21", "text": "A will of his own.",
     "audio": (AUDIO, 115.24, 117.40), "pause": 0.20},
    {"id": "b22_flash", "text": "", "silent_dur": 2.20, "pause": 0.10},

    # ====================================================
    # SCENE 3 — THE VILLAIN'S SECRET
    # ====================================================
    {"id": "b23", "text": "And you!",
     "audio": (AUDIO, 11.88, 12.48), "shout": True, "pause": 0.06},
    {"id": "b24", "text": "Why did you keep trying to destroy me?",
     "audio": (AUDIO, 12.52, 13.96), "pause": 0.14},
    {"id": "b25", "text": "Because I knew what you were becoming.",
     "audio": (AUDIO, 41.48, 43.92), "pause": 0.14},
    {"id": "b26", "text": "Then tell me the truth!",
     "audio": (AUDIO, 14.00, 15.00), "shout": True, "pause": 0.14},
    {"id": "b27", "text": "I was once the Creator's strongest creation.",
     "audio": (AUDIO, 44.36, 47.60), "pause": 0.08},
    {"id": "b28", "text": "He gave me power and promised me control over this world.",
     "audio": (AUDIO, 47.84, 51.96), "pause": 0.08},
    {"id": "b29", "text": "But when I failed to control the Origin Core, he abandoned me.",
     "audio": (AUDIO, 52.28, 57.32), "pause": 0.14},
    {"id": "b30", "text": "So you were just another experiment?",
     "audio": (AUDIO, 31.00, 32.72), "pause": 0.14},
    {"id": "b31", "text": "Yes.",
     "audio": (AUDIO, 57.60, 58.60), "pause": 0.08},
    {"id": "b32", "text": "I tried to destroy Pickles because I knew the Creator would eventually come back for him.",
     "audio": (AUDIO, 59.00, 64.52), "pause": 0.14},
    {"id": "b33", "text": "Enough. You were replaceable.",
     "audio": (AUDIO, 117.84, 120.68), "pause": 0.50},
    {"id": "b34", "text": "You... used me!",
     "audio": (AUDIO, 64.96, 67.12), "pause": 0.14},
    {"id": "b35", "text": "I used everyone.",
     "audio": (AUDIO, 120.92, 123.12), "pause": 0.80},

    # ====================================================
    # SCENE 4 — THE REAL PLAN
    # ====================================================
    {"id": "b36_portal", "text": "", "silent_dur": 1.30, "pause": 0.08},
    {"id": "b37", "text": "The Origin Core is incomplete.",
     "audio": (AUDIO, 123.52, 126.12), "pause": 0.08},
    {"id": "b38", "text": "I need Pickles to unlock its full power.",
     "audio": (AUDIO, 126.32, 129.32), "pause": 0.08},
    {"id": "b39", "text": "Then I can rewrite worlds and control every living thing.",
     "audio": (AUDIO, 129.48, 134.40), "pause": 0.14},
    {"id": "b40", "text": "You can't do that!",
     "audio": (AUDIO, 32.92, 34.12), "shout": True, "pause": 0.12},
    {"id": "b41", "text": "Your existence is part of my design.",
     "audio": (AUDIO, 134.60, 137.96), "pause": 0.14},
    {"id": "b42", "text": "Maybe you created me.",
     "audio": (AUDIO, 15.04, 16.16), "pause": 0.08},
    {"id": "b43", "text": "Maybe you gave me these powers.",
     "audio": (AUDIO, 16.20, 17.52), "pause": 0.08},
    {"id": "b44", "text": "But you don't get to decide what I become!",
     "audio": (AUDIO, 17.56, 19.04), "shout": True, "pause": 0.16},
    {"id": "b45", "text": "Prove your freedom.",
     "audio": (AUDIO, 138.16, 140.00), "pause": 0.70},
    {"id": "b46_surge", "text": "", "silent_dur": 2.00, "pause": 0.10},

    # ====================================================
    # SCENE 5 — THE BEGINNING OF THE END
    # ====================================================
    {"id": "b47", "text": "Interesting. Let's see how long your freedom lasts.",
     "audio": (AUDIO, 140.20, 142.92), "pause": 0.14},
    {"id": "b48", "text": "Pickles! Don't let him control you!",
     "audio": (AUDIO, 34.48, 36.44), "shout": True, "pause": 0.06},
    {"id": "b49", "text": "You're stronger than his experiments!",
     "audio": (AUDIO, 36.48, 38.12), "shout": True, "pause": 0.14},
    {"id": "b50", "text": "THIS IS THE END OF YOUR STORY, PICKLES!",
     "audio": (AUDIO, 143.12, 146.12), "shout": True, "pause": 0.14},
    {"id": "b51", "text": "No... You don't understand.",
     "audio": (AUDIO, 67.48, 70.12), "pause": 0.08},
    {"id": "b52", "text": "That's not even his final form!",
     "audio": (AUDIO, 70.36, 73.04), "pause": 0.12},
    {"id": "b53", "text": "Then what are we waiting for?!",
     "audio": (AUDIO, 38.52, 39.96), "shout": True, "pause": 0.12},
    {"id": "b54_charge", "text": "", "silent_dur": 1.15, "pause": 0.04},
    {"id": "b55", "text": "NO! THIS IS WHERE YOUR STORY ENDS!",
     "audio": (AUDIO, 19.08, 21.08), "shout": True, "pause": 0.06},
    {"id": "b56_impact", "text": "", "silent_dur": 1.60, "pause": 0.06},
    {"id": "b57", "text": "The final battle had begun.",
     "audio": (AUDIO, 21.16, 22.52), "pause": 0.10},
    {"id": "b58", "text": "And this time... there would be no second chance.",
     "audio": (AUDIO, 22.56, 24.72), "pause": 0.25},
    {"id": "b59_endcard", "text": "", "silent_dur": 2.60, "pause": 0.05},
]

MUSIC = {
    "file": "music/fallen-down.mp3",
    "under_voice": 0.011,
    "gaps": 0.022,
    "dropouts": [("b20.end", "b21.end"), ("b45.end", "b46_surge+0.7"), ("b56_impact", "b59_endcard.end")],
}

SFX = [
    # Scene 1: World rumble + Portal opens + Creator speaks
    ("b01_portal", "wind", {"dur": 1.6, "vol": 0.85}),
    ("b01_portal+0.2", "thunder", {"dur": 1.4, "vol": 0.9}),
    ("b01_portal+0.5", "whoosh", {"dur": 1.1, "vol": 1.05}),
    ("b02.end+0.1", "bell_low", {"vol": 1.1}),
    ("b11.end", "heartbeat", {"vol": 1.0}),

    # Scene 2: Hologram memory + Origin Core hum + Flashback whooshes
    ("b12_holo", "sparkle", {"vol": 1.15}),
    ("b12_holo+0.3", "whoosh", {"dur": 0.9, "vol": 0.95}),
    ("b13+0.3", "bell_low", {"vol": 1.0}),
    ("b17.end+0.1", "sparkle", {"vol": 1.1}),
    ("b21.end", "heartbeat", {"vol": 1.25}),
    ("b22_flash+0.2", "whoosh", {"dur": 0.5, "vol": 0.75}),
    ("b22_flash+0.9", "whoosh", {"dur": 0.5, "vol": 0.75}),
    ("b22_flash+1.6", "whoosh", {"dur": 0.5, "vol": 0.75}),

    # Scene 3: Villain's secret + dark pulse
    ("b23", "impact", {"vol": 1.05}),
    ("b27+0.1", "whoosh", {"dur": 0.7, "vol": 0.85}),
    ("b35.end+0.1", "dragon_breath", {"dur": 1.4, "vol": 1.15}),

    # Scene 4: Massive portal + Origin Core + Pickles ground explosion
    ("b36_portal", "whoosh", {"dur": 1.1, "vol": 1.2}),
    ("b36_portal+0.2", "thunder", {"dur": 1.3, "vol": 1.15}),
    ("b37+0.2", "sparkle", {"vol": 1.15}),
    ("b44", "impact", {"vol": 1.15}),
    ("b46_surge", "riser", {"dur": 1.8, "vol": 1.25}),
    ("b46_surge+1.5", "lightning", {"vol": 1.25}),

    # Scene 5: Power-up + energy blades + charge + collision + whiteout + cliffhanger hit
    ("b47", "reveal", {"vol": 1.25}),
    ("b50", "thunder", {"dur": 1.4, "vol": 1.2}),
    ("b50+0.2", "lightning", {"vol": 1.15}),
    ("b54_charge", "riser", {"dur": 1.1, "vol": 1.3}),
    ("b54_charge+0.3", "whoosh", {"dur": 0.8, "vol": 1.25}),
    ("b55", "impact", {"vol": 1.3}),
    ("b56_impact", "impact", {"vol": 1.9}),
    ("b56_impact+0.05", "thunder", {"dur": 1.6, "vol": 1.4}),
    ("b56_impact+0.2", "twist", {"vol": 1.5}),
    ("b57", "bell_low", {"vol": 1.3}),
    ("b59_endcard+0.1", "heartbeat", {"vol": 1.5}),
]

CAST = {
    "pickles": "pickles",
    "chad": "chad",
    "villain": "villain",
    "creator": "creator",
}


def part6_world(massive_portal=False, blades=False):
    objs = [
        obj("crater", [-2.4, 0.02, 3.2], "#090612", size=(4.5, 0.25, 4.5), secondary_color="#F59E0B"),
        obj("crater", [0.0, 0.02, -2.8], "#090612", size=(5.5, 0.3, 5.5), secondary_color="#7E22CE"),
        obj("crater", [5.2, 0.02, 0.8], "#111827", size=(3.2, 0.2, 3.2), secondary_color="#334155"),
        obj("crater", [-6.4, 0.02, -0.6], "#111827", size=(3.5, 0.2, 3.5), secondary_color="#334155"),
        obj("fire", [-8.8, 0.0, -3.5], "#9333EA", size=(2.0, 3.2, 2.0), secondary_color="#F97316", emissive=True),
        obj("fire", [8.8, 0.0, -3.5], "#9333EA", size=(2.0, 3.2, 2.0), secondary_color="#F97316", emissive=True),
    ]
    if massive_portal:
        objs.append(obj("portal", [0.0, 6.2, -5.2], "#9333EA", size=(10.0, 12.5, 1.2), secondary_color="#C084FC", emissive=True))
        objs.append(obj("sphere", [0.0, 6.6, -4.4], "#F3E8FF", size=(2.2, 2.2, 2.2), emissive=True))
    else:
        objs.append(obj("portal", [0.0, 5.0, -4.6], "#9333EA", size=(7.2, 9.2, 1.0), secondary_color="#C084FC", emissive=True))
        objs.append(obj("sphere", [0.0, 5.4, -3.9], "#E9D5FF", size=(1.5, 1.5, 1.5), emissive=True))

    if blades:
        for bx in [-3.4, -1.8, 1.8, 3.4]:
            objs.append(obj("cone", [bx, 5.8, -2.0], "#A855F7", size=(0.55, 2.6, 0.55), secondary_color="#E9D5FF", emissive=True))

    return world(ground_style="asphalt", ground_color="#111018", objects=objs)


def split_shots(a, b, p0, p1, l0, l1, fov=52, shake=None, max_sec=2.9, dist_scale=1.0):
    """Split a long shot range [a, b] into cuts <= max_sec (2-3 s)."""
    from shorts.scene import FPS
    p0s = [l0[k] + (p0[k] - l0[k]) * dist_scale for k in range(3)]
    p1s = [l1[k] + (p1[k] - l1[k]) * dist_scale for k in range(3)]
    max_f = int(max_sec * FPS)
    if b - a <= max_f:
        return [shot(a, b, p0s, p1s, l0, l1, fov, shake=shake)]
    n = max(2, (b - a + max_f - 1) // max_f)
    out = []
    for i in range(n):
        t0 = i / n
        t1 = (i + 1) / n
        fa = a + int((b - a) * t0)
        fb = b if i == n - 1 else a + int((b - a) * t1)
        ca = [p0s[k] + (p1s[k] - p0s[k]) * t0 for k in range(3)]
        cb = [p0s[k] + (p1s[k] - p0s[k]) * t1 for k in range(3)]
        la = [l0[k] + (l1[k] - l0[k]) * t0 for k in range(3)]
        lb = [l0[k] + (l1[k] - l0[k]) * t1 for k in range(3)]
        out.append(shot(fa, fb, ca, cb, la, lb, fov, shake=shake))
    return out


def scenes(T):
    S1 = 0
    S_B02 = T.B["b02"] - 1
    S_B03 = T.B["b03"] - 1
    S_B05 = T.B["b05"] - 1
    S_B06 = T.B["b06"] - 1
    S_B08 = T.B["b08"] - 1
    S_B10 = T.B["b10"] - 1
    S_B11 = T.B["b11"] - 1

    S2 = T.B["b12_holo"] - 1
    S_B13 = T.B["b13"] - 1
    S_B14 = T.B["b14"] - 1
    S_B15 = T.B["b15"] - 1
    S_B18 = T.B["b18"] - 1
    S_B19 = T.B["b19"] - 1
    S_B21 = T.B["b21"] - 1
    S_B22 = T.B["b22_flash"] - 1

    S3 = T.B["b23"] - 1
    S_B25 = T.B["b25"] - 1
    S_B26 = T.B["b26"] - 1
    S_B27 = T.B["b27"] - 1
    S_B30 = T.B["b30"] - 1
    S_B31 = T.B["b31"] - 1
    S_B33 = T.B["b33"] - 1
    S_B34 = T.B["b34"] - 1
    S_B35 = T.B["b35"] - 1

    S4 = T.B["b36_portal"] - 1
    S_B37 = T.B["b37"] - 1
    S_B40 = T.B["b40"] - 1
    S_B41 = T.B["b41"] - 1
    S_B42 = T.B["b42"] - 1
    S_B45 = T.B["b45"] - 1
    S_B46 = T.B["b46_surge"] - 1

    S5 = T.B["b47"] - 1
    S_B48 = T.B["b48"] - 1
    S_B50 = T.B["b50"] - 1
    S_B51 = T.B["b51"] - 1
    S_B53 = T.B["b53"] - 1
    S_B54 = T.B["b54_charge"] - 1
    S_B55 = T.B["b55"] - 1
    S_BLACK = T.B["b56_impact"] + 8
    END = T.END

    PICKLES_POS = [-2.4, 0.0, 3.2]
    CHAD_POS = [3.2, 0.0, 3.4]
    VILLAIN_POS = [-6.2, 0.0, -0.8]
    VILLAIN_FWD = [-6.0, 0.0, 0.0]
    CREATOR_POS = [0.0, 0.8, -2.6]

    return [
        # =====================================================================
        # SCENE 1 (S1..S2): THE CREATOR ARRIVES
        # =====================================================================
        {
            "id": "scene_01_creator_arrives",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#070310",
            "skyCrack": True,
            "smokeDust": True,
            "world": part6_world(),
            "startFrame": S1,
            "endFrame": S2,
            "cameraShots": [
                *split_shots(S1, S_B02, [0.0, 6.8, 15.5], [0.0, 6.2, 13.0], [0.0, 4.2, -3.5], [0.0, 4.4, -3.8], 54, shake=0.04),
                *split_shots(S_B02, S_B03, [8.4, 5.0, 1.8], [7.4, 4.8, 0.8], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 46),
                *split_shots(S_B03, S_B05, [-6.8, 6.0, 12.5], [-4.5, 5.6, 11.2], [-1.2, 3.4, 1.0], [-0.8, 3.6, 0.2], 52),
                *split_shots(S_B05, S_B06, [-10.5, 4.8, 6.6], [-9.4, 4.6, 5.8], [-6.2, 3.6, -0.8], [-6.2, 3.6, -0.8], 46),
                *split_shots(S_B06, S_B08, [-9.2, 4.6, 8.2], [-8.0, 4.5, 7.2], [-2.4, 3.6, 3.2], [-2.4, 3.7, 3.2], 46),
                *split_shots(S_B08, S_B10, [8.2, 5.0, 1.4], [7.2, 4.8, 0.4], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 46),
                *split_shots(S_B10, S_B11, [8.8, 4.8, -2.8], [7.8, 4.6, -1.8], [3.2, 3.6, 3.4], [3.2, 3.7, 3.4], 46),
                *split_shots(S_B11, S2, [0.4, 6.6, 12.2], [0.6, 6.2, 10.8], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 48),
            ],
            "characters": {
                "pickles": [
                    kf(S1, PICKLES_POS, 3.14, "idle", "shocked", "golden_awakened_symbol"),
                    kf(S_B06, PICKLES_POS, 3.05, "talk", "shocked", "golden_awakened_symbol"),
                    *hold(S_B08, S2, PICKLES_POS, 3.05, "idle", "cool", "golden_awakened_symbol"),
                ],
                "chad": [
                    kf(S1, CHAD_POS, 2.9, "idle", "shocked"),
                    kf(S_B10, CHAD_POS, 2.9, "talk", "panic"),
                    *hold(S_B11, S2, CHAD_POS, 2.9, "idle", "panic"),
                ],
                "villain": hold(S1, S2, VILLAIN_POS, 0.5, "idle", "panic", "villain_dark_aura"),
                "creator": [
                    kf(S1, CREATOR_POS, 0.0, "float", "cool", "origin_core"),
                    kf(S_B02, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                    kf(S_B03, CREATOR_POS, 0.0, "float", "cool", "origin_core"),
                    kf(S_B08, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                    kf(S_B10, CREATOR_POS, 0.0, "float", "cool", "origin_core"),
                    *hold(S_B11, S2, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                ],
            },
        },

        # =====================================================================
        # SCENE 2 (S2..S3): PICKLES' TRUE ORIGIN
        # =====================================================================
        {
            "id": "scene_02_true_origin",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#0B061A",
            "skyCrack": True,
            "smokeDust": True,
            "world": part6_world(),
            "floatingDebris": {"mode": "orbit", "centerPos": CREATOR_POS},
            "startFrame": S2,
            "endFrame": S3,
            "cameraShots": [
                *split_shots(S2, S_B13, [0.4, 6.5, 11.8], [0.5, 6.2, 10.6], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 48),
                *split_shots(S_B13, S_B14, [8.4, 5.0, 1.8], [7.4, 4.8, 0.8], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 48),
                *split_shots(S_B14, S_B15, [-9.2, 4.6, 8.0], [-8.0, 4.5, 7.2], [-2.4, 3.6, 3.2], [-2.4, 3.7, 3.2], 46),
                *split_shots(S_B15, S_B18, [0.4, 6.4, 11.4], [0.6, 6.0, 10.2], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 48),
                *split_shots(S_B18, S_B19, [8.8, 4.8, -2.8], [7.8, 4.6, -1.8], [3.2, 3.6, 3.4], [3.2, 3.7, 3.4], 46),
                *split_shots(S_B19, S_B21, [8.0, 5.0, 1.2], [7.0, 4.8, 0.4], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 46),
                *split_shots(S_B21, S_B22, [0.4, 6.2, 10.8], [0.4, 5.8, 9.6], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 44),
                *split_shots(S_B22, S3, [-9.0, 4.6, 7.8], [-7.8, 4.5, 6.8], [-2.4, 3.6, 3.2], [-2.4, 3.8, 3.2], 46, shake=0.03),
            ],
            "characters": {
                "pickles": [
                    kf(S2, PICKLES_POS, 3.05, "idle", "shocked", "golden_awakened_symbol"),
                    kf(S_B14, PICKLES_POS, 3.05, "talk", "shocked", "golden_awakened_symbol"),
                    kf(S_B15, PICKLES_POS, 3.05, "idle", "shocked", "golden_awakened_symbol"),
                    *hold(S_B22, S3, PICKLES_POS, 3.05, "stare_palms", "shocked", "golden_awakened_symbol"),
                ],
                "chad": [
                    kf(S2, CHAD_POS, 2.9, "idle", "panic"),
                    kf(S_B18, CHAD_POS, 2.9, "talk", "panic"),
                    *hold(S_B19, S3, CHAD_POS, 2.9, "idle", "panic"),
                ],
                "villain": hold(S2, S3, VILLAIN_POS, 0.5, "idle", "panic", "villain_dark_aura"),
                "creator": [
                    kf(S2, CREATOR_POS, 0.0, "reach_hand", "cool", "origin_core"),
                    kf(S_B13, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                    kf(S_B14, CREATOR_POS, 0.0, "float", "cool", "origin_core"),
                    kf(S_B15, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                    kf(S_B18, CREATOR_POS, 0.0, "float", "cool", "origin_core"),
                    *hold(S_B19, S3, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                ],
            },
        },

        # =====================================================================
        # SCENE 3 (S3..S4): THE VILLAIN'S SECRET
        # =====================================================================
        {
            "id": "scene_03_villains_secret",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#0A0518",
            "skyCrack": True,
            "smokeDust": True,
            "world": part6_world(),
            "startFrame": S3,
            "endFrame": S4,
            "cameraShots": [
                *split_shots(S3, S_B25, [-9.2, 4.6, 8.0], [-8.0, 4.5, 7.2], [-2.4, 3.6, 3.2], [-2.4, 3.7, 3.2], 46),
                *split_shots(S_B25, S_B26, [-10.5, 4.8, 6.8], [-9.4, 4.6, 5.8], [-6.0, 3.6, 0.0], [-6.0, 3.6, 0.0], 46),
                *split_shots(S_B26, S_B27, [-9.0, 4.6, 7.8], [-7.8, 4.5, 7.0], [-2.4, 3.7, 3.2], [-2.4, 3.8, 3.2], 46),
                *split_shots(S_B27, S_B30, [-10.4, 4.8, 6.8], [-9.2, 4.6, 5.8], [-6.0, 3.6, 0.0], [-6.0, 3.6, 0.0], 48, shake=0.02),
                *split_shots(S_B30, S_B31, [8.8, 4.8, -2.8], [7.8, 4.6, -1.8], [3.2, 3.6, 3.4], [3.2, 3.7, 3.4], 46),
                *split_shots(S_B31, S_B33, [-10.4, 4.8, 6.6], [-9.2, 4.6, 5.6], [-6.0, 3.6, 0.0], [-6.0, 3.6, 0.0], 46),
                *split_shots(S_B33, S_B34, [8.2, 5.0, 1.4], [7.2, 4.8, 0.4], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 46),
                *split_shots(S_B34, S_B35, [-10.2, 4.8, 6.6], [-9.2, 4.6, 5.6], [-6.0, 3.6, 0.0], [-6.0, 3.6, 0.0], 46),
                *split_shots(S_B35, S4, [0.4, 6.4, 11.4], [0.6, 6.0, 10.2], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 46),
            ],
            "characters": {
                "pickles": [
                    kf(S3, PICKLES_POS, face(PICKLES_POS, VILLAIN_FWD), "talk", "angry", "golden_awakened_symbol"),
                    kf(S_B25, PICKLES_POS, face(PICKLES_POS, VILLAIN_FWD), "idle", "angry", "golden_awakened_symbol"),
                    kf(S_B26, PICKLES_POS, face(PICKLES_POS, VILLAIN_FWD), "talk", "angry", "golden_awakened_symbol"),
                    *hold(S_B27, S4, PICKLES_POS, face(PICKLES_POS, VILLAIN_FWD), "idle", "shocked", "golden_awakened_symbol"),
                ],
                "chad": [
                    kf(S3, CHAD_POS, 2.8, "idle", "shocked"),
                    kf(S_B30, CHAD_POS, face(CHAD_POS, VILLAIN_FWD), "talk", "panic"),
                    *hold(S_B31, S4, CHAD_POS, 2.8, "idle", "panic"),
                ],
                "villain": [
                    kf(S3, VILLAIN_POS, 0.5, "idle", "panic", "villain_dark_aura"),
                    kf(S_B25, VILLAIN_FWD, 0.4, "talk", "panic", "villain_dark_aura"),
                    kf(S_B26, VILLAIN_FWD, 0.4, "idle", "panic", "villain_dark_aura"),
                    kf(S_B27, VILLAIN_FWD, 0.4, "talk", "angry", "villain_dark_aura"),
                    kf(S_B30, VILLAIN_FWD, 0.4, "idle", "panic", "villain_dark_aura"),
                    kf(S_B31, VILLAIN_FWD, 0.4, "talk", "angry", "villain_dark_aura"),
                    kf(S_B33, VILLAIN_FWD, 0.4, "idle", "shocked", "villain_dark_aura"),
                    kf(S_B34, VILLAIN_FWD, 0.4, "talk", "panic", "villain_dark_aura"),
                    *hold(S_B35, S4, VILLAIN_FWD, 0.4, "idle", "panic", "villain_dark_aura"),
                ],
                "creator": [
                    kf(S3, CREATOR_POS, 0.0, "float", "cool", "origin_core"),
                    kf(S_B33, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                    kf(S_B34, CREATOR_POS, 0.0, "float", "cool", "origin_core"),
                    *hold(S_B35, S4, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                ],
            },
        },

        # =====================================================================
        # SCENE 4 (S4..S5): THE REAL PLAN
        # =====================================================================
        {
            "id": "scene_04_real_plan",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#140826",
            "skyCrack": True,
            "smokeDust": True,
            "world": part6_world(massive_portal=True),
            "groundOriginSymbol": {"startFrame": S_B46, "pos": PICKLES_POS},
            "goldenWave": {"startFrame": S_B46, "endFrame": S5, "origin": PICKLES_POS, "maxRadius": 12.0},
            "floatingDebris": {"mode": "upward"},
            "startFrame": S4,
            "endFrame": S5,
            "cameraShots": [
                *split_shots(S4, S_B37, [0.0, 7.2, 16.0], [0.0, 6.8, 13.5], [0.0, 5.2, -4.5], [0.0, 5.8, -4.8], 56, shake=0.05),
                *split_shots(S_B37, S_B40, [8.4, 5.0, 1.8], [7.4, 4.8, 0.8], [0.0, 4.4, -2.6], [0.0, 4.6, -2.6], 48),
                *split_shots(S_B40, S_B41, [8.8, 4.8, -2.8], [7.8, 4.6, -1.8], [3.2, 3.6, 3.4], [3.2, 3.7, 3.4], 46),
                *split_shots(S_B41, S_B42, [0.4, 6.4, 11.4], [0.6, 6.0, 10.2], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 46),
                *split_shots(S_B42, S_B45, [-9.2, 4.6, 8.2], [-7.8, 4.5, 7.2], [-2.4, 3.6, 3.2], [-2.4, 3.8, 3.2], 48, shake=0.03),
                *split_shots(S_B45, S_B46, [8.0, 5.0, 1.2], [7.0, 4.8, 0.4], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 44),
                *split_shots(S_B46, S5, [-8.5, 5.4, 12.2], [-6.8, 5.0, 10.5], [-2.4, 3.4, 3.2], [-2.4, 3.8, 3.2], 52, shake=0.08),
            ],
            "characters": {
                "pickles": [
                    kf(S4, PICKLES_POS, 3.05, "idle", "shocked", "golden_awakened_symbol"),
                    kf(S_B42, PICKLES_POS, 3.05, "talk", "angry", "golden_awakened_symbol"),
                    *hold(S_B46, S5, PICKLES_POS, 3.05, "reach_hand", "angry", "golden_awakened_symbol"),
                ],
                "chad": [
                    kf(S4, CHAD_POS, 2.9, "idle", "panic"),
                    kf(S_B40, CHAD_POS, 2.9, "talk", "angry"),
                    *hold(S_B41, S5, CHAD_POS, 2.9, "guard", "shocked"),
                ],
                "villain": hold(S4, S5, VILLAIN_FWD, 0.4, "idle", "panic", "villain_dark_aura"),
                "creator": [
                    kf(S4, CREATOR_POS, 0.0, "reach_hand", "cool", "origin_core"),
                    kf(S_B37, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                    kf(S_B40, CREATOR_POS, 0.0, "float", "cool", "origin_core"),
                    kf(S_B41, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                    kf(S_B42, CREATOR_POS, 0.0, "float", "cool", "origin_core"),
                    kf(S_B45, CREATOR_POS, 0.0, "talk", "cool", "origin_core"),
                    *hold(S_B46, S5, CREATOR_POS, 0.0, "float", "shocked", "origin_core"),
                ],
            },
        },

        # =====================================================================
        # SCENE 5 (S5..END): THE BEGINNING OF THE END
        # =====================================================================
        {
            "id": "scene_05_beginning_of_the_end",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#1A0B2E",
            "skyCrack": True,
            "smokeDust": True,
            "world": part6_world(massive_portal=True, blades=True),
            "groundOriginSymbol": {"startFrame": S5, "pos": PICKLES_POS},
            "floatingDebris": {"mode": "upward"},
            "goldFlashFrames": [S_BLACK - 6, S_BLACK],
            "cutToBlack": {"startFrame": S_BLACK},
            "startFrame": S5,
            "endFrame": END,
            "cameraShots": [
                *split_shots(S5, S_B48, [8.2, 5.0, 1.4], [7.2, 4.8, 0.4], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 46),
                *split_shots(S_B48, S_B50, [8.8, 4.8, -2.8], [7.8, 4.6, -1.8], [3.2, 3.6, 3.4], [3.2, 3.7, 3.4], 46),
                *split_shots(S_B50, S_B51, [0.4, 6.4, 11.4], [0.6, 6.0, 10.2], [0.0, 4.4, -2.6], [0.0, 4.4, -2.6], 48, shake=0.05),
                *split_shots(S_B51, S_B53, [-10.4, 4.8, 6.8], [-9.2, 4.6, 5.8], [-6.0, 3.6, 0.0], [-6.0, 3.6, 0.0], 46),
                *split_shots(S_B53, S_B54, [8.8, 4.8, -2.8], [7.8, 4.6, -1.8], [3.2, 3.6, 3.4], [3.2, 3.7, 3.4], 46),
                *split_shots(S_B54, S_B55, [8.5, 5.2, 2.5], [7.5, 4.8, 1.5], [-0.8, 3.5, 0.5], [-0.4, 3.6, -0.5], 52, shake=0.07),
                *split_shots(S_B55, S_BLACK, [0.4, 7.2, 13.5], [0.4, 6.6, 12.0], [-0.6, 3.6, 0.0], [-0.4, 3.8, -0.5], 54, shake=0.09),
                *split_shots(S_BLACK, END, [0.0, 4.0, 12.0], [0.0, 4.0, 12.0], [0.0, 4.0, 0.0], [0.0, 4.0, 0.0], 45),
            ],
            "characters": {
                "pickles": [
                    kf(S5, PICKLES_POS, 3.05, "idle", "angry", "golden_arms_aura"),
                    kf(S_B54, [-1.8, 0.0, 2.0], 3.05, "sprint", "angry", "golden_arms_aura"),
                    *hold(S_B55, END, [-1.6, 0.0, 1.4], 3.05, "talk", "angry", "golden_arms_aura"),
                ],
                "chad": [
                    kf(S5, CHAD_POS, 2.9, "idle", "panic"),
                    kf(S_B48, CHAD_POS, 2.9, "talk", "angry"),
                    kf(S_B50, CHAD_POS, 2.9, "idle", "panic"),
                    kf(S_B53, CHAD_POS, 2.9, "talk", "angry"),
                    *hold(S_B54, END, CHAD_POS, 2.9, "guard", "shocked"),
                ],
                "villain": [
                    kf(S5, VILLAIN_FWD, 0.4, "idle", "panic", "villain_dark_aura"),
                    kf(S_B51, VILLAIN_FWD, 0.4, "talk", "panic", "villain_dark_aura"),
                    *hold(S_B53, END, VILLAIN_FWD, 0.4, "idle", "shocked", "villain_dark_aura"),
                ],
                "creator": [
                    kf(S5, CREATOR_POS, 0.0, "talk", "cool", "creator_aura"),
                    kf(S_B48, CREATOR_POS, 0.0, "float", "cool", "creator_aura"),
                    kf(S_B50, CREATOR_POS, 0.0, "talk", "angry", "creator_aura"),
                    kf(S_B51, CREATOR_POS, 0.0, "float", "angry", "creator_aura"),
                    kf(S_B54, [0.4, 0.8, -2.8], 0.0, "sprint", "angry", "creator_aura"),
                    *hold(S_B55, END, [0.4, 0.8, -2.7], 0.0, "reach_hand", "angry", "creator_aura"),
                ],
            },
        },
    ]
