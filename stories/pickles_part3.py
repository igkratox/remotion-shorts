"""PicklesVerse Part 3 — Direct Continuation of Part 2.

Follows the supplied combined audio track and chronological script:
- Scene 1: Bright, peaceful Pickles City celebrating Pickles' victory; Chad arrives and performs an exaggerated full-body superhero pose (`hero_pose`); Pickles reacts with amusement; atmosphere darkens and golden chest symbol flickers (`chest_flicker`).
- Scene 2: Sky turns pitch black, supernatural dimensional crack opens (`skyCrack`), enormous Villain (`scale: 2.35`, dark obsidian armor, glowing eyes, supernatural aura) emerges -> close-up on Villain's face & glowing eyes -> smooth camera pull-back to wide shot clearly showing the giant Villain floating in the sky AND Pickles & Chad standing together below him.
- Scene 3: Mr. Beastn't interrupts using his exact permanent installed skin (`mr_beastnt`); wide shot with Villain -> full-body front-facing shot of Mr. Beastn't -> Villain annoyed close-up -> Mr. Beastn't intro -> Pickles & Chad looking toward Mr. Beastn't -> wide side-angle shot as Villain raises hand and releases a powerful supernatural wind gust (`villain_wind_gust`), blowing Mr. Beastn't backward and up into the air, tumbling continuously in the wind direction until he completely exits the screen.
- Scene 4: Return to Pickles, Chad, and the Villain; dark purple and black energy gathers around the Villain (`villain_dark_aura`); Pickles confidently prepares to fight; Villain shouts "DIE!".
- Scene 5: Pickles' golden chest symbol flickers and vanishes completely (`chest_flicker` -> `none`, `glow_i` -> 0); close-up transitions from chest to Pickles' shocked/fearful face; Chad panics.
- Scene 6: Close-up on Villain's hand gathering enormous dark purple & black energy (`villain_hand_charge`) -> wide shot of Villain launching the dark energy projectile toward powerless Pickles -> smooth tracking shot following the projectile -> Chad desperately warns Pickles -> massive dark purple flash & explosive shockwave on impact -> immediate CUT TO BLACK.
"""
from shorts.scene import HALF, OFF, close_up, cover, face, hold, kf, medium, shot, split_shots, wide

TITLE = "PICKLES PART 3: THE CREATOR OF ALL POWERS"
OUTPUT_PATH = "out/pickles_part3.mp4"
HIDE_CAPTIONS = False
END_CARD_TEXT = None

AUDIO = "/storage/emulated/0/voicefile/Pickle Sick Superpower/Part 3/lv_0_20261116014031.mp3"

BEATS = [
    # ====================================================
    # SCENE 1 — AFTER DEFEATING THE DRAGON (CITY CELEBRATION)
    # ====================================================
    {"id": "b1", "text": "After defeating the dragon, I became the strongest person in Pickles City.",
     "audio": (AUDIO, 0.02, 3.38), "pause": 0.08},
    {"id": "b2", "text": "Boss! Your number one assistant is here!",
     "audio": (AUDIO, 74.65, 76.85), "shout": True, "pause": 0.08},
    {"id": "b3", "text": "I even practiced my hero pose!",
     "audio": (AUDIO, 77.10, 79.10), "shout": True, "pause": 0.10},
    {"id": "b4", "text": "Chad was now my personal assistant.",
     "audio": (AUDIO, 3.68, 5.22), "pause": 0.08},
    {"id": "b5", "text": "Everyone was celebrating.",
     "audio": (AUDIO, 5.52, 6.65), "pause": 0.08},
    {"id": "b6", "text": "But something felt... wrong.",
     "audio": (AUDIO, 6.96, 8.68), "pause": 0.10},
    {"id": "b7", "text": "The golden symbol on my chest suddenly started flickering.",
     "audio": (AUDIO, 9.02, 11.48), "pause": 0.08},
    {"id": "b8", "text": "Wait... what's happening?",
     "audio": (AUDIO, 11.88, 13.06), "pause": 0.10},

    # ====================================================
    # SCENE 2 — THE VILLAIN ARRIVES
    # ====================================================
    {"id": "b9", "text": "Suddenly, the sky turned completely black.",
     "audio": (AUDIO, 13.38, 15.54), "pause": 0.08},
    {"id": "b10", "text": "A massive crack appeared above the city.",
     "audio": (AUDIO, 15.82, 17.46), "pause": 0.08},
    {"id": "b11", "text": "B-Boss?! What's THAT?!",
     "audio": (AUDIO, 79.90, 81.95), "shout": True, "pause": 0.10},
    {"id": "b12", "text": "So... you're the one who destroyed my dragon.",
     "audio": (AUDIO, 30.30, 35.25), "pause": 0.10},
    {"id": "b13", "text": "The dragon was only my servant.",
     "audio": (AUDIO, 35.68, 38.78), "pause": 0.10},
    {"id": "b14", "text": "I created every superpower in your world.",
     "audio": (AUDIO, 39.50, 43.88), "pause": 0.12},

    # ====================================================
    # SCENE 3 — MR. BEASTN'T INTERRUPTS & GETS BLOWN AWAY
    # ====================================================
    {"id": "b15", "text": "Hey, big guy! I've got a challenge for you! If you can—",
     "audio": (AUDIO, 88.85, 91.68), "pause": 0.06},
    {"id": "b16", "text": "Who is this guy?! I didn't even see him in the script!",
     "audio": (AUDIO, 44.36, 47.92), "pause": 0.08},
    {"id": "b17", "text": "Hi! I'm Mr. Beastn't!",
     "audio": (AUDIO, 91.90, 93.60), "shout": True, "pause": 0.08},
    {"id": "b18", "text": "No one cares.",
     "audio": (AUDIO, 48.40, 50.85), "pause": 0.08},
    {"id": "b19", "text": "Bro, you're not even in this video! You're supposed to be in our NEXT video!",
     "audio": (AUDIO, 19.74, 22.62), "pause": 0.08},
    {"id": "b20", "text": "Ugh... get out of here!",
     "audio": (AUDIO, 50.95, 52.75), "pause": 0.06},
    {"id": "b21", "text": "AAAAAAAHHHHH!",
     "audio": (AUDIO, 93.72, 94.76), "shout": True, "pause": 0.65},

    # ====================================================
    # SCENE 4 — THE VILLAIN'S REAL PLAN
    # ====================================================
    {"id": "b22", "text": "And now... I've come for what's mine.",
     "audio": (AUDIO, 53.55, 58.45), "pause": 0.08},
    {"id": "b23", "text": "Hahahaha!",
     "audio": (AUDIO, 58.65, 60.75), "shout": True, "pause": 0.08},
    {"id": "b24", "text": "Did you really think you were the only one with a secret?",
     "audio": (AUDIO, 60.85, 64.95), "pause": 0.10},
    {"id": "b25", "text": "You took my dragon away.",
     "audio": (AUDIO, 65.05, 67.65), "pause": 0.08},
    {"id": "b26", "text": "Now... I'll take everything from you.",
     "audio": (AUDIO, 67.75, 71.75), "pause": 0.10},
    {"id": "b27", "text": "Don't worry, Chad. I've got this.",
     "audio": (AUDIO, 22.86, 24.30), "pause": 0.08},
    {"id": "b28", "text": "DIE!",
     "audio": (AUDIO, 71.85, 73.15), "shout": True, "pause": 0.10},

    # ====================================================
    # SCENE 5 — PICKLES LOSES HIS POWER
    # ====================================================
    {"id": "b29", "text": "But then... my golden energy disappeared.",
     "audio": (AUDIO, 24.56, 26.50), "pause": 0.08},
    {"id": "b30", "text": "No... my powers...",
     "audio": (AUDIO, 26.80, 28.10), "pause": 0.08},
    {"id": "b31", "text": "Boss... I think we should run! Like... RIGHT NOW!",
     "audio": (AUDIO, 82.20, 85.45), "shout": True, "pause": 0.08},

    # ====================================================
    # SCENE 6 — FINAL ATTACK & CLIFFHANGER ENDING
    # ====================================================
    {"id": "b32", "text": "", "silent_dur": 1.35, "pause": 0.04},
    {"id": "b33", "text": "WAIT! NO!",
     "audio": (AUDIO, 28.34, 29.18), "shout": True, "pause": 0.24},
    {"id": "b34", "text": "PICKLES! LOOK OUT!",
     "audio": (AUDIO, 85.75, 87.65), "shout": True, "pause": 0.04},
    {"id": "b35", "text": "", "silent_dur": 1.15, "pause": 0.05},
]

