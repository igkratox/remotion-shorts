"""Pickles Part 2: The Dragon's Heart-Seed (Direct Continuation of Part 1).

Maintains EXACTLY the same visual identity, animation style, character designs,
character proportions, textures, lighting style, environment, color grading,
atmosphere, and overall cinematic quality as Part 1.
"""
from shorts.scene import HALF, OFF, close_up, cover, face, hold, kf, medium, shot, split_shots, wide

TITLE = "PICKLES PART 2: THE DRAGON'S HEART-SEED"
OUTPUT_PATH = "out/pickles_part2.mp4"
HIDE_CAPTIONS = False
END_CARD_TEXT = None

PICKLES_MP3 = "/storage/emulated/0/voicefile/Pickle Sick Superpower/part 2/Pickles.mp3"
CHAD_MP3 = "/storage/emulated/0/voicefile/Pickle Sick Superpower/part 2/chad.mp3"

BEATS = [
    # Scene 01: Colossal dragon & underground source of every superpower
    {"id": "b1", "text": "This wasn't just any dragon.",
     "audio": (PICKLES_MP3, 0.04, 1.54), "pause": 0.08},
    {"id": "b2", "text": "It was the source of every superpower.",
     "audio": (PICKLES_MP3, 1.84, 3.86), "pause": 0.08},

    # Scene 02: Energy leaking into town, sick students absorbing it
    {"id": "b3", "text": "Its energy had been leaking into our town.",
     "audio": (PICKLES_MP3, 4.08, 5.86), "pause": 0.08},
    {"id": "b4", "text": "When people got sick, their bodies absorbed it.",
     "audio": (PICKLES_MP3, 6.08, 8.18), "pause": 0.10},

    # Scene 03: Dragon taking all powers back
    {"id": "b5", "text": "But now, the dragon was taking it all back.",
     "audio": (PICKLES_MP3, 8.46, 10.96), "pause": 0.10},

    # Scene 04: Running through the rain, catching a cold & sneezing
    {"id": "b6", "text": "Then, running through the rain... I caught a cold.",
     "audio": (PICKLES_MP3, 11.20, 13.32), "pause": 0.08},
    {"id": "b7", "text": "I sneezed.",
     "audio": (PICKLES_MP3, 13.45, 14.14), "pause": 0.08},

    # Scene 05: Chest glowing & golden symbol (Dragon's heart-seed)
    {"id": "b8", "text": "And my chest started glowing.",
     "audio": (PICKLES_MP3, 14.30, 15.70), "pause": 0.10},
    {"id": "b9", "text": "A golden symbol appeared.",
     "audio": (PICKLES_MP3, 15.95, 17.24), "pause": 0.10},
    {"id": "b10", "text": "The dragon's heart-seed.",
     "audio": (PICKLES_MP3, 17.48, 18.72), "pause": 0.10},

    # Scene 06: Inside me all along — already full
    {"id": "b11", "text": "It had been inside me all along.",
     "audio": (PICKLES_MP3, 18.92, 20.40), "pause": 0.08},
    {"id": "b12", "text": "That's why I never got powers.",
     "audio": (PICKLES_MP3, 20.58, 21.88), "pause": 0.08},
    {"id": "b13", "text": "I was already full.",
     "audio": (PICKLES_MP3, 22.06, 23.12), "pause": 0.12},

    # Scene 07: Chad shocked realization
    {"id": "b14", "text": "Pickles...? Is that... you?!",
     "audio": (CHAD_MP3, 0.06, 2.30), "shout": True, "pause": 0.12},

    # Scene 08: Dragon roars and attacks
    {"id": "b15", "text": "The dragon roared and attacked.",
     "audio": (PICKLES_MP3, 23.38, 24.86), "pause": 0.08},

    # Scene 09: Golden energy explodes & Pickles flies straight at the dragon
    {"id": "b16", "text": "But I wasn't scared anymore.",
     "audio": (PICKLES_MP3, 25.04, 26.18), "pause": 0.08},
    {"id": "b17", "text": "Golden energy exploded around me.",
     "audio": (PICKLES_MP3, 26.36, 28.08), "pause": 0.06},
    {"id": "b18", "text": "I flew straight at it.",
     "audio": (PICKLES_MP3, 28.16, 29.15), "pause": 0.06},

    # Scene 10: BOOOOOM! The dragon turned to light
    {"id": "b19", "text": "BOOOOOM!",
     "audio": (PICKLES_MP3, 29.28, 30.04), "shout": True, "pause": 0.10},
    {"id": "b20", "text": "The dragon turned to light.",
     "audio": (PICKLES_MP3, 30.15, 31.34), "pause": 0.08},

    # Scene 11: Rain stops, world goes back to normal
    {"id": "b21", "text": "The rain stopped. The world went back to normal.",
     "audio": (PICKLES_MP3, 31.45, 33.52), "pause": 0.10},

    # Scene 12: Power stayed + Guess who became my assistant?
    {"id": "b22", "text": "But my power stayed.",
     "audio": (PICKLES_MP3, 33.70, 34.76), "pause": 0.08},
    {"id": "b23", "text": "And guess who became my assistant?",
     "audio": (PICKLES_MP3, 34.90, 36.24), "pause": 0.12},

    # Scene 13: Chad respectful & nervous assistant
    {"id": "b24", "text": "Boss... your assistant is ready.",
     "audio": (CHAD_MP3, 2.68, 4.82), "shout": True, "pause": 0.12},

    # Scene 14: Finale — Being Powerless was the most powerful thing ever
    {"id": "b25", "text": "Turns out, being Powerless...",
     "audio": (PICKLES_MP3, 36.44, 37.98), "pause": 0.08},
    {"id": "b26", "text": "was the most powerful thing ever.",
     "audio": (PICKLES_MP3, 38.08, 39.72), "pause": 0.10},
    {"id": "b27", "text": "Follow for more!",
     "audio": (PICKLES_MP3, 39.86, 40.58), "pause": 0.60},
]

