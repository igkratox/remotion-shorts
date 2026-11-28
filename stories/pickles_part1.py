"""Pickles Part 1: Everyone Gets a Power Except Me.

Full recreation following every requirement:
- Exact script order & wording from part1_script.txt
- Original Pickles & Chad voiceover MP3s + quiet TTS sidekick laughs ("Ha ha ha!", "Ha! Zero!")
- Subtitles enabled (same style as previous render), zero overhead meters/counters/HUD
- Full-body Power Glow + glowing border outline in power color, fading out gradually when powers vanish
- Pickles and Nami have NO glow
- Two Sidekicks in matching jackets beside Chad + Nami (black ponytail, light-pink cardigan, sad face looking down) beside Pickles
- Dragon Cave pitch-black with slowly opening blood-red slit eyes -> red flash -> Mountain Dragon silhouette with lightning & roar
- Final slow push-in on Pickles in pouring rain with golden chest glow holding on last frame
"""
from shorts.scene import HALF, OFF, close_up, cover, face, hold, kf, medium, shot, split_shots, wide

TITLE = "PICKLES PART 1: EVERYONE GETS A POWER EXCEPT ME"
OUTPUT_PATH = "out/pickles_part1.mp4"
HIDE_CAPTIONS = False
END_CARD_TEXT = None

PICKLES_MP3 = "/storage/emulated/0/voicefile/Pickle Sick Superpower/Part1/Pickles full.mp3"
CHAD_MP3 = "/storage/emulated/0/voicefile/Pickle Sick Superpower/Part1/Chad Full.mp3"

BEATS = [
    # Scene 01: Bedroom sneeze
    {"id": "b1", "text": "In this world, getting sick is the best thing that can happen to you.",
     "audio": (PICKLES_MP3, 0.00, 3.16), "pause": 0.08},
    # Scene 02: Everyone gets superpowers when they get sick
    {"id": "b2", "text": "Everyone gets superpowers when they get sick.",
     "audio": (PICKLES_MP3, 3.32, 5.30), "pause": 0.08},
    # Scene 03: But not me. My name is Pickles.
    {"id": "b3", "text": "But not me.",
     "audio": (PICKLES_MP3, 5.52, 6.46), "pause": 0.06},
    {"id": "b4", "text": "My name is Pickles.",
     "audio": (PICKLES_MP3, 6.62, 7.66), "pause": 0.06},
    # Scene 04: Sick bed montage -> Nothing
    {"id": "b5", "text": "I've been sick hundreds of times. Even nearly died.",
     "audio": (PICKLES_MP3, 7.78, 10.60), "pause": 0.08},
    {"id": "b6", "text": "Nothing.",
     "audio": (PICKLES_MP3, 10.84, 11.52), "pause": 0.25},
    # Scene 05: Three shots: Fire, Lightning, Flying
    {"id": "b7a", "text": "Some people control fire.",
     "audio": (PICKLES_MP3, 11.74, 13.06), "pause": 0.06},
    {"id": "b7b", "text": "Others shoot lightning.",
     "audio": (PICKLES_MP3, 13.06, 14.24), "pause": 0.06},
    {"id": "b7c", "text": "Some fly.",
     "audio": (PICKLES_MP3, 14.24, 15.10), "pause": 0.08},
    # Scene 06: Runny nose
    {"id": "b8", "text": "Me? I get a runny nose.",
     "audio": (PICKLES_MP3, 15.18, 16.88), "pause": 0.08},
    # Scene 07: Chad entrance
    {"id": "b9", "text": "Then there's Chad. The biggest jerk in school.",
     "audio": (PICKLES_MP3, 17.10, 19.48), "pause": 0.10},
    # Scene 08: Chad mockery with 2 Sidekicks + sad Nami beside Pickles
    {"id": "b10", "text": "Hey, Powerless! Still useless? Nice runny nose, Zero!",
     "audio": (CHAD_MP3, 0.02, 5.48), "shout": True, "pause": 0.12},
    # Scene 09: Everyone laughs, dropped books
    {"id": "b11", "text": "Everyone laughs. Even when I just try to walk past.",
     "audio": (PICKLES_MP3, 19.76, 22.52), "pause": 0.12},
    # Scene 10: Powers vanish (gradual glow fade-out)
    {"id": "b12", "text": "But one day... everyone recovered.",
     "audio": (PICKLES_MP3, 22.76, 24.70), "pause": 0.08},
    {"id": "b13", "text": "Every superpower... vanished.",
     "audio": (PICKLES_MP3, 24.92, 26.82), "pause": 0.10},
    # Scene 11: Chad panic & fall flat on face
    {"id": "b14", "text": "Wait... where did my powers go?! What's happening?!",
     "audio": (CHAD_MP3, 6.00, 9.50), "shout": True, "pause": 0.12},
    # Scene 12: Dark sky, heavy rain, ground shaking
    {"id": "b15", "text": "The sky turned dark. Heavy rain fell. The ground shook.",
     "audio": (PICKLES_MP3, 27.10, 30.54), "pause": 0.08},
    # Scene 13: Pitch black dragon eyes slowly opening
    {"id": "b16", "text": "Deep underground, something opened its eyes.",
     "audio": (PICKLES_MP3, 30.74, 33.08), "pause": 1.00},
    # Scene 14: Ancient dragon awakened (red flash -> mountain silhouette with lightning & roar)
    {"id": "b17", "text": "An ancient dragon had awakened.",
     "audio": (PICKLES_MP3, 33.24, 35.00), "pause": 1.00},
    # Scene 15: Pickles in pouring rain, golden chest glow rising
    {"id": "b18", "text": "And then... something inside me started glowing.",
     "audio": (PICKLES_MP3, 35.20, 37.82), "pause": 1.20},
]