MUSIC = {
    "file": "music/fallen-down.mp3",
    "under_voice": 0.014,
    "gaps": 0.028,
    "dropouts": [("b32", "b35.end")],
}

SFX = [
    # Scene 1: Peaceful celebration ambience & Chad's comedic hero pose
    ("b1+0.15", "sparkle", {"vol": 1.1}),
    ("b1+1.6", "reveal", {"vol": 0.85}),
    ("b2+0.1", "whoosh", {"dur": 0.6, "vol": 0.85}),
    ("b3+0.15", "pop", {"f": 720, "vol": 1.0}),
    ("b3+0.55", "sparkle", {"vol": 0.95}),
    ("b5+0.2", "sparkle", {"vol": 0.9}),
    # Atmosphere shifts & golden chest symbol flickers
    ("b6+0.2", "bell_low", {"vol": 1.15}),
    ("b7+0.15", "lightning", {"vol": 0.75}),
    ("b7+1.1", "pop_down", {"vol": 0.85}),
    ("b8+0.1", "riser", {"dur": 1.2, "vol": 1.0}),

    # Scene 2: Sky turns black, massive crack opens, Villain arrives
    ("b9", "thunder", {"dur": 2.4, "vol": 1.35}),
    ("b9+0.4", "wind", {"dur": 2.0, "vol": 1.0}),
    ("b10", "lightning", {"vol": 1.45}),
    ("b10+0.35", "dragon_breath", {"dur": 2.4, "vol": 1.35}),
    ("b11+0.1", "impact", {"vol": 1.05}),
    ("b12", "bell_low", {"vol": 1.25}),
    ("b12+2.2", "whoosh", {"dur": 1.2, "vol": 0.95}),
    ("b13+0.2", "dragon_breath", {"dur": 2.2, "vol": 1.1}),
    ("b14+0.3", "thunder", {"dur": 2.4, "vol": 1.2}),

    # Scene 3: Mr. Beastn't interrupts & gets blown away by supernatural wind
    ("b15", "pop", {"f": 780, "vol": 1.05}),
    ("b16+0.1", "pop_down", {"vol": 0.85}),
    ("b17+0.1", "sparkle", {"vol": 0.95}),
    ("b18+0.1", "thud", {"vol": 0.75}),
    ("b20+0.2", "whoosh", {"dur": 0.9, "vol": 1.3}),
    ("b20.end-0.2", "wind", {"dur": 2.3, "vol": 1.75}),
    ("b21", "whoosh", {"dur": 1.4, "vol": 1.55}),

    # Scene 4: Villain's real plan & dark energy gathering
    ("b22", "dragon_breath", {"dur": 2.6, "vol": 1.25}),
    ("b23", "thunder", {"dur": 2.0, "vol": 1.35}),
    ("b24+0.3", "bell_low", {"vol": 1.15}),
    ("b25+0.2", "riser", {"dur": 2.2, "vol": 1.15}),
    ("b26+0.2", "thunder", {"dur": 2.2, "vol": 1.25}),
    ("b27+0.1", "sparkle", {"vol": 1.05}),
    ("b28", "impact", {"vol": 1.65}),
    ("b28+0.1", "lightning", {"vol": 1.45}),

    # Scene 5: Pickles loses his power
    ("b29+0.15", "pop_down", {"vol": 1.2}),
    ("b29+0.8", "sad", {"vol": 1.05}),
    ("b30+0.1", "bell_low", {"vol": 1.2}),
    ("b31+0.1", "impact", {"vol": 1.0}),

    # Scene 6: Final dark energy charge, projectile tracking, massive impact & cut to black
    ("b32", "riser", {"dur": 1.35, "vol": 1.55}),
    ("b32+0.2", "lightning", {"vol": 1.35}),
    ("b33", "whoosh", {"dur": 1.1, "vol": 1.55}),
    ("b34", "riser", {"dur": 1.8, "vol": 1.6}),
    ("b34+0.4", "whoosh", {"dur": 1.3, "vol": 1.6}),
    ("b35", "impact", {"vol": 2.2}),
    ("b35+0.03", "thunder", {"dur": 0.55, "vol": 2.0}),
    ("b35+0.06", "lightning", {"dur": 0.45, "vol": 1.8}),
    ("b35+0.08", "twist", {"vol": 1.6}),
]