MUSIC = None

SFX = [
    # Scene 01: Dragon rumble & lightning
    ("b1", "dragon_breath", {"dur": 2.4, "vol": 1.4}),
    ("b2", "thunder", {"dur": 2.2, "vol": 1.25}),
    # Scene 02: Energy leaking & power absorption
    ("b3+0.2", "whoosh", {"dur": 0.9, "vol": 0.85}),
    ("b4+0.3", "sparkle", {"vol": 1.0}),
    ("b4+0.9", "lightning", {"vol": 0.95}),
    # Scene 03: Dragon draining powers back
    ("b5", "rain", {"dur": 2.5, "vol": 0.9}),
    ("b5+0.4", "pop_down", {"vol": 1.1}),
    ("b5+1.1", "thunder", {"dur": 2.0, "vol": 1.2}),
    # Scene 04: Running in rain & sneeze
    ("b6", "rain", {"dur": 3.0, "vol": 1.0}),
    ("b7+0.05", "wind", {"dur": 0.9, "vol": 1.2}),
    ("b7+0.12", "papers", {"vol": 1.0}),
    # Scene 05: Chest glowing & golden symbol heart-seed
    ("b8", "rain", {"dur": 4.2, "vol": 0.85}),
    ("b8+0.2", "riser", {"dur": 1.4, "vol": 1.1}),
    ("b9+0.15", "sparkle", {"vol": 1.3}),
    ("b10+0.1", "bell_low", {"vol": 1.2}),
    # Scene 06: Realization — already full
    ("b11", "rain", {"dur": 4.0, "vol": 0.8}),
    ("b13+0.1", "reveal", {"vol": 1.25}),
    # Scene 07: Chad shocked
    ("b14", "rain", {"dur": 2.2, "vol": 0.75}),
    ("b14+0.1", "impact", {"vol": 0.9}),
    # Scene 08: Dragon roars and attacks
    ("b15", "dragon_roar", {"dur": 2.0, "vol": 1.65}),
    ("b15+0.3", "lightning", {"vol": 1.35}),
    # Scene 09: Golden energy explodes & Pickles flies straight at it
    ("b16", "riser", {"dur": 1.5, "vol": 1.2}),
    ("b17", "reveal", {"vol": 1.45}),
    ("b17+0.2", "lightning", {"vol": 1.2}),
    ("b18", "whoosh", {"dur": 1.0, "vol": 1.4}),
    # Scene 10: BOOOOOM! Dragon turns to light
    ("b19", "impact", {"vol": 1.8}),
    ("b19+0.05", "thunder", {"dur": 2.2, "vol": 1.6}),
    ("b20+0.1", "sparkle", {"vol": 1.4}),
    ("b20+0.3", "reveal", {"vol": 1.35}),
    # Scene 11: Rain stops, world normal
    ("b21+0.2", "sparkle", {"vol": 1.1}),
    # Scene 12: My power stayed
    ("b22+0.1", "whoosh", {"dur": 0.7, "vol": 0.9}),
    ("b23+0.3", "pop", {"f": 680, "vol": 0.95}),
    # Scene 13: Chad assistant
    ("b24+0.1", "pop_down", {"vol": 0.85}),
    # Scene 14: Finale
    ("b26+0.1", "reveal", {"vol": 1.4}),
    ("b27", "sparkle", {"vol": 1.2}),
]