MUSIC = None

SFX = [
    # Scene 01: Sneeze wind burst scattering papers
    ("b1+1.5", "wind", {"dur": 1.2, "vol": 1.1}),
    ("b1+1.6", "papers"),
    # Scene 02: Superpower activation whoosh
    ("b2+0.3", "whoosh", {"dur": 0.7, "vol": 0.8}),
    # Scene 04: Sick bed thud on Nothing
    ("b6", "thud", {"vol": 0.8}),
    # Scene 05: Fire, lightning, flight
    ("b7a+0.1", "whoosh", {"dur": 0.6, "vol": 0.95}),
    ("b7b+0.1", "lightning", {"vol": 1.2}),
    ("b7c+0.1", "whoosh", {"dur": 0.8, "vol": 1.05}),
    # Scene 06: Sniffle
    ("b8+0.35", "sniffle", {"vol": 0.95}),
    # Scene 08: Sidekicks quiet TTS mocking laughs alongside Chad
    ("b10+1.6", "sidekick_laugh", {"vol": 0.65}),
    ("b10+3.8", "sidekick_laugh", {"vol": 0.70}),
    # Scene 09: Sidekicks laughing + books knocked down
    ("b11+0.1", "sidekick_laugh", {"vol": 0.75}),
    ("b11+1.3", "thud", {"vol": 1.15}),
    ("b11+1.35", "papers"),
    # Scene 11: Chad falling flat on his face
    ("b14+1.8", "thud", {"vol": 1.35}),
    # Scene 12: Heavy rain and ground shaking thunder
    ("b15", "rain", {"dur": 3.6, "vol": 1.0}),
    ("b15+0.9", "thunder", {"dur": 2.5, "vol": 1.4}),
    # Scene 13: Dragon deep rumbling breath in pitch dark
    ("b16", "dragon_breath", {"dur": 2.8, "vol": 1.5}),
    # Scene 14: Cave flash lightning and colossal dragon roar
    ("b17", "lightning", {"vol": 1.35}),
    ("b17+0.7", "dragon_roar", {"dur": 2.6, "vol": 1.6}),
    # Scene 15: Pouring rain + subtle golden glow hum
    ("b18", "rain", {"dur": 3.8, "vol": 0.9}),
    ("b18+0.5", "whoosh", {"dur": 1.4, "vol": 0.7}),
]