CAST = {
    "pickles": "pickles",
    "chad": "chad",
    "mr_beastnt": "mr_beastnt",
    "villain": "villain",
    "nami": {
        "skin": "fair",
        "hair": {"style": "ponytail", "color": "black"},
        "top": {"style": "hoodie", "color": "#f9a8d4", "secondary": "white", "sleeves": "long"},
        "bottom": {"style": "jeans", "color": "denim"},
        "shoes": {"style": "sneakers", "color": "white", "sole": "pink"},
        "blush": True,
        "scale": 0.98,
    },
    "student_fire": {
        "skin": "tan",
        "hair": {"style": "messyFringe", "color": "darkBrown"},
        "top": {"style": "pullover", "color": "orange", "secondary": "red", "sleeves": "long"},
        "bottom": {"style": "pants", "color": "charcoal"},
        "shoes": {"style": "sneakers", "color": "black", "sole": "orange"},
        "scale": 1.0,
    },
    "student_lightning": {
        "skin": "light",
        "hair": {"style": "sidePart", "color": "black"},
        "top": {"style": "hoodie", "color": "yellow", "secondary": "cyan", "sleeves": "long"},
        "bottom": {"style": "jeans", "color": "darkDenim"},
        "shoes": {"style": "sneakers", "color": "yellow", "sole": "white"},
        "scale": 1.0,
    },
}