CAST = {
    # EXACT same cast definitions as Part 1
    "pickles": "pickles",
    "chad": "chad",
    "nami": {
        "skin": "fair",
        "hair": {"style": "ponytail", "color": "black"},
        "top": {"style": "hoodie", "color": "#f9a8d4", "secondary": "white", "sleeves": "long"},
        "bottom": {"style": "jeans", "color": "denim"},
        "shoes": {"style": "sneakers", "color": "white", "sole": "pink"},
        "blush": True,
        "scale": 0.98,
    },
    "sidekick1": {
        "skin": "light",
        "hair": {"style": "buzz", "color": "darkBrown"},
        "top": {"style": "jacket", "color": "black", "secondary": "red", "sleeves": "long"},
        "bottom": {"style": "jeans", "color": "darkDenim"},
        "shoes": {"style": "sneakers", "color": "red", "sole": "white"},
        "scale": 1.0,
    },
    "sidekick2": {
        "skin": "tan",
        "hair": {"style": "slickBack", "color": "black"},
        "top": {"style": "jacket", "color": "black", "secondary": "red", "sleeves": "long"},
        "bottom": {"style": "jeans", "color": "darkDenim"},
        "shoes": {"style": "sneakers", "color": "red", "sole": "white"},
        "scale": 1.0,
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
    "student_fly": {
        "skin": "porcelain",
        "hair": {"style": "bob", "color": "auburn"},
        "top": {"style": "jacket", "color": "sky", "secondary": "white", "sleeves": "long"},
        "bottom": {"style": "pants", "color": "navy"},
        "shoes": {"style": "sneakers", "color": "white", "sole": "cyan"},
        "scale": 0.98,
    },
}


def scenes(T):
    S2 = T.B["b2"] - 1
    S3 = T.B["b3"] - 1
    S5 = T.B["b5"] - 1
    S6 = T.B["b6"] - 1
    S8 = T.B["b8"] - 1
    S11 = T.B["b11"] - 1
    S14 = T.B["b14"] - 1
    S15 = T.B["b15"] - 1
    S16 = T.B["b16"] - 1
    S19 = T.B["b19"] - 1
    S21 = T.B["b21"] - 1
    S22 = T.B["b22"] - 1
    S24 = T.B["b24"] - 1
    S25 = T.B["b25"] - 1
    END = T.END

    return [
        # SCENE 01 (b1): "This wasn't just any dragon." — Colossal mountain dragon in stormy night
        {
            "id": "scene_01",
            "location": "mountain_dragon",
            "isNight": True,
            "skyColor": "#090d16",
            "startFrame": 0,
            "endFrame": S2,
            "cameraShots": [
                shot(0, S2, [-2.5, 11.8, 23.0], [1.5, 13.5, 18.5], [0, 15.0, -16.0], [0, 16.5, -16.0], 52, shake=0.08),
            ],
            "characters": {},
        },

        # SCENE 02 (b2): "It was the source of every superpower." — Deep underground glowing dragon face
        {
            "id": "scene_02",
            "location": "dragon_cave",
            "isNight": True,
            "flashRed": True,
            "skyColor": "#010103",
            "startFrame": S2,
            "endFrame": S3,
            "cameraShots": [
                shot(S2, S3, [0.0, 5.2, 14.5], [0.0, 4.9, 10.8], [0, 4.8, 1.2], [0, 4.8, 1.2], 46, shake=0.06),
            ],
            "characters": {},
        },

        # SCENE 03 (b3..b4): "Its energy had been leaking into our town. When people got sick, their bodies absorbed it."
        {
            "id": "scene_03",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "startFrame": S3,
            "endFrame": S5,
            "cameraShots": split_shots(S3, S5, [
                lambda a, b: shot(a, b, [-3.0, 7.2, 20.0], [2.0, 6.2, 16.8], [0, 4.8, -1.0], [0, 4.8, -1.0], 58),
                lambda a, b: shot(a, b, [0.0, 5.4, 13.5], [0.0, 4.9, 11.0], [0, 4.4, -0.5], [0, 4.4, -0.5], 50),
            ]),
            "characters": {
                "student_fire": [
                    kf(S3, [-4.8, 0, 0.0], 0.25, "sneeze", "shocked", prop="tissue_wipe", glow="#ff5500", glow_i=0.4),
                    kf(T.B["b4"], [-4.8, 0, 0.0], 0.25, "point", "smile", prop="flame_hands", glow="#ff5500", glow_i=1.0),
                    kf(S5, [-4.8, 0, 0.0], 0.25, "point", "smile", prop="flame_hands", glow="#ff5500", glow_i=1.0),
                ],
                "student_fly": [
                    kf(S3, [0.0, 0.2, -1.5], 0.0, "wipe_nose", "shocked", prop="tissue_wipe", glow="#22d3ee", glow_i=0.4),
                    kf(T.B["b4"], [0.0, 1.8, -1.5], 0.0, "float", "cool", prop="none", glow="#22d3ee", glow_i=1.0),
                    kf(S5, [0.0, 2.3, -1.5], 0.0, "float", "cool", prop="none", glow="#22d3ee", glow_i=1.0),
                ],
                "student_lightning": [
                    kf(S3, [4.8, 0, 0.0], -0.25, "sneeze", "shocked", prop="tissue_wipe", glow="#fef08a", glow_i=0.4),
                    kf(T.B["b4"], [4.8, 0, 0.0], -0.25, "point", "smile", prop="lightning_hands", glow="#fef08a", glow_i=1.0),
                    kf(S5, [4.8, 0, 0.0], -0.25, "point", "smile", prop="lightning_hands", glow="#fef08a", glow_i=1.0),
                ],
            },
        },

        # SCENE 04 (b5): "But now, the dragon was taking it all back." — Stormy night, powers draining to 0
        {
            "id": "scene_04",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "isNight": True,
            "rain": True,
            "skyColor": "#05070e",
            "startFrame": S5,
            "endFrame": S6,
            "cameraShots": [
                shot(S5, S6, [-1.5, 5.6, 15.5], [1.5, 5.0, 12.8], [0, 4.2, -0.5], [0, 4.2, -0.5], 54, shake=0.07),
            ],
            "characters": {
                "student_fire": [
                    kf(S5, [-4.8, 0, -0.5], 0.22, "stare_palms", "shocked", prop="flame_hands", glow="#ff5500", glow_i=0.9),
                    kf(S6, [-4.8, 0, -0.5], 0.22, "panting", "panic", prop="none", glow="#ff5500", glow_i=0.0),
                ],
                "chad": [
                    kf(S5, [0.0, 0, -1.0], 0.0, "stare_palms", "panic", prop="none", glow="#f43f5e", glow_i=0.9),
                    kf(S6, [0.0, 0, -1.0], 0.0, "panting", "panic", prop="none", glow="#f43f5e", glow_i=0.0),
                ],
                "student_lightning": [
                    kf(S5, [4.8, 0, -0.5], -0.22, "stare_palms", "shocked", prop="lightning_hands", glow="#fef08a", glow_i=0.9),
                    kf(S6, [4.8, 0, -0.5], -0.22, "panting", "panic", prop="none", glow="#fef08a", glow_i=0.0),
                ],
            },
        },

        # SCENE 05 (b6..b7): "Then, running through the rain... I caught a cold. I sneezed."
        {
            "id": "scene_05",
            "location": "street",
            "isNight": True,
            "rain": True,
            "skyColor": "#05070f",
            "startFrame": S6,
            "endFrame": S8,
            "cameraShots": split_shots(S6, S8, [
                lambda a, b: shot(a, b, [-2.2, 5.4, 13.0], [0.0, 4.9, 9.8], [-1.0, 4.1, 0.5], [0, 4.2, 0.5], 50),
                lambda a, b: shot(a, b, [0.0, 4.8, 8.2], [0.0, 4.5, 6.2], [0, 4.2, 0.5], [0, 4.3, 0.5], 44, shake=0.08),
            ]),
            "characters": {
                "pickles": [
                    kf(S6, [-3.2, 0, 0.5], HALF * 0.6, "sprint", "shocked", prop="none"),
                    kf(T.B["b7"] - 3, [0.0, 0, 0.5], 0.0, "panting", "shocked", prop="tissue_wipe"),
                    kf(T.B["b7"], [0.0, 0, 0.5], 0.0, "sneeze", "shocked", prop="wind_papers"),
                    kf(S8, [0.0, 0, 0.5], 0.0, "sneeze", "shocked", prop="wind_papers"),
                ],
            },
        },

        # SCENE 06 (b8..b10): "And my chest started glowing. A golden symbol appeared. The dragon's heart-seed."
        {
            "id": "scene_06",
            "location": "street",
            "isNight": True,
            "rain": True,
            "skyColor": "#05070f",
            "startFrame": S8,
            "endFrame": S11,
            "cameraShots": split_shots(S8, S11, [
                lambda a, b: shot(a, b, [0.0, 4.9, 9.2], [0.0, 4.6, 7.2], [0, 4.0, 0.5], [0, 3.8, 0.5], 46),
                lambda a, b: shot(a, b, [0.8, 4.2, 6.4], [-0.4, 3.9, 5.2], [0, 3.5, 0.5], [0, 3.4, 0.5], 40),
            ]),
            "characters": {
                "pickles": [
                    kf(S8, [0.0, 0, 0.5], 0.0, "stare_palms", "shocked", prop="chest_faint_glow", glow="#facc15", glow_i=0.35),
                    kf(T.B["b9"], [0.0, 0, 0.5], 0.0, "idle", "shocked", prop="chest_divine_glow", glow="#facc15", glow_i=0.75),
                    kf(T.B["b10"], [0.0, 0.3, 0.5], 0.0, "idle", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(S11, [0.0, 0.5, 0.5], 0.0, "idle", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                ],
            },
        },

        # SCENE 07 (b11..b13): "It had been inside me all along. That's why I never got powers. I was already full."
        {
            "id": "scene_07",
            "location": "street",
            "isNight": True,
            "rain": True,
            "skyColor": "#05070f",
            "startFrame": S11,
            "endFrame": S14,
            "cameraShots": split_shots(S11, S14, [
                lambda a, b: shot(a, b, [-1.8, 5.2, 10.5], [1.2, 4.8, 8.5], [0, 4.4, 0.5], [0, 4.6, 0.5], 48),
                lambda a, b: shot(a, b, [0.0, 5.0, 8.2], [0.0, 5.4, 6.6], [0, 4.8, 0.5], [0, 5.2, 0.5], 44),
            ]),
            "characters": {
                "pickles": [
                    kf(S11, [0.0, 0.5, 0.5], 0.0, "stare_palms", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(T.B["b12"], [0.0, 0.9, 0.5], 0.0, "talk", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(T.B["b13"], [0.0, 1.5, 0.5], 0.0, "float", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(S14, [0.0, 1.8, 0.5], 0.0, "float", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                ],
            },
        },

        # SCENE 08 (b14): CHAD: "Pickles...? Is that... you?!" — Chad, Sidekicks & Nami watching glowing floating Pickles
        {
            "id": "scene_08",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "isNight": True,
            "rain": True,
            "skyColor": "#05070e",
            "startFrame": S14,
            "endFrame": S15,
            "cameraShots": [
                shot(S14, S15, [-0.8, 5.6, 16.8], [0.6, 5.2, 14.5], [0, 4.5, -0.5], [0, 4.8, -0.5], 56),
            ],
            "characters": {
                "chad": hold(S14, S15, [-2.4, 0.0, 0.5], 0.35, "panting", "panic"),
                "sidekick1": hold(S14, S15, [-5.2, 0.0, -3.5], 0.40, "stare_palms", "shocked"),
                "pickles": hold(S14, S15, [2.2, 2.0, -0.2], -0.30, "float", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                "nami": hold(S14, S15, [5.2, 0.0, -3.8], -0.35, "idle", "shocked"),
            },
        },

        # SCENE 09 (b15): "The dragon roared and attacked." — Mountain dragon crimson attack
        {
            "id": "scene_09",
            "location": "mountain_dragon",
            "isNight": True,
            "flashRed": True,
            "skyColor": "#140408",
            "startFrame": S15,
            "endFrame": S16,
            "cameraShots": [
                shot(S15, S16, [-2.0, 12.5, 23.0], [2.0, 14.5, 18.5], [0, 16.0, -16.0], [0, 17.5, -16.0], 54, shake=0.09),
            ],
            "characters": {},
        },

        # SCENE 10 (b16..b18): "But I wasn't scared anymore. Golden energy exploded around me. I flew straight at it."
        # Wide cinematic final battle showing BOTH Pickles and the colossal winged dragon in the sky!
        {
            "id": "scene_10",
            "location": "mountain_dragon",
            "isNight": True,
            "rain": True,
            "skyColor": "#151e32",
            "startFrame": S16,
            "endFrame": S19,
            "cameraShots": [
                # Shot 1 (b16..b17): Wide low-angle shot showing Pickles in foreground erupting with golden energy + full colossal dragon towering ahead
                shot(S16, T.B["b18"] - 1, [-4.5, 9.5, 22.5], [-6.5, 11.2, 24.0], [0, 15.5, -10.0], [0, 17.5, -12.0], 60),
                # Shot 2 (b18): DISTANT WIDE CINEMATIC SIDE/TRACKING SHOT clearly showing Pickles flying straight at the massive dragon
                shot(T.B["b18"] - 1, S19, [10.5, 13.5, 22.0], [7.0, 16.5, 16.5], [0, 16.5, -9.0], [0, 20.0, -14.5], 62),
            ],
            "characters": {
                "pickles": [
                    kf(S16, [0.0, 4.5, 8.0], 3.1416, "float", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=0.9),
                    kf(T.B["b17"], [0.0, 6.8, 7.0], 3.1416, "point", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(T.B["b18"] - 1, [0.0, 8.0, 6.0], 3.1416, "fly", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(S19, [0.0, 20.5, -12.0], 3.1416, "fly", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                ],
            },
        },

        # SCENE 11 (b19..b20): "BOOOOOM! The dragon turned to light."
        {
            "id": "scene_11",
            "location": "mountain_dragon",
            "isNight": False,
            "skyColor": "#0f172a",
            "startFrame": S19,
            "endFrame": S21,
            "cameraShots": [
                shot(S19, S21, [9.5, 14.0, 10.5], [-3.5, 15.5, 15.5], [0, 16.0, -14.5], [0, 16.5, -15.5], 58, shake=0.09),
            ],
            "characters": {
                "pickles": [
                    kf(S19, [0.0, 15.5, -12.0], 3.1416, "fly", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(T.B["b20"], [0.0, 14.5, -8.5], 0.0, "float", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(S21, [0.0, 14.0, -7.5], 0.0, "float", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                ],
            },
        },

        # SCENE 12 (b21): "The rain stopped. The world went back to normal."
        {
            "id": "scene_12",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "isNight": False,
            "rain": False,
            "startFrame": S21,
            "endFrame": S22,
            "cameraShots": [
                shot(S21, S22, [-3.0, 7.2, 19.5], [2.0, 5.8, 15.2], [0, 4.8, -1.0], [0, 4.5, -0.5], 56),
            ],
            "characters": {
                "nami": hold(S21, S22, [-4.6, 0.0, 0.0], 0.25, "wave", "smile"),
                "student_fire": hold(S21, S22, [0.0, 0.0, -1.5], 0.0, "idle", "smile"),
                "student_lightning": hold(S21, S22, [4.6, 0.0, 0.0], -0.25, "wave", "smile"),
            },
        },

        # SCENE 13 (b22..b23): "But my power stayed. And guess who became my assistant?"
        {
            "id": "scene_13",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "startFrame": S22,
            "endFrame": S24,
            "cameraShots": [
                shot(S22, S24, [-1.2, 5.2, 11.8], [1.2, 4.9, 9.4], [0, 4.6, 0.2], [0, 4.6, 0.2], 50),
            ],
            "characters": {
                "pickles": [
                    kf(S22, [-1.8, 1.2, 0.5], 0.15, "float", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(T.B["b23"], [-1.8, 1.4, 0.5], 0.20, "point", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(S24, [-1.8, 1.4, 0.5], 0.20, "point", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                ],
                "nami": hold(S22, S24, [3.0, 0.0, -0.5], -0.25, "idle", "smile"),
            },
        },

        # SCENE 14 (b24): CHAD: "Boss... your assistant is ready."
        {
            "id": "scene_14",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "startFrame": S24,
            "endFrame": S25,
            "cameraShots": [
                shot(S24, S25, [-0.6, 5.2, 13.5], [0.6, 4.8, 11.2], [0, 4.2, 0.0], [0, 4.2, 0.0], 52),
            ],
            "characters": {
                "chad": [
                    kf(S24, [-2.2, 0.0, 0.4], 0.30, "walk", "shocked", prop="backpack"),
                    kf(S24 + 10, [-2.2, 0.0, 0.8], 0.35, "talk", "smile", prop="backpack", rx=0.16),
                    kf(S25, [-2.2, 0.0, 0.8], 0.35, "talk", "smile", prop="backpack", rx=0.16),
                ],
                "pickles": hold(S24, S25, [2.4, 1.4, 0.4], -0.30, "float", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                "sidekick1": hold(S24, S25, [-5.2, 0.0, -3.5], 0.30, "stare_palms", "shocked"),
                "sidekick2": hold(S24, S25, [0.0, 0.0, -4.5], 0.0, "stare_palms", "shocked"),
            },
        },

        # SCENE 15 (b25..END): "Turns out, being Powerless... was the most powerful thing ever. Follow for more!"
        {
            "id": "scene_15",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "startFrame": S25,
            "endFrame": END,
            "cameraShots": split_shots(S25, END, [
                lambda a, b: shot(a, b, [-1.5, 5.6, 15.5], [1.0, 5.2, 12.5], [0, 4.8, 0.0], [0, 5.0, 0.0], 54),
                lambda a, b: shot(a, b, [0.0, 5.4, 9.8], [0.0, 5.8, 7.2], [0, 5.2, 0.5], [0, 5.6, 0.5], 44),
            ]),
            "characters": {
                "pickles": [
                    kf(S25, [0.0, 1.2, 0.5], 0.0, "float", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(T.B["b26"], [0.0, 2.0, 0.5], 0.0, "float", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(T.B["b27"], [0.0, 2.4, 0.5], 0.0, "wave", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                    kf(END, [0.0, 2.6, 0.5], 0.0, "wave", "smile", prop="chest_divine_glow", glow="#facc15", glow_i=1.0),
                ],
                "nami": hold(S25, END, [4.6, 0.0, -1.2], -0.30, "wave", "smile"),
                "chad": hold(S25, END, [-4.6, 0.0, -1.2], 0.30, "idle", "shocked", prop="backpack"),
            },
        },
    ]