CAST = {
    # PICKLES & CHAD kept identical to previous render
    "pickles": "pickles",
    "chad": "chad",
    # NAMI: black ponytail, light-pink cardigan, stands beside Pickles looking sad/worried
    "nami": {
        "skin": "fair",
        "hair": {"style": "ponytail", "color": "black"},
        "top": {"style": "hoodie", "color": "#f9a8d4", "secondary": "white", "sleeves": "long"},
        "bottom": {"style": "jeans", "color": "denim"},
        "shoes": {"style": "sneakers", "color": "white", "sole": "pink"},
        "blush": True,
        "scale": 0.98,
    },
    # TWO SIDEKICKS beside Chad in matching black-and-red letterman jackets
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
    # Powered Classmates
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
    S7a = T.B["b7a"] - 1
    S7b = S7a + 19
    S7c = S7a + 38
    S8 = T.B["b8"] - 1
    S9 = T.B["b9"] - 1
    S10 = T.B["b10"] - 1
    S11 = T.B["b11"] - 1
    S12 = T.B["b12"] - 1
    S14 = T.B["b14"] - 1
    S15 = T.B["b15"] - 1
    S16 = T.B["b16"] - 1
    S17 = T.B["b17"] - 1
    S18 = T.B["b18"] - 1
    END = T.END

    return [
        # SCENE 01 (b1): Bedroom sneeze — Pickles sneezes and wind scatters papers
        {
            "id": "scene_01",
            "location": "bedroom",
            "variant": "blue",
            "startFrame": 0,
            "endFrame": S2,
            "cameraShots": split_shots(0, S2, [
                lambda a, b: shot(a, b, [-1.5, 5.4, 12.2], [0.0, 5.0, 10.0], [0, 4.2, 1.0], [0, 4.3, 1.0], 50),
                lambda a, b: shot(a, b, [0.0, 4.8, 8.2], [0.0, 4.6, 6.4], [0, 4.3, 1.0], [0, 4.4, 1.0], 44, shake=0.06),
            ]),
            "characters": {
                "pickles": [
                    kf(0, [0.0, 0, 1.0], 0.0, "panting", "shocked", prop="tissue_wipe"),
                    kf(T.f("b1+1.5"), [0.0, 0, 1.0], 0.0, "sneeze", "shocked", prop="wind_papers"),
                    kf(S2, [0.0, 0, 1.0], 0.0, "sneeze", "shocked", prop="wind_papers"),
                ],
            },
        },

        # SCENE 02 (b2): Red-brick SUPERPOWER HIGH — sick students sneeze/wipe nose & unleash powers with full-body glow
        {
            "id": "scene_02",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "startFrame": S2,
            "endFrame": S3,
            "cameraShots": [
                shot(S2, S3, [-2.5, 6.4, 19.0], [2.5, 6.0, 17.0], [0, 4.8, -1.0], [0, 4.8, -1.0], 58),
            ],
            "characters": {
                "student_fire": [
                    kf(S2, [-4.8, 0, 0.0], 0.25, "sneeze", "shocked", prop="tissue_wipe", glow="#ff5500", glow_i=0.6),
                    kf(S2 + 8, [-4.8, 0, 0.0], 0.25, "point", "smile", prop="flame_hands", glow="#ff5500", glow_i=1.0),
                    kf(S3, [-4.8, 0, 0.0], 0.25, "point", "smile", prop="flame_hands", glow="#ff5500", glow_i=1.0),
                ],
                "student_fly": [
                    kf(S2, [0.0, 0.4, -1.5], 0.0, "wipe_nose", "shocked", prop="tissue_wipe", glow="#22d3ee", glow_i=0.6),
                    kf(S2 + 8, [0.0, 1.8, -1.5], 0.0, "float", "cool", prop="none", glow="#22d3ee", glow_i=1.0),
                    kf(S3, [0.0, 2.2, -1.5], 0.0, "float", "cool", prop="none", glow="#22d3ee", glow_i=1.0),
                ],
                "student_lightning": [
                    kf(S2, [4.8, 0, 0.0], -0.25, "sneeze", "shocked", prop="tissue_wipe", glow="#fef08a", glow_i=0.6),
                    kf(S2 + 8, [4.8, 0, 0.0], -0.25, "point", "smile", prop="lightning_hands", glow="#fef08a", glow_i=1.0),
                    kf(S3, [4.8, 0, 0.0], -0.25, "point", "smile", prop="lightning_hands", glow="#fef08a", glow_i=1.0),
                ],
            },
        },

        # SCENE 03 (b3..b4): "But not me. My name is Pickles." (Pickles has NO glow)
        {
            "id": "scene_03",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "startFrame": S3,
            "endFrame": S5,
            "cameraShots": split_shots(S3, S5, [
                lambda a, b: shot(a, b, [0, 4.7, 7.4], [0, 4.6, 6.2], [0, 4.2, 1.2], [0, 4.2, 1.2], 44),
                lambda a, b: shot(a, b, [0, 5.2, 9.5], [0, 6.0, 14.5], [0, 4.3, 1.2], [0, 4.6, -1.0], 54),
            ]),
            "characters": {
                "pickles": [
                    kf(S3, [0.0, 0, 1.2], 0.0, "stare_palms", "deadpan", prop="none"),
                    kf(T.B["b4"], [0.0, 0, 1.2], 0.0, "idle", "deadpan", prop="none"),
                    kf(S5, [0.0, 0, 1.2], 0.0, "idle", "deadpan", prop="none"),
                ],
                "student_fire": hold(S3, S5, [-5.4, 0, -2.8], 0.3, "idle", "smile", prop="flame_hands", glow="#ff5500", glow_i=1.0),
                "student_lightning": hold(S3, S5, [5.4, 0, -2.8], -0.3, "idle", "smile", prop="lightning_hands", glow="#fef08a", glow_i=1.0),
            },
        },

        # SCENE 04 (b5..b6): "I've been sick hundreds of times. Even nearly died. Nothing."
        {
            "id": "scene_04",
            "location": "bedroom",
            "variant": "blue",
            "startFrame": S5,
            "endFrame": S7a,
            "cameraShots": split_shots(S5, S7a, [
                lambda a, b: shot(a, b, [-1.2, 4.9, 10.2], [0.8, 4.7, 8.4], [0, 4.2, 0.8], [0, 4.2, 0.8], 48),
                lambda a, b: shot(a, b, [0, 4.7, 7.4], [0, 4.5, 6.0], [0, 4.1, 0.8], [0, 4.1, 0.8], 42),
            ]),
            "characters": {
                "pickles": [
                    kf(S5, [0.0, 0, 0.8], 0.0, "panting", "deadpan", prop="thermometer_towel"),
                    kf(S5 + 18, [0.0, 0, 0.8], 0.0, "sneeze", "shocked", prop="thermometer_towel"),
                    kf(T.B["b6"] - 2, [0.0, 0, 0.8], 0.0, "stare_palms", "deadpan", prop="none"),
                    kf(S7a, [0.0, 0, 0.8], 0.0, "stare_palms", "deadpan", prop="none"),
                ],
            },
        },

        # SCENE 05 (b7a..b7c): Three shots: Fire, Lightning, Flying (each with full-body power glow + border outline)
        {
            "id": "scene_05",
            "location": "hallway",
            "startFrame": S7a,
            "endFrame": S8,
            "cameraShots": [
                shot(S7a, S7b, [-1.2, 4.8, 10.2], [1.2, 4.6, 8.4], [0, 3.8, 0.0], [0, 3.8, 0.0], 48),
                shot(S7b, S7c, [1.8, 4.9, 10.5], [-0.8, 4.6, 8.5], [0.4, 4.0, 0.0], [0.4, 4.0, 0.0], 50),
                shot(S7c, S8, [-1.5, 5.2, 12.8], [1.5, 6.8, 11.2], [0, 4.2, -1.0], [0, 6.2, -1.5], 54),
            ],
            "characters": {
                "student_fire": [
                    kf(S7a, [0.0, 0, 0.0], 0.0, "point", "smile", prop="fire_ring", glow="#ff5500", glow_i=1.0),
                    kf(S7b - 1, [0.0, 0, 0.0], 0.0, "point", "smile", prop="fire_ring", glow="#ff5500", glow_i=1.0),
                    kf(S7b, OFF, 0.0, "idle", "smile"),
                    kf(S8, OFF, 0.0, "idle", "smile"),
                ],
                "student_lightning": [
                    kf(S7a, OFF, 0.0, "idle", "smile"),
                    kf(S7b - 1, OFF, 0.0, "idle", "smile"),
                    kf(S7b, [-0.4, 0, 0.0], -0.15, "point", "cool", prop="lightning_bolt", glow="#fef08a", glow_i=1.0),
                    kf(S7c - 1, [-0.4, 0, 0.0], -0.15, "point", "cool", prop="lightning_bolt", glow="#fef08a", glow_i=1.0),
                    kf(S7c, OFF, 0.0, "idle", "smile"),
                    kf(S8, OFF, 0.0, "idle", "smile"),
                ],
                "student_fly": [
                    kf(S7a, OFF, 0.0, "float", "cool"),
                    kf(S7c - 1, OFF, 0.0, "float", "cool"),
                    kf(S7c, [0.0, 1.8, -1.0], 0.0, "float", "cool", prop="none", glow="#22d3ee", glow_i=1.0),
                    kf(S8, [0.0, 4.2, -1.5], 0.0, "float", "cool", prop="none", glow="#22d3ee", glow_i=1.0),
                ],
            },
        },

        # SCENE 06 (b8): "Me? I get a runny nose." (Pickles wipes nose with tissue, no glow)
        {
            "id": "scene_06",
            "location": "hallway",
            "startFrame": S8,
            "endFrame": S9,
            "cameraShots": [
                shot(S8, S9, [0.0, 4.7, 7.0], [0.0, 4.6, 5.8], [0, 4.3, 1.0], [0, 4.3, 1.0], 42),
            ],
            "characters": {
                "pickles": hold(S8, S9, [0.0, 0, 1.0], 0.0, "wipe_nose", "deadpan", prop="tissue_wipe"),
            },
        },

        # SCENE 07 (b9): "Then there's Chad. The biggest jerk in school." (Chad + 2 Sidekicks in matching jackets)
        {
            "id": "scene_07",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "startFrame": S9,
            "endFrame": S10,
            "cameraShots": [
                shot(S9, S10, [-1.5, 5.6, 15.5], [1.0, 5.0, 12.5], [0, 4.4, -1.0], [0, 4.4, 0.0], 54),
            ],
            "characters": {
                "chad": [
                    kf(S9, [0.0, 0, -2.5], 0.0, "walk", "cool", glow="#f43f5e", glow_i=1.0),
                    kf(S10 - 5, [0.0, 0, 0.2], 0.0, "idle", "cool", glow="#f43f5e", glow_i=1.0),
                    kf(S10, [0.0, 0, 0.2], 0.0, "idle", "cool", glow="#f43f5e", glow_i=1.0),
                ],
                "sidekick1": hold(S9, S10, [-4.8, 0, -1.2], 0.25, "idle", "cool", glow="#fb923c", glow_i=0.9),
                "sidekick2": hold(S9, S10, [4.8, 0, -1.2], -0.25, "idle", "cool", glow="#38bdf8", glow_i=0.9),
            },
        },

        # SCENE 08 (b10): Bullying scene in hallway — Chad + 2 Sidekicks laughing & pointing; Nami sad beside Pickles
        {
            "id": "scene_08",
            "location": "hallway",
            "startFrame": S10,
            "endFrame": S11,
            "cameraShots": split_shots(S10, S11, [
                # Shot 1: Wide hallway establishing shot showing Chad + 2 Sidekicks on left, Pickles + Nami on right
                lambda a, b: shot(a, b, [0.0, 5.8, 18.5], [0.4, 5.4, 16.5], [0, 4.2, -1.0], [0, 4.2, -1.0], 58),
                # Shot 2: Medium shot on floating Chad + his 2 Sidekicks pointing & laughing
                lambda a, b: shot(a, b, [-2.2, 5.6, 12.8], [-2.8, 5.2, 11.0], [-2.8, 4.4, -2.0], [-2.8, 4.4, -2.0], 52),
                # Shot 3: Medium 2-shot on Pickles (deadpan) & Nami beside him (looking down with sad face)
                lambda a, b: shot(a, b, [3.4, 4.9, 11.8], [3.2, 4.7, 10.2], [3.4, 4.1, 0.0], [3.4, 4.1, 0.0], 52),
            ]),
            "characters": {
                "chad": hold(S10, S11, [-2.8, 1.8, -0.5], 0.35, "point_down", "laugh", glow="#f43f5e", glow_i=1.0),
                "sidekick1": hold(S10, S11, [-6.0, 0.0, -4.2], 0.40, "point", "laugh", glow="#fb923c", glow_i=0.9),
                "sidekick2": hold(S10, S11, [-1.2, 0.0, -5.4], 0.30, "point", "laugh", glow="#38bdf8", glow_i=0.9),
                "pickles": hold(S10, S11, [2.0, 0.0, 1.5], -0.25, "idle", "deadpan"),
                "nami": hold(S10, S11, [5.6, 0.0, -2.5], -0.35, "sad_down", "sad"),
            },
        },

        # SCENE 09 (b11): "Everyone laughs. Even when I just try to walk past." (Books knocked down, Nami sad)
        {
            "id": "scene_09",
            "location": "hallway",
            "startFrame": S11,
            "endFrame": S12,
            "cameraShots": split_shots(S11, S12, [
                lambda a, b: shot(a, b, [0.0, 5.8, 18.0], [0.0, 5.2, 15.8], [0, 3.8, -0.5], [0, 3.6, 0.0], 58),
                lambda a, b: shot(a, b, [2.2, 4.4, 10.8], [1.8, 3.8, 9.0], [2.4, 2.8, 0.8], [2.4, 2.4, 0.8], 52),
            ]),
            "characters": {
                "chad": hold(S11, S12, [-2.8, 1.6, -0.5], 0.35, "point_down", "laugh", glow="#f43f5e", glow_i=1.0),
                "sidekick1": hold(S11, S12, [-6.0, 0.0, -4.2], 0.40, "point", "laugh", glow="#fb923c", glow_i=0.9),
                "sidekick2": hold(S11, S12, [-1.2, 0.0, -5.4], 0.30, "point", "laugh", glow="#38bdf8", glow_i=0.9),
                "pickles": [
                    kf(S11, [2.0, 0.0, 0.5], 0.0, "walk", "deadpan", prop="none"),
                    kf(T.f("b11+1.2"), [2.0, 0.0, 1.8], 0.0, "idle", "deadpan", prop="books_dropped"),
                    kf(S12, [2.0, 0.0, 1.8], 0.0, "idle", "deadpan", prop="books_dropped"),
                ],
                "nami": hold(S11, S12, [5.6, 0.0, -2.5], -0.35, "sad_down", "sad"),
            },
        },

        # SCENE 10 (b12..b13): "But one day... everyone recovered. Every superpower... vanished."
        # Power glow fades out SLOWLY and GRADUALLY from 1.0 -> 0.45 -> 0.0!
        {
            "id": "scene_10",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "startFrame": S12,
            "endFrame": S14,
            "cameraShots": split_shots(S12, S14, [
                lambda a, b: shot(a, b, [-1.5, 5.8, 16.5], [1.5, 5.4, 14.5], [0, 4.2, -0.5], [0, 4.2, -0.5], 56),
                lambda a, b: shot(a, b, [0.0, 5.0, 12.8], [0.0, 4.6, 10.8], [0, 4.0, -0.5], [0, 4.0, -0.5], 52),
            ]),
            "characters": {
                "student_fire": [
                    kf(S12, [-4.8, 0, -0.5], 0.22, "idle", "smile", prop="flame_hands", glow="#ff5500", glow_i=1.0),
                    kf(T.B["b13"], [-4.8, 0, -0.5], 0.22, "stare_palms", "shocked", prop="none", glow="#ff5500", glow_i=0.45),
                    kf(S14, [-4.8, 0, -0.5], 0.22, "stare_palms", "shocked", prop="none", glow="#ff5500", glow_i=0.0),
                ],
                "chad": [
                    kf(S12, [0.0, 0, -1.2], 0.0, "idle", "cool", prop="none", glow="#f43f5e", glow_i=1.0),
                    kf(T.B["b13"], [0.0, 0, -1.2], 0.0, "stare_palms", "shocked", prop="none", glow="#f43f5e", glow_i=0.45),
                    kf(S14, [0.0, 0, -1.2], 0.0, "stare_palms", "shocked", prop="none", glow="#f43f5e", glow_i=0.0),
                ],
                "student_lightning": [
                    kf(S12, [4.8, 0, -0.5], -0.22, "idle", "smile", prop="lightning_hands", glow="#fef08a", glow_i=1.0),
                    kf(T.B["b13"], [4.8, 0, -0.5], -0.22, "stare_palms", "shocked", prop="none", glow="#fef08a", glow_i=0.45),
                    kf(S14, [4.8, 0, -0.5], -0.22, "stare_palms", "shocked", prop="none", glow="#fef08a", glow_i=0.0),
                ],
            },
        },

        # SCENE 11 (b14): Chad tries to float, glow finishes fading to 0, falls flat on his face
        {
            "id": "scene_11",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "startFrame": S14,
            "endFrame": S15,
            "cameraShots": split_shots(S14, S15, [
                lambda a, b: shot(a, b, [0.0, 5.6, 11.2], [0.0, 4.8, 9.2], [0, 4.6, 0.0], [0, 4.2, 0.0], 50),
                lambda a, b: shot(a, b, [2.2, 3.8, 8.8], [1.4, 3.2, 7.2], [0, 1.4, 0.0], [0, 1.0, 0.0], 48, shake=0.08),
            ]),
            "characters": {
                "chad": [
                    kf(S14, [0.0, 1.8, 0.0], 0.0, "panting", "panic", glow="#f43f5e", glow_i=0.25),
                    kf(T.f("b14+1.7"), [0.0, 0.0, 0.0], 0.55, "faceplant", "shocked", glow="#f43f5e", glow_i=0.0),
                    kf(S15, [0.0, 0.0, 0.0], 0.55, "faceplant", "shocked", glow="#f43f5e", glow_i=0.0),
                ],
                "sidekick1": hold(S14, S15, [-5.0, 0, -2.0], 0.35, "stare_palms", "shocked"),
                "sidekick2": hold(S14, S15, [5.0, 0, -2.0], -0.35, "stare_palms", "shocked"),
            },
        },

        # SCENE 12 (b15): "The sky turned dark. Heavy rain fell. The ground shook."
        {
            "id": "scene_12",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "isNight": True,
            "rain": True,
            "skyColor": "#05070e",
            "startFrame": S15,
            "endFrame": S16,
            "cameraShots": split_shots(S15, S16, [
                lambda a, b: shot(a, b, [-2.5, 6.8, 16.0], [1.5, 6.0, 13.5], [0, 4.4, 0.0], [0, 4.5, 0.0], 54, shake=0.10),
                lambda a, b: shot(a, b, [1.2, 5.0, 10.2], [-0.5, 4.6, 8.2], [0, 4.3, 0.5], [0, 4.3, 0.5], 48, shake=0.12),
            ]),
            "characters": {
                "pickles": hold(S15, S16, [-2.4, 0, 0.5], 0.1, "panting", "shocked"),
                "nami": hold(S15, S16, [2.4, 0, 0.5], -0.1, "panting", "shocked"),
            },
        },

        # SCENE 13 (b16): "Deep underground, something opened its eyes." (Pitch black + slowly opening red slit eyes)
        {
            "id": "scene_13",
            "location": "dragon_cave",
            "isNight": True,
            "skyColor": "#010103",
            "startFrame": S16,
            "endFrame": S17,
            "cameraShots": split_shots(S16, S17, [
                lambda a, b: shot(a, b, [0.0, 5.4, 15.8], [0.0, 5.2, 12.8], [0, 4.8, 1.0], [0, 4.8, 1.0], 50),
                lambda a, b: shot(a, b, [0.0, 5.2, 12.8], [0.0, 5.0, 10.4], [0, 4.8, 1.2], [0, 4.8, 1.2], 46),
            ]),
            "characters": {},
        },

        # SCENE 14 (b17): "An ancient dragon had awakened." (Sudden red flash -> mountain dragon silhouette with lightning & roar)
        {
            "id": "scene_14",
            "location": "mountain_dragon",
            "isNight": True,
            "skyColor": "#090d16",
            "startFrame": S17,
            "endFrame": S18,
            "cameraShots": split_shots(S17, S18, [
                lambda a, b: shot(a, b, [-2.5, 11.5, 23.0], [0.0, 12.8, 20.5], [0, 14.5, -16.0], [0, 15.5, -16.0], 54, shake=0.09),
                lambda a, b: shot(a, b, [0.0, 12.8, 20.5], [2.5, 14.0, 18.0], [0, 15.5, -16.0], [0, 17.0, -16.0], 50, shake=0.10),
            ]),
            "characters": {},
        },

        # SCENE 15 (b18..END): Slow push-in on Pickles in pouring rain, golden glow rising from his chest, hold last frame
        {
            "id": "scene_15",
            "location": "street",
            "isNight": True,
            "rain": True,
            "skyColor": "#05070f",
            "startFrame": S18,
            "endFrame": END,
            "cameraShots": split_shots(S18, END, [
                lambda a, b: shot(a, b, [0.0, 5.0, 11.2], [0.0, 4.7, 8.4], [0, 4.1, 0.5], [0, 4.1, 0.5], 48),
                lambda a, b: shot(a, b, [0.0, 4.7, 8.4], [0.0, 4.4, 5.6], [0, 4.1, 0.5], [0, 4.0, 0.5], 42),
            ]),
            "characters": {
                "pickles": [
                    kf(S18, [0.0, 0, 0.5], 0.0, "idle", "shocked", prop="none", glow="#facc15", glow_i=0.0),
                    kf(T.f("b18+0.5"), [0.0, 0, 0.5], 0.0, "idle", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=0.45),
                    kf(END - 15, [0.0, 0, 0.5], 0.0, "idle", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=0.95),
                    kf(END, [0.0, 0, 0.5], 0.0, "idle", "cool", prop="chest_divine_glow", glow="#facc15", glow_i=0.95),
                ],
            },
        },
    ]