def scenes(T):
    S2 = T.B["b2"] - 1
    S4 = T.B["b4"] - 1
    S6 = T.B["b6"] - 1
    S9 = T.B["b9"] - 1
    S12 = T.B["b12"] - 1
    S15 = T.B["b15"] - 1
    S20 = T.B["b20"] - 1
    S22 = T.B["b22"] - 1
    S25 = T.B["b25"] - 1
    S29 = T.B["b29"] - 1
    S32 = T.B["b32"] - 1
    END = T.END

    # Midpoints for multi-shot beats so every shot is between 1.0s and 3.5s
    M_b1 = (0 + S2) // 2
    M_b12 = (S12 + T.B["b13"] - 1) // 2
    M_b13 = (T.B["b13"] - 1 + T.B["b14"] - 1) // 2
    M_b14 = (T.B["b14"] - 1 + S15) // 2
    M_b15 = (S15 + T.B["b16"] - 1) // 2
    M_b16 = (T.B["b16"] - 1 + T.B["b17"] - 1) // 2
    M_b22 = (S22 + T.B["b23"] - 1) // 2
    M_b24 = (T.B["b24"] - 1 + S25) // 2
    M_b26 = (T.B["b26"] - 1 + T.B["b27"] - 1) // 2
    M_b31 = (T.B["b31"] - 1 + S32) // 2

    # Scene 6 projectile & cut-to-black frames
    F_PROJ_LAUNCH = T.B["b33"] - 1
    F_PROJ_IMPACT = T.B["b35"]
    F_CUT_BLACK = T.B["b35"] + 9  # ~0.53s of massive purple flash & shockwave, then immediate cut to black!

    return [
        # =========================================================================
        # SCENE 01A (0..S2): Bright peaceful city celebrating Pickles' victory
        # =========================================================================
        {
            "id": "scene_01_celebration",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": False,
            "startFrame": 0,
            "endFrame": S2,
            "cameraShots": [
                # Shot 1: Wide celebratory establishing shot of Pickles City with cheering citizens & floating Pickles
                shot(0, M_b1, [-3.2, 7.4, 20.5], [1.8, 6.4, 17.5], [0, 4.8, -0.5], [0, 5.0, -0.5], 58),
                # Shot 2: Hero low-angle shot of Pickles floating with golden heart-seed chest symbol
                shot(M_b1, S2, [-1.0, 4.5, 11.2], [0.8, 4.8, 9.2], [0, 5.4, 0.5], [0, 5.6, 0.5], 48),
            ],
            "characters": {
                "pickles": [
                    kf(0, [0.0, 1.4, 0.5], 0.0, "float", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(M_b1, [0.0, 1.8, 0.5], 0.0, "wave", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(S2, [0.0, 1.6, 0.5], 0.0, "float", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                ],
                "nami": hold(0, S2, [-4.8, 0.0, -0.8], 0.28, "celebrate", "smile"),
                "student_fire": hold(0, S2, [4.8, 0.0, -0.8], -0.28, "celebrate", "smile"),
                "student_lightning": hold(0, S2, [0.0, 0.0, -4.6], 0.0, "wave", "smile"),
            },
        },

        # =========================================================================
        # SCENE 01B (S2..S4): Chad arrives enthusiastically & performs full-body superhero pose
        # =========================================================================
        {
            "id": "scene_02_chad_pose",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": False,
            "startFrame": S2,
            "endFrame": S4,
            "cameraShots": [
                # Shot 1 (b2): Chad arriving enthusiastically beside Pickles
                shot(S2, T.B["b3"] - 1, [-1.5, 5.2, 14.5], [0.5, 4.8, 12.8], [0, 4.3, 0.5], [0, 4.3, 0.5], 54),
                # Shot 2 (b3): Full-body shot showing Chad performing his exaggerated superhero pose while Pickles watches amused
                shot(T.B["b3"] - 1, S4, [-1.2, 3.8, 13.2], [0.6, 3.6, 11.8], [-0.4, 3.6, 0.8], [-0.4, 3.7, 0.8], 54),
            ],
            "characters": {
                "chad": [
                    kf(S2, [-3.8, 0.0, 0.8], 0.35, "walk", "smile"),
                    kf(S2 + 8, [-2.4, 0.0, 1.0], 0.20, "talk", "smile"),
                    kf(T.B["b3"] - 1, [-2.4, 0.0, 1.0], 0.12, "hero_pose", "laugh"),
                    kf(S4, [-2.4, 0.0, 1.0], 0.12, "hero_pose", "laugh"),
                ],
                "pickles": [
                    kf(S2, [2.4, 1.2, 0.6], -0.35, "float", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(T.B["b3"] - 1, [2.4, 0.8, 0.6], -0.42, "idle", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(S4, [2.4, 0.8, 0.6], -0.42, "talk", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                ],
                "nami": hold(S2, S4, [5.4, 0.0, -3.2], -0.35, "wave", "smile"),
            },
        },

        # =========================================================================
        # SCENE 01C (S4..S6): "Chad was now my personal assistant. Everyone was celebrating."
        # =========================================================================
        {
            "id": "scene_03_assistant_celebration",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": False,
            "startFrame": S4,
            "endFrame": S6,
            "cameraShots": [
                shot(S4, T.B["b5"] - 1, [0.8, 4.8, 12.8], [-0.8, 4.6, 11.2], [0, 4.3, 0.6], [0, 4.3, 0.6], 52),
                shot(T.B["b5"] - 1, S6, [-2.4, 6.2, 17.5], [2.0, 5.8, 15.5], [0, 4.4, -0.5], [0, 4.4, -0.5], 56),
            ],
            "characters": {
                "pickles": hold(S4, S6, [2.2, 1.0, 0.6], -0.25, "talk", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                "chad": hold(S4, S6, [-2.4, 0.0, 0.8], 0.25, "hero_pose", "smile"),
                "nami": hold(S4, S6, [-5.2, 0.0, -3.2], 0.30, "celebrate", "smile"),
                "student_fire": hold(S4, S6, [5.2, 0.0, -3.2], -0.30, "celebrate", "smile"),
            },
        },

        # =========================================================================
        # SCENE 01D (S6..S9): Atmosphere shifts + Golden chest symbol flickering in detailed close-up
        # =========================================================================
        {
            "id": "scene_04_chest_flicker",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#1e293b",
            "startFrame": S6,
            "endFrame": S9,
            "cameraShots": [
                # Shot 1 (b6): Medium shot as the sky dims and Pickles senses something wrong
                shot(S6, T.B["b7"] - 1, [-1.2, 5.0, 11.5], [0.4, 4.7, 9.6], [0, 4.2, 0.8], [0, 4.2, 0.8], 48),
                # Shot 2 (b7): Detailed CLOSE-UP on Pickles' golden chest symbol flickering erratically
                shot(T.B["b7"] - 1, T.B["b8"] - 1, [0.5, 3.6, 5.4], [-0.3, 3.5, 4.6], [0.0, 3.3, 0.8], [0.0, 3.3, 0.8], 38, shake=0.04),
                # Shot 3 (b8): Close-up on Pickles' confused face with flickering chest symbol visible at bottom of frame
                shot(T.B["b8"] - 1, S9, [0.0, 4.3, 6.6], [0.0, 4.4, 5.8], [0.0, 4.0, 0.8], [0.0, 4.1, 0.8], 42, shake=0.04),
            ],
            "characters": {
                "pickles": [
                    kf(S6, [0.0, 0.2, 0.8], 0.0, "idle", "shocked", prop="chest_divine_glow", glow="#facc15", glow_i=0.85),
                    kf(T.B["b7"] - 1, [0.0, 0.0, 0.8], 0.0, "stare_palms", "shocked", prop="chest_flicker", glow="#facc15", glow_i=0.45),
                    kf(T.B["b8"] - 1, [0.0, 0.0, 0.8], 0.0, "talk", "panic", prop="chest_flicker", glow="#facc15", glow_i=0.35),
                    kf(S9, [0.0, 0.0, 0.8], 0.0, "talk", "panic", prop="chest_flicker", glow="#facc15", glow_i=0.35),
                ],
                "chad": hold(S6, S9, [-4.8, 0.0, -0.6], 0.35, "idle", "shocked"),
            },
        },

        # =========================================================================
        # SCENE 02A (S9..S12): Sky turns black, massive crack opens, Villain emerges, Chad reacts
        # Follows Camera Sequence Steps 1 & 2:
        # 1. Dramatic wide shot of the enormous crack opening in the dark sky.
        # 2. Villain emerging from the crack and floating in the air.
        # =========================================================================
        {
            "id": "scene_05_sky_crack_opens",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyCrack": True,
            "skyColor": "#05020a",
            "startFrame": S9,
            "endFrame": S12,
            "cameraShots": [
                # Step 1 (b9): Dramatic wide low-angle shot of the enormous supernatural crack opening across the black sky
                shot(S9, T.B["b10"] - 1, [-2.5, 6.2, 19.5], [1.5, 6.8, 18.0], [0, 15.5, -6.5], [0, 16.5, -6.5], 58, shake=0.06),
                # Step 2 (b10): Wide shot showing the enormous Villain emerging from the crack and floating in the air
                shot(T.B["b10"] - 1, T.B["b11"] - 1, [1.5, 8.5, 18.0], [-1.2, 9.2, 16.5], [0, 14.5, -6.5], [0, 13.5, -6.5], 56, shake=0.07),
                # Chad reaction (b11): Low-angle shot showing terrified Chad & Pickles below looking up at the giant Villain above
                shot(T.B["b11"] - 1, S12, [0.0, 5.2, 18.5], [0.0, 5.8, 20.5], [0, 8.5, -3.5], [0, 9.5, -4.5], 60, shake=0.06),
            ],
            "characters": {
                "villain": [
                    kf(S9, [0.0, 18.5, -6.5], 0.0, "float", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=0.6),
                    kf(T.B["b10"] - 1, [0.0, 14.2, -6.5], 0.0, "float", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(T.B["b11"] - 1, [0.0, 9.6, -6.5], 0.0, "float", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(S12, [0.0, 9.4, -6.5], 0.0, "float", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                ],
                "pickles": hold(S9, S12, [-2.8, 0.0, 1.8], 0.15, "idle", "shocked", prop="chest_divine_glow", glow="#facc15", glow_i=0.8),
                "chad": [
                    kf(S9, [2.8, 0.0, 1.8], -0.15, "idle", "shocked"),
                    kf(T.B["b11"] - 1, [2.8, 0.0, 1.8], -0.15, "point", "panic"),
                    kf(S12, [2.8, 0.0, 1.8], -0.15, "panting", "panic"),
                ],
            },
        },

        # =========================================================================
        # SCENE 02B (S12..S15): Villain Introduction & Camera Sequence Steps 3, 4, 5:
        # 3. Immediately CUT TO A CLOSE-UP of the villain's face and glowing eyes.
        # 4. Smoothly PULL THE CAMERA BACK to a carefully positioned cinematic wide shot.
        # 5. Clearly show the enormous villain floating in the sky AND Pickles and Chad standing together below him.
        # =========================================================================
        {
            "id": "scene_06_villain_speaks",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyCrack": True,
            "skyColor": "#05020a",
            "startFrame": S12,
            "endFrame": S15,
            "cameraShots": [
                # Step 3 (first half of b12): Immediate intimidating CLOSE-UP of the Villain's face and glowing supernatural eyes
                shot(S12, M_b12, [-0.6, 20.2, 4.8], [0.6, 20.0, 3.4], [0.0, 19.7, -6.5], [0.0, 19.7, -6.5], 40, shake=0.05),
                # Step 4 & 5 (second half of b12): Smooth CAMERA PULL-BACK to wide shot showing Giant Villain in sky + Pickles & Chad below
                shot(M_b12, T.B["b13"] - 1, [0.0, 16.5, 9.5], [0.0, 7.2, 22.8], [0.0, 17.5, -5.5], [0.0, 9.2, -2.5], 60),
                # b13 Shot 1: Wide 3-character composition holding spatial continuity (Villain towering above, Pickles & Chad below)
                shot(T.B["b13"] - 1, M_b13, [-2.2, 6.8, 22.5], [2.2, 7.2, 21.5], [0.0, 9.2, -2.5], [0.0, 9.5, -2.5], 60),
                # b13 Shot 2: Reaction medium shot of Pickles and Chad looking up in disbelief
                shot(M_b13, T.B["b14"] - 1, [-1.2, 4.8, 12.8], [1.2, 4.6, 11.4], [0.0, 4.4, 1.8], [0.0, 4.5, 1.8], 52),
                # b14 Shot 1: Low-angle medium close-up of the Villain speaking ("I created every superpower in your world.")
                shot(T.B["b14"] - 1, M_b14, [-1.5, 16.5, 7.2], [1.5, 17.2, 5.8], [0.0, 18.8, -6.5], [0.0, 19.2, -6.5], 46),
                # b14 Shot 2: Wide cinematic shot showing all 3 characters (enormous Villain above, Pickles & Chad below)
                shot(M_b14, S15, [2.0, 7.0, 22.5], [-1.5, 6.8, 21.8], [0.0, 9.2, -2.5], [0.0, 9.0, -2.5], 60),
            ],
            "characters": {
                "villain": [
                    kf(S12, [0.0, 9.4, -6.5], 0.0, "talk", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(T.B["b13"] - 1, [0.0, 9.4, -6.5], 0.0, "point_down", "cool", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(T.B["b14"] - 1, [0.0, 9.4, -6.5], 0.0, "talk", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(S15, [0.0, 9.4, -6.5], 0.0, "float", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                ],
                "pickles": [
                    kf(S12, [-2.8, 0.0, 1.8], 0.12, "idle", "shocked", prop="chest_divine_glow", glow="#facc15", glow_i=0.85),
                    kf(M_b13, [-2.8, 0.0, 1.8], 0.12, "stare_palms", "shocked", prop="chest_divine_glow", glow="#facc15", glow_i=0.85),
                    kf(S15, [-2.8, 0.0, 1.8], 0.12, "idle", "shocked", prop="chest_divine_glow", glow="#facc15", glow_i=0.85),
                ],
                "chad": [
                    kf(S12, [2.8, 0.0, 1.8], -0.12, "panting", "panic"),
                    kf(S15, [2.8, 0.0, 1.8], -0.12, "panting", "shocked"),
                ],
            },
        },

        # =========================================================================
        # SCENE 03A (S15..S20): Mr. Beastn't Interrupts (Exact permanent installed skin)
        # - Starts with camera showing Mr. Beastn't clearly visible along with the Villain
        # - Moves to full-body front-facing shot of Mr. Beastn't from head to feet
        # - Cuts to Villain's confused/annoyed close-up
        # - Returns to Mr. Beastn't full-body/medium shot when introducing himself
        # - Shows Pickles & Chad looking toward Mr. Beastn't when Pickles responds
        # =========================================================================
        {
            "id": "scene_07_mr_beastnt_interrupts",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyCrack": True,
            "skyColor": "#05020a",
            "startFrame": S15,
            "endFrame": S20,
            "cameraShots": [
                # b15 Shot 1: Wide shot showing Mr. Beastn't entering energetically on the right AND the giant Villain in the sky
                shot(S15, M_b15, [1.5, 6.8, 22.0], [2.4, 6.4, 19.5], [1.2, 8.2, -2.0], [1.8, 7.8, -1.5], 60),
                # b15 Shot 2: Full-body, front-facing shot of Mr. Beastn't from head to feet showing his exact permanent installed skin
                shot(M_b15, T.B["b16"] - 1, [4.2, 3.1, 11.4], [4.2, 3.0, 10.2], [4.2, 2.7, 2.2], [4.2, 2.7, 2.2], 52),
                # b16 Shot 1: Villain's confused and annoyed close-up ("Who is this guy?!")
                shot(T.B["b16"] - 1, M_b16, [0.8, 20.0, 4.6], [-0.4, 19.8, 3.8], [0.0, 19.6, -6.5], [0.0, 19.6, -6.5], 42),
                # b16 Shot 2: Low-angle medium shot of annoyed Villain looking down at Mr. Beastn't ("I didn't even see him in the script!")
                shot(M_b16, T.B["b17"] - 1, [2.2, 16.8, 7.5], [1.0, 17.2, 6.4], [0.0, 18.5, -6.5], [0.0, 18.8, -6.5], 48),
                # b17: Return to Mr. Beastn't's full-body front-facing shot ("Hi! I'm Mr. Beastn't!")
                shot(T.B["b17"] - 1, T.B["b18"] - 1, [4.2, 3.1, 10.8], [4.2, 3.2, 9.6], [4.2, 2.8, 2.2], [4.2, 2.9, 2.2], 50),
                # b18: Villain bored, dismissive close-up ("No one cares.")
                shot(T.B["b18"] - 1, T.B["b19"] - 1, [-0.5, 20.0, 4.2], [0.5, 19.9, 3.6], [0.0, 19.6, -6.5], [0.0, 19.6, -6.5], 40),
                # b19: Wide/medium-wide shot showing Pickles (with Chad beside him) looking toward Mr. Beastn't as Pickles speaks
                shot(T.B["b19"] - 1, S20, [-0.5, 4.8, 16.5], [0.5, 4.6, 15.2], [-0.2, 3.6, 1.8], [0.4, 3.6, 1.8], 56),
            ],
            "characters": {
                "villain": [
                    kf(S15, [0.0, 9.4, -6.5], 0.18, "float", "shocked", prop="villain_dark_aura", glow="#9333ea", glow_i=0.9),
                    kf(T.B["b16"] - 1, [0.0, 9.4, -6.5], 0.15, "talk", "shocked", prop="villain_dark_aura", glow="#9333ea", glow_i=0.9),
                    kf(M_b16, [0.0, 9.4, -6.5], 0.15, "point_down", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=0.9),
                    kf(T.B["b18"] - 1, [0.0, 9.4, -6.5], 0.10, "talk", "deadpan", prop="villain_dark_aura", glow="#9333ea", glow_i=0.8),
                    kf(S20, [0.0, 9.4, -6.5], 0.10, "float", "deadpan", prop="villain_dark_aura", glow="#9333ea", glow_i=0.8),
                ],
                "mr_beastnt": [
                    kf(S15, [4.2, 0.0, 2.2], -0.15, "wave", "smile"),
                    kf(M_b15, [4.2, 0.0, 2.2], 0.0, "talk", "smile"),
                    kf(T.B["b16"] - 1, [4.2, 0.0, 2.2], 0.0, "idle", "smile"),
                    kf(T.B["b17"] - 1, [4.2, 0.0, 2.2], 0.0, "wave", "smile"),
                    kf(T.B["b18"] - 1, [4.2, 0.0, 2.2], -0.25, "idle", "shocked"),
                    kf(S20, [4.2, 0.0, 2.2], -0.35, "idle", "shocked"),
                ],
                "pickles": [
                    kf(S15, [-1.4, 0.0, 1.8], 0.45, "idle", "shocked", prop="chest_divine_glow", glow="#facc15", glow_i=0.8),
                    kf(T.B["b19"] - 1, [-1.4, 0.0, 1.8], face([-1.4, 0, 1.8], [4.2, 0, 2.2]), "talk", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=0.8),
                    kf(S20, [-1.4, 0.0, 1.8], face([-1.4, 0, 1.8], [4.2, 0, 2.2]), "point", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=0.8),
                ],
                "chad": [
                    kf(S15, [-6.2, 0.0, 1.4], 0.55, "idle", "shocked"),
                    kf(T.B["b19"] - 1, [-6.2, 0.0, 1.4], face([-6.2, 0, 1.4], [4.2, 0, 2.2]), "idle", "deadpan"),
                    kf(S20, [-6.2, 0.0, 1.4], face([-6.2, 0, 1.4], [4.2, 0, 2.2]), "idle", "deadpan"),
                ],
            },
        },

        # =========================================================================
        # SCENE 03B (S20..S22): MR. BEASTN'T GETS BLOWN AWAY — WIDE SIDE-ANGLE SHOT
        # - Villain on the left ([-6.5, 5.5, -1.0]) facing right (+X, rotY=HALF) releasing supernatural wind gust
        # - Mr. Beastn't standing directly in its path ([1.8, 0.0, -1.0])
        # - Pushed backward in +X direction, lifted into the air, spinning & tumbling continuously
        #   until he completely exits the right edge of the screen ([26.5, 17.5, -1.0])!
        # =========================================================================
        {
            "id": "scene_08_beastnt_blown_away",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyCrack": True,
            "skyColor": "#05020a",
            "startFrame": S20,
            "endFrame": S22,
            "cameraShots": [
                # Shot 1 (b20): Wide side-angle shot showing Villain raising hand on left & releasing wind toward Mr. Beastn't on right
                shot(S20, T.B["b21"] - 1, [0.0, 5.8, 24.5], [0.8, 6.0, 24.5], [-0.5, 4.8, -0.5], [0.5, 5.2, -0.5], 60, shake=0.06),
                # Shot 2 (b21): Continuous wide side-angle shot capturing Mr. Beastn't flying with the wind until he completely exits the right edge of the screen
                shot(T.B["b21"] - 1, S22, [0.8, 6.0, 24.5], [2.4, 6.8, 24.5], [0.5, 5.2, -0.5], [3.2, 6.5, -0.5], 60, shake=0.08),
            ],
            "characters": {
                "villain": [
                    kf(S20, [-4.6, 2.2, -2.2], HALF, "talk", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(S20 + 10, [-4.6, 2.2, -2.2], HALF, "point", "angry", prop="villain_wind_gust", glow="#9333ea", glow_i=1.0),
                    kf(S22, [-4.6, 2.2, -2.2], HALF, "point", "angry", prop="villain_wind_gust", glow="#9333ea", glow_i=1.0),
                ],
                "mr_beastnt": [
                    # Standing in path of wind -> pushed backward (+X) -> lifted into air -> tumbling continuously off-screen right (+X/+Y)
                    kf(S20, [2.2, 0.0, 1.2], -HALF, "idle", "shocked", rx=0.0, rz=0.0),
                    kf(S20 + 14, [2.8, 0.0, 1.2], -HALF, "panting", "panic", rx=0.0, rz=-0.25),
                    kf(T.B["b21"] - 1, [3.6, 1.2, 1.2], -HALF + 0.8, "knocked", "panic", rx=0.5, rz=-0.9),
                    kf(T.B["b21"] + 10, [7.2, 5.2, 1.2], -HALF + 3.2, "knocked", "panic", rx=2.2, rz=-3.2),
                    kf(S22 - 4, [13.8, 10.8, 1.2], -HALF + 6.4, "knocked", "panic", rx=4.8, rz=-6.5),
                    kf(S22, [19.5, 14.8, 1.2], -HALF + 8.5, "knocked", "panic", rx=6.5, rz=-9.0),
                ],
            },
        },

        # =========================================================================
        # SCENE 04A (S22..S25): THE VILLAIN'S THREAT (Part 1: b22..b24)
        # Return to Pickles, Chad, and the Villain floating above them
        # =========================================================================
        {
            "id": "scene_09_villain_threat_1",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyCrack": True,
            "skyColor": "#05020a",
            "startFrame": S22,
            "endFrame": S25,
            "cameraShots": [
                # b22 Shot 1: Cinematic wide shot showing the Villain floating above Pickles and Chad
                shot(S22, M_b22, [-1.8, 7.0, 22.8], [1.8, 7.4, 21.8], [0.0, 9.2, -2.5], [0.0, 9.5, -2.5], 60),
                # b22 Shot 2: Low-angle medium shot of the Villain as dark purple and black energy gathers around him
                shot(M_b22, T.B["b23"] - 1, [-1.4, 16.8, 7.2], [1.2, 17.5, 5.8], [0.0, 19.0, -6.5], [0.0, 19.4, -6.5], 46),
                # b23: Intimidating close-up of the Villain laughing maniacally ("Hahahaha!")
                shot(T.B["b23"] - 1, T.B["b24"] - 1, [0.0, 20.0, 4.4], [0.0, 20.2, 3.2], [0.0, 19.7, -6.5], [0.0, 19.8, -6.5], 40, shake=0.07),
                # b24 Shot 1: Low-angle shot of Villain pointing down ("Did you really think you were the only one with a secret?")
                shot(T.B["b24"] - 1, M_b24, [2.2, 16.5, 7.8], [-1.8, 17.0, 6.6], [0.0, 18.8, -6.5], [0.0, 19.0, -6.5], 48),
                # b24 Shot 2: Reaction shot of Pickles and Chad below with the Villain's aura looming above
                shot(M_b24, S25, [-1.0, 4.8, 12.8], [1.0, 4.6, 11.4], [0.0, 4.4, 1.8], [0.0, 4.4, 1.8], 52),
            ],
            "characters": {
                "villain": [
                    kf(S22, [0.0, 9.4, -6.5], 0.0, "talk", "cool", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(T.B["b23"] - 1, [0.0, 9.6, -6.5], 0.0, "celebrate", "laugh", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(T.B["b24"] - 1, [0.0, 9.4, -6.5], 0.0, "point_down", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(S25, [0.0, 9.4, -6.5], 0.0, "talk", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                ],
                "pickles": hold(S22, S25, [-2.8, 0.0, 1.8], 0.12, "idle", "shocked", prop="chest_divine_glow", glow="#facc15", glow_i=0.9),
                "chad": hold(S22, S25, [2.8, 0.0, 1.8], -0.12, "panting", "panic"),
            },
        },

        # =========================================================================
        # SCENE 04B (S25..S29): THE VILLAIN'S THREAT (Part 2: b25..b28)
        # - Villain threatens to take everything
        # - Pickles confidently prepares to fight ("Don't worry, Chad. I've got this.")
        # - Villain shouts "DIE!"
        # =========================================================================
        {
            "id": "scene_10_villain_threat_2",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyCrack": True,
            "skyColor": "#05020a",
            "startFrame": S25,
            "endFrame": S29,
            "cameraShots": [
                # b25: Intimidating close-up of the Villain ("You took my dragon away.")
                shot(S25, T.B["b26"] - 1, [-0.8, 20.0, 4.4], [0.8, 19.9, 3.5], [0.0, 19.6, -6.5], [0.0, 19.6, -6.5], 40, shake=0.05),
                # b26 Shot 1: Wide dramatic shot showing the enormous Villain above Pickles & Chad ("Now... I'll take everything from you.")
                shot(T.B["b26"] - 1, M_b26, [2.0, 7.2, 22.8], [-1.5, 6.8, 21.6], [0.0, 9.2, -2.5], [0.0, 9.4, -2.5], 60, shake=0.05),
                # b26 Shot 2: Low-angle shot of Villain surging with dark purple energy
                shot(M_b26, T.B["b27"] - 1, [-1.2, 16.5, 7.4], [1.2, 17.2, 6.2], [0.0, 18.8, -6.5], [0.0, 19.2, -6.5], 48, shake=0.06),
                # b27: Hero medium shot of Pickles confidently preparing to fight ("Don't worry, Chad. I've got this.")
                shot(T.B["b27"] - 1, T.B["b28"] - 1, [-1.4, 4.8, 11.4], [0.6, 4.6, 9.8], [-1.2, 4.3, 1.8], [-1.2, 4.4, 1.8], 50),
                # b28: Extreme close-up of Villain roaring "DIE!"
                shot(T.B["b28"] - 1, S29, [0.0, 20.1, 4.0], [0.0, 20.0, 2.8], [0.0, 19.7, -6.5], [0.0, 19.7, -6.5], 38, shake=0.11),
            ],
            "characters": {
                "villain": [
                    kf(S25, [0.0, 9.4, -6.5], 0.0, "talk", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(T.B["b26"] - 1, [0.0, 9.6, -6.5], 0.0, "point_down", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(T.B["b28"] - 1, [0.0, 9.8, -6.5], 0.0, "point", "angry", prop="villain_hand_charge", glow="#9333ea", glow_i=1.0),
                    kf(S29, [0.0, 9.8, -6.5], 0.0, "point", "angry", prop="villain_hand_charge", glow="#9333ea", glow_i=1.0),
                ],
                "pickles": [
                    kf(S25, [-2.8, 0.0, 1.8], 0.12, "idle", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=0.95),
                    kf(T.B["b27"] - 1, [-2.6, 0.5, 1.8], 0.15, "point", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(S29, [-2.6, 0.5, 1.8], 0.15, "point", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                ],
                "chad": hold(S25, S29, [2.8, 0.0, 1.8], -0.20, "idle", "shocked"),
            },
        },

        # =========================================================================
        # SCENE 05 (S29..S32): PICKLES LOSES HIS POWER
        # - Close-up of Pickles' chest symbol as golden particles flicker and disappear completely; golden aura vanishes
        # - Smooth transition from chest close-up to Pickles' facial close-up (confidence -> confusion & fear)
        # - Chad becomes visibly terrified ("Boss... I think we should run! Like... RIGHT NOW!")
        # =========================================================================
        {
            "id": "scene_11_power_lost",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyCrack": True,
            "skyColor": "#05020a",
            "startFrame": S29,
            "endFrame": S32,
            "cameraShots": [
                # b29: Close-up on Pickles' chest symbol as the golden particles & aura flicker and disappear completely
                shot(S29, T.B["b30"] - 1, [-2.2, 3.6, 5.8], [-2.5, 3.5, 5.0], [-2.6, 3.3, 1.8], [-2.6, 3.3, 1.8], 38, shake=0.05),
                # b30: Smooth transition rising from Pickles' chest close-up to his facial close-up (confidence -> confusion & fear)
                shot(T.B["b30"] - 1, T.B["b31"] - 1, [-2.5, 3.6, 5.2], [-2.6, 4.4, 6.2], [-2.6, 3.4, 1.8], [-2.6, 4.3, 1.8], 40, shake=0.04),
                # b31 Shot 1: Close-up / medium shot of terrified Chad ("Boss... I think we should run!")
                shot(T.B["b31"] - 1, M_b31, [2.8, 4.6, 8.8], [2.4, 4.5, 7.6], [2.8, 4.2, 1.8], [2.8, 4.2, 1.8], 44, shake=0.06),
                # b31 Shot 2: Two-shot of powerless Pickles and panicked Chad ("Like... RIGHT NOW!")
                shot(M_b31, S32, [0.0, 4.8, 12.8], [0.0, 4.6, 11.4], [0.0, 4.2, 1.8], [0.0, 4.2, 1.8], 52, shake=0.06),
            ],
            "characters": {
                "pickles": [
                    # Golden chest symbol flickers -> vanishes completely; golden aura fades to 0.0
                    kf(S29, [-2.6, 0.2, 1.8], 0.0, "idle", "cool", prop="chest_flicker", glow="#facc15", glow_i=0.65),
                    kf(S29 + 14, [-2.6, 0.0, 1.8], 0.0, "stare_palms", "shocked", prop="chest_flicker", glow="#facc15", glow_i=0.18),
                    kf(T.B["b30"] - 2, [-2.6, 0.0, 1.8], 0.0, "stare_palms", "panic", prop="none", glow="#facc15", glow_i=0.0),
                    kf(S32, [-2.6, 0.0, 1.8], 0.0, "stare_palms", "panic", prop="none", glow="#facc15", glow_i=0.0),
                ],
                "chad": [
                    kf(S29, [2.8, 0.0, 1.8], -0.25, "idle", "shocked"),
                    kf(T.B["b31"] - 1, [2.8, 0.0, 1.8], -0.25, "panting", "panic"),
                    kf(M_b31, [2.8, 0.0, 1.8], -0.20, "point", "panic"),
                    kf(S32, [2.8, 0.0, 1.8], -0.20, "panting", "panic"),
                ],
                "villain": hold(S29, S32, [0.0, 9.8, -6.5], 0.0, "point", "angry", prop="villain_hand_charge", glow="#9333ea", glow_i=1.0),
            },
        },

        # =========================================================================
        # SCENE 06 (S32..END): FINAL ATTACK & CLIFFHANGER ENDING
        # - Close-up of Villain's hand as enormous dark purple & black energy gathers around it (b32)
        # - Cut to WIDE CINEMATIC SHOT showing Villain above and powerless Pickles below as projectile launches (b33: "WAIT! NO!")
        # - Smooth cinematic tracking shot following the projectile approaching Pickles while Chad warns him (b34: "PICKLES! LOOK OUT!")
        # - Massive dark purple flash and explosive shockwave when blast hits Pickles (b35) -> Immediate CUT TO BLACK!
        # =========================================================================
        {
            "id": "scene_12_final_attack_cliffhanger",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyCrack": True,
            "skyColor": "#05020a",
            "darkProjectile": {
                "startFrame": F_PROJ_LAUNCH,
                "impactFrame": F_PROJ_IMPACT,
                "cutToBlackFrame": F_CUT_BLACK,
                "fromPos": [-3.2, 18.2, -4.5],
                "toPos": [-2.6, 3.2, 1.8],
            },
            "startFrame": S32,
            "endFrame": END,
            "cameraShots": [
                # Shot 1 (b32): Close-up of the Villain's hand as enormous dark purple & black energy gathers around it
                shot(S32, F_PROJ_LAUNCH, [-1.5, 17.8, 6.2], [-1.8, 17.6, 4.8], [-2.2, 17.5, -3.2], [-2.4, 17.4, -3.2], 48, shake=0.08),
                # Shot 2 (b33: "WAIT! NO!"): Wide cinematic shot showing Villain high above launching the blast and Pickles below
                shot(F_PROJ_LAUNCH, T.B["b34"] - 1, [0.0, 7.5, 22.8], [0.0, 6.8, 21.0], [-1.0, 9.8, -2.0], [-1.5, 8.2, -1.0], 60, shake=0.09),
                # Shot 3 (b34: "PICKLES! LOOK OUT!"): Smooth cinematic tracking shot following the dark purple energy projectile approaching Pickles
                shot(T.B["b34"] - 1, F_PROJ_IMPACT, [1.2, 9.5, 16.5], [-0.4, 5.2, 11.2], [-2.2, 9.0, -0.5], [-2.6, 3.6, 1.8], 54, shake=0.10),
                # Shot 4 (b35..END): Impact shockwave on Pickles & immediate cut to black
                shot(F_PROJ_IMPACT, END, [-0.4, 5.2, 11.2], [-0.8, 4.6, 9.6], [-2.6, 3.4, 1.8], [-2.6, 3.2, 1.8], 50, shake=0.14),
            ],
            "characters": {
                "villain": [
                    kf(S32, [0.0, 9.8, -6.5], 0.0, "point", "angry", prop="villain_hand_charge", glow="#9333ea", glow_i=1.0),
                    kf(F_PROJ_LAUNCH, [0.0, 9.8, -6.5], 0.0, "point_down", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                    kf(END, [0.0, 9.8, -6.5], 0.0, "point_down", "angry", prop="villain_dark_aura", glow="#9333ea", glow_i=1.0),
                ],
                "pickles": [
                    kf(S32, [-2.6, 0.0, 1.8], 0.08, "panting", "panic", prop="none", glow="#facc15", glow_i=0.0),
                    kf(F_PROJ_LAUNCH, [-2.6, 0.0, 1.8], 0.08, "stare_palms", "panic", prop="none", glow="#facc15", glow_i=0.0),
                    kf(END, [-2.6, 0.0, 1.8], 0.08, "stare_palms", "panic", prop="none", glow="#facc15", glow_i=0.0),
                ],
                "chad": [
                    kf(S32, [2.8, 0.0, 1.8], -0.35, "panting", "panic"),
                    kf(T.B["b34"] - 1, [2.8, 0.0, 1.8], face([2.8, 0, 1.8], [-2.6, 0, 1.8]), "point", "panic"),
                    kf(END, [2.8, 0.0, 1.8], face([2.8, 0, 1.8], [-2.6, 0, 1.8]), "point", "panic"),
                ],
            },
        },
    ]
