"""PICKLES: THE SHADOW DOUBLE — Complete Single-Video Roblox Horror Story."""
from shorts.scene import HALF, OFF, close_up, cover, face, hold, kf, medium, shot, split_shots, wide

TITLE = "PICKLES: YOUR SHADOW TAKES YOUR PLACE"
OUTPUT_PATH = "out/pickles_shadow_horror.mp4"
HIDE_CAPTIONS = False
END_CARD_TEXT = None

AUDIO = "/storage/emulated/0/voicefile/pickles shadow double/110903.mp3"

BEATS = [
    # 1. HOOK & LORE
    {"id": "b1", "text": "In this town, everyone has a shadow.",
     "audio": (AUDIO, 0.00, 1.84), "pause": 0.08},
    {"id": "b2", "text": "But there's one thing nobody knows.",
     "audio": (AUDIO, 2.14, 3.74), "pause": 0.10},
    {"id": "b3", "text": "Once in your lifetime, your shadow can take your place.",
     "audio": (AUDIO, 4.02, 6.36), "pause": 0.08},
    {"id": "b4", "text": "It happens without warning.",
     "audio": (AUDIO, 6.60, 7.68), "pause": 0.08},
    {"id": "b5", "text": "One moment, you're walking home.",
     "audio": (AUDIO, 7.94, 9.20), "pause": 0.08},
    {"id": "b6", "text": "The next, your shadow starts moving differently.",
     "audio": (AUDIO, 9.44, 11.38), "pause": 0.08},
    {"id": "b7", "text": "You stop walking, but it keeps moving.",
     "audio": (AUDIO, 11.66, 13.38), "pause": 0.08},
    {"id": "b8", "text": "You raise your hand, but it doesn't.",
     "audio": (AUDIO, 13.64, 15.06), "pause": 0.10},
    {"id": "b9", "text": "And if you don't notice something is wrong, it's already too late.",
     "audio": (AUDIO, 15.36, 17.88), "pause": 0.10},
    {"id": "b10", "text": "Because that shadow isn't yours anymore.",
     "audio": (AUDIO, 18.14, 19.74), "pause": 0.08},
    {"id": "b11", "text": "It's your doppelganger.",
     "audio": (AUDIO, 19.98, 20.88), "pause": 0.10},
    {"id": "b12", "text": "It will slowly become an exact copy of you.",
     "audio": (AUDIO, 21.12, 23.18), "pause": 0.08},
    {"id": "b13", "text": "It will steal your face, your voice, and eventually, your entire life.",
     "audio": (AUDIO, 23.44, 26.94), "pause": 0.10},
    {"id": "b14", "text": "And once it takes your place, it kills everyone close to you.",
     "audio": (AUDIO, 27.20, 29.68), "pause": 0.08},
    {"id": "b15", "text": "Nobody knows why.",
     "audio": (AUDIO, 29.94, 30.76), "pause": 0.08},
    {"id": "b16", "text": "But that's exactly what happened to a boy named Pickles.",
     "audio": (AUDIO, 31.04, 33.24), "pause": 0.12},

    # 2. PICKLES' NIGHT ENCOUNTER
    {"id": "b17", "text": "One night, Pickles noticed his shadow wasn't following him.",
     "audio": (AUDIO, 33.50, 35.82), "pause": 0.08},
    {"id": "b18", "text": "He stopped walking.",
     "audio": (AUDIO, 36.04, 36.82), "pause": 0.06},
    {"id": "b19", "text": "But his shadow kept moving.",
     "audio": (AUDIO, 37.00, 38.12), "pause": 0.08},
    {"id": "b20", "text": "He raised his hand.",
     "audio": (AUDIO, 38.32, 39.14), "pause": 0.06},
    {"id": "b21", "text": "His shadow didn't.",
     "audio": (AUDIO, 39.32, 40.04), "pause": 0.08},
    {"id": "b22", "text": "Instead, it slowly turned its head and looked directly at him.",
     "audio": (AUDIO, 40.26, 43.06), "pause": 0.12},
    {"id": "b23", "text": "Pickles ran home and locked every door.",
     "audio": (AUDIO, 43.28, 44.96), "pause": 0.08},
    {"id": "b24", "text": "But when he looked through his bedroom window, he saw himself standing outside.",
     "audio": (AUDIO, 45.16, 47.96), "pause": 0.08},
    {"id": "b25", "text": "Smiling.",
     "audio": (AUDIO, 48.20, 48.76), "pause": 0.14},

    # 3. THE NEXT MORNING & KITCHEN
    {"id": "b26", "text": "The next morning, his mother called him downstairs.",
     "audio": (AUDIO, 49.06, 50.96), "pause": 0.08},
    {"id": "b27", "text": "Everything seemed normal.",
     "audio": (AUDIO, 51.14, 52.14), "pause": 0.08},
    {"id": "b28", "text": "Until she asked him something strange.",
     "audio": (AUDIO, 52.36, 53.88), "pause": 0.08},
    {"id": "b29", "text": "Pickles, why did you come into my room last night?",
     "audio": (AUDIO, 54.08, 55.96), "pause": 0.10},
    {"id": "b30", "text": "He froze.",
     "audio": (AUDIO, 56.22, 56.86), "pause": 0.06},
    {"id": "b31", "text": "Because he hadn't left his bedroom.",
     "audio": (AUDIO, 57.00, 58.20), "pause": 0.10},
    {"id": "b32", "text": "Then his phone started ringing.",
     "audio": (AUDIO, 58.42, 59.76), "pause": 0.08},
    {"id": "b33", "text": "It was his best friend, Jake.",
     "audio": (AUDIO, 59.96, 61.26), "pause": 0.08},
    {"id": "b34", "text": "Pickles, don't come outside.",
     "audio": (AUDIO, 61.44, 62.64), "pause": 0.08},
    {"id": "b35", "text": "There's something wearing your face.",
     "audio": (AUDIO, 62.78, 63.94), "pause": 0.12},

    # 4. THE LIVING ROOM HORROR
    {"id": "b36", "text": "Suddenly, the front door opened.",
     "audio": (AUDIO, 64.14, 65.50), "pause": 0.06},
    {"id": "b37", "text": "His mother walked inside.",
     "audio": (AUDIO, 65.68, 66.66), "pause": 0.08},
    {"id": "b38", "text": "But Pickles was already standing beside her.",
     "audio": (AUDIO, 66.88, 68.56), "pause": 0.08},
    {"id": "b39", "text": "And then he heard his own voice coming from behind him.",
     "audio": (AUDIO, 68.76, 70.88), "pause": 0.08},
    {"id": "b40", "text": "Mom, who's that?",
     "audio": (AUDIO, 71.12, 72.06), "pause": 0.10},
    {"id": "b41", "text": "Pickles slowly turned around.",
     "audio": (AUDIO, 72.28, 73.54), "pause": 0.08},
    {"id": "b42", "text": "His shadow was standing in the doorway.",
     "audio": (AUDIO, 73.72, 75.12), "pause": 0.08},
    {"id": "b43", "text": "But this time, it had a body.",
     "audio": (AUDIO, 75.34, 76.68), "pause": 0.08},
    {"id": "b44", "text": "And it was smiling.",
     "audio": (AUDIO, 76.90, 77.70), "pause": 0.10},
    {"id": "b45", "text": "The lights went out.",
     "audio": (AUDIO, 77.94, 78.56), "pause": 0.10},
    {"id": "b46", "text": "When they came back on, Pickles was gone.",
     "audio": (AUDIO, 78.82, 80.46), "pause": 0.08},
    {"id": "b47", "text": "His mother was lying on the floor.",
     "audio": (AUDIO, 80.68, 81.92), "pause": 0.08},
    {"id": "b48", "text": "And the thing wearing Pickles's face walked outside.",
     "audio": (AUDIO, 82.08, 84.08), "pause": 0.12},

    # 5. SCHOOL AFTERMATH & FINAL WARNING
    {"id": "b49", "text": "The next morning, everyone in town saw Pickles walking to school.",
     "audio": (AUDIO, 84.36, 86.86), "pause": 0.08},
    {"id": "b50", "text": "He smiled at his friends.",
     "audio": (AUDIO, 87.10, 88.14), "pause": 0.06},
    {"id": "b51", "text": "He laughed with his teachers.",
     "audio": (AUDIO, 88.24, 89.32), "pause": 0.08},
    {"id": "b52", "text": "He even called Jake.",
     "audio": (AUDIO, 89.44, 90.38), "pause": 0.08},
    {"id": "b53", "text": "But Jake never answered.",
     "audio": (AUDIO, 90.54, 91.64), "pause": 0.08},
    {"id": "b54", "text": "Because Jake was dead.",
     "audio": (AUDIO, 91.82, 92.96), "pause": 0.10},
    {"id": "b55", "text": "And Pickles was already looking for his next victim.",
     "audio": (AUDIO, 93.16, 95.04), "pause": 0.14},
    {"id": "b56", "text": "So tonight, when you look at your shadow,",
     "audio": (AUDIO, 95.26, 96.84), "pause": 0.06},
    {"id": "b57", "text": "make sure it's looking back at you.",
     "audio": (AUDIO, 96.94, 98.18), "pause": 0.28},
]

MUSIC = {
    "file": "music/fallen-down.mp3",
    "under_voice": 0.015,
    "gaps": 0.03,
    "dropouts": [("b44", "b46.end"), ("b54", "b57.end")],
}

SFX = [
    ("b1", "whoosh", {"vol": 0.9}),
    ("b2+0.5", "bell_low", {"vol": 1.1}),
    ("b5", "swish", {"vol": 0.8}),
    ("b7+0.4", "bell_low", {"vol": 1.0}),
    ("b11", "impact", {"vol": 1.1}),
    ("b14+0.8", "bell_low", {"vol": 1.2}),
    ("b16+0.6", "riser", {"dur": 1.6, "vol": 1.0}),
    ("b17", "whoosh", {"vol": 0.9}),
    ("b22+0.5", "bell_low", {"vol": 1.25}),
    ("b23", "whoosh", {"dur": 0.7, "vol": 1.0}),
    ("b25", "twist", {"vol": 1.3}),
    ("b29+0.8", "bell_low", {"vol": 1.0}),
    ("b30", "impact", {"vol": 1.1}),
    ("b32", "ding_dong", {"vol": 1.1}),
    ("b35+0.4", "bell_low", {"vol": 1.15}),
    ("b36", "thud", {"vol": 1.2}),
    ("b40", "bell_low", {"vol": 1.25}),
    ("b42", "riser", {"dur": 2.2, "vol": 1.25}),
    ("b44", "twist", {"vol": 1.35}),
    ("b45", "impact", {"vol": 1.7}),
    ("b47+0.3", "sad", {"vol": 1.1}),
    ("b49", "whoosh", {"vol": 0.9}),
    ("b54", "bell_low", {"vol": 1.4}),
    ("b55+0.8", "riser", {"dur": 1.8, "vol": 1.1}),
    ("b57", "twist", {"vol": 1.6}),
]

PICKLES_LOOK = {
    "extends": "pickles",
}
SHADOW_BODY = {
    "extends": "kid_boy",
    "skin": "charcoal",
    "hair": {"style": "spikyAnime", "color": "black"},
    "top": {"style": "jacket", "color": "black", "secondary": "charcoal", "sleeves": "long"},
    "bottom": {"style": "jeans", "color": "black"},
    "shoes": {"style": "sneakers", "color": "black", "sole": "charcoal"},
}
CAST = {
    "pickles": PICKLES_LOOK,
    "pickles_copy": PICKLES_LOOK,
    "shadow": SHADOW_BODY,
    "mom": {"extends": "real_mom", "hair": {"style": "ponytail", "color": "brown"}},
    "jake": {"extends": "schoolboy", "skin": "tan", "hair": {"style": "curly", "color": "brown"}},
    "chad": "chad",
    "nami": "nami",
    "teacher": "teacher_woman",
}


def scenes(T):
    S1 = 0
    S_B3 = T.B["b3"] - 1
    S_B5 = T.B["b5"] - 1
    S_B7 = T.B["b7"] - 1
    S_B9 = T.B["b9"] - 1
    S_B12 = T.B["b12"] - 1
    S_B14 = T.B["b14"] - 1
    S_B16 = T.B["b16"] - 1

    S2 = T.B["b17"] - 1
    S_B19 = T.B["b19"] - 1
    S_B22 = T.B["b22"] - 1
    S_B23 = T.B["b23"] - 1
    S_B24 = T.B["b24"] - 1

    S3 = T.B["b26"] - 1
    S_B28 = T.B["b28"] - 1
    S_B30 = T.B["b30"] - 1
    S_B32 = T.B["b32"] - 1
    S_B34 = T.B["b34"] - 1

    S4 = T.B["b36"] - 1
    S_B38 = T.B["b38"] - 1
    S_B40 = T.B["b40"] - 1
    S_B42 = T.B["b42"] - 1
    S_B44 = T.B["b44"] - 1
    S_B45 = T.B["b45"] - 1
    S_B46 = T.B["b46"] - 1
    S_B48 = T.B["b48"] - 1

    S5 = T.B["b49"] - 1
    S_B51 = T.B["b51"] - 1
    S_B53 = T.B["b53"] - 1
    S_B55 = T.B["b55"] - 1
    S_B56 = T.B["b56"] - 1
    END = T.END

    # Midpoints for segments > 3.5s
    M_B1 = (S1 + S_B3) // 2
    M_B3 = (S_B3 + S_B5) // 2
    M_B5 = (S_B5 + S_B7) // 2
    M_B7 = (S_B7 + S_B9) // 2
    M_B9 = (S_B9 + S_B12) // 2
    M_B12 = (S_B12 + S_B14) // 2
    M_B14 = (S_B14 + S_B16) // 2
    M_B24 = (S_B24 + S3) // 2
    M_B28 = (S_B28 + S_B30) // 2
    M_B32 = (S_B32 + S_B34) // 2
    M_B38 = (S_B38 + S_B40) // 2
    M_B42 = (S_B42 + S_B44) // 2
    M_B46 = (S_B46 + S_B48) // 2
    M_B49 = (S5 + S_B51) // 2
    M_B53 = (S_B53 + S_B55) // 2
    M_B56 = (S_B56 + END) // 2

    return [
        # SCENE 1: TOWN OVERVIEW & LORE (S1..S_B5)
        {
            "id": "scene_01_town_hook",
            "location": "town_overview",
            "isNight": True,
            "skyColor": "#060814",
            "startFrame": S1,
            "endFrame": S_B5,
            "cameraShots": [
                shot(S1, M_B1, [-10, 62, 74], [-7, 56, 67], [8, 0, -6], [7, 1, -7], 55),
                shot(M_B1, S_B3, [-7, 56, 67], [-4, 50, 60], [7, 1, -7], [6, 2, -8], 55),
                shot(S_B3, M_B3, [-4, 50, 60], [2, 36, 44], [6, 2, -8], [2, 2, -4], 54),
                shot(M_B3, S_B5, [2, 36, 44], [6, 24, 30], [2, 2, -4], [0, 1, 0], 52),
            ],
            "characters": {},
        },

        # SCENE 2: LORE DEMONSTRATION ON STREET AT NIGHT (S_B5..S_B12)
        {
            "id": "scene_02_shadow_lore",
            "location": "street",
            "isNight": True,
            "skyColor": "#070918",
            "startFrame": S_B5,
            "endFrame": S_B12,
            "cameraShots": [
                shot(S_B5, M_B5, [-6.0, 7.5, 22.0], [-4.5, 7.2, 20.5], [-2.5, 3.0, -1.0], [-2.0, 3.0, -1.0], 60),
                shot(M_B5, S_B7, [-4.5, 7.2, 20.5], [-2.0, 6.8, 19.0], [-2.0, 3.0, -1.0], [-1.0, 3.0, -1.0], 58),
                shot(S_B7, M_B7, [-6.5, 6.5, 18.5], [-4.5, 6.5, 17.5], [-1.0, 3.0, -1.0], [-0.5, 3.0, -1.0], 56),
                shot(M_B7, S_B9, [3.5, 6.5, 18.0], [2.0, 6.5, 17.0], [0.0, 3.0, -1.0], [0.0, 3.0, -1.0], 56),
                shot(S_B9, M_B9, [-5.0, 6.5, 19.0], [-3.0, 6.5, 17.5], [0.0, 3.0, -1.0], [0.5, 3.0, -1.0], 58),
                shot(M_B9, S_B12, [4.5, 6.2, 17.0], [3.0, 6.0, 15.5], [0.5, 3.2, -1.0], [0.5, 3.2, -1.0], 55),
            ],
            "characters": {
                "pickles": [
                    kf(S_B5, [-7.5, 0, 0.5], HALF, "walk", "deadpan"),
                    kf(S_B7, [-2.6, 0, 0.5], HALF, "idle", "shocked"),
                    kf(T.B["b8"], [-2.6, 0, 0.5], HALF, "reach_hand", "shocked"),
                    *hold(S_B9, S_B12, [-2.6, 0, 0.5], HALF, "idle", "panic"),
                ],
                "shadow": [
                    kf(S_B5, [-12.8, 0, -4.2], HALF, "walk", "deadpan", "creepy_shadow"),
                    kf(S_B7, [-7.6, 0, -4.2], HALF, "walk", "deadpan", "creepy_shadow"),
                    kf(T.B["b8"], [2.8, 0, -4.0], HALF, "idle", "smile", "creepy_shadow"),
                    *hold(S_B9, S_B12, [2.8, 0, -4.0], face([2.8, 0, -4.0], [-2.6, 0, 0.5]), "idle", "smile", "creepy_shadow"),
                ],
            },
        },

        # SCENE 3: DOPPELGANGER COPY & TAKEOVER WARNING (S_B12..S2)
        {
            "id": "scene_03_doppelganger_warning",
            "location": "living_room",
            "variant": "blue",
            "isNight": True,
            "skyColor": "#05060F",
            "startFrame": S_B12,
            "endFrame": S2,
            "cameraShots": [
                shot(S_B12, M_B12, [-2.5, 6.5, 19.5], [-1.0, 6.5, 18.0], [0.0, 3.4, 0.5], [0.0, 3.4, 0.5], 58),
                shot(M_B12, S_B14, [-1.0, 6.5, 18.0], [1.5, 6.2, 16.5], [0.0, 3.4, 0.5], [1.0, 3.4, 0.5], 56),
                shot(S_B14, M_B14, [-4.5, 6.5, 19.5], [-3.0, 6.2, 18.0], [0.0, 3.4, 0.5], [0.0, 3.4, 0.5], 58),
                shot(M_B14, S_B16, [-3.0, 6.2, 18.0], [-1.0, 6.0, 16.5], [0.0, 3.4, 0.5], [1.0, 3.4, 0.5], 56),
                shot(S_B16, S2, [-4.0, 6.0, 16.5], [-2.5, 5.8, 15.0], [-1.0, 3.5, 0.5], [-1.0, 3.5, 0.5], 54),
            ],
            "characters": {
                "pickles": hold(S_B12, S2, [-2.5, 0, 0.5], 0.2, "idle", "shocked"),
                "pickles_copy": [
                    kf(S_B12, OFF, 0.0, "idle", "smile"),
                    *hold(S_B14, S2, [2.5, 0, 0.5], -0.3, "idle", "smile", "creepy_shadow"),
                ],
                "shadow": [
                    kf(S_B12, [2.5, 0, 0.5], -0.3, "idle", "smile", "creepy_shadow"),
                    *hold(S_B14, S2, OFF, 0.0, "idle", "smile"),
                ],
            },
        },

        # SCENE 4: PICKLES' NIGHT ENCOUNTER (S2..S_B23)
        {
            "id": "scene_04_pickles_night",
            "location": "street",
            "isNight": True,
            "skyColor": "#060814",
            "startFrame": S2,
            "endFrame": S_B23,
            "cameraShots": [
                shot(S2, S_B19, [-5.5, 7.2, 21.5], [-3.5, 6.8, 19.5], [-1.5, 3.0, -1.0], [-1.0, 3.0, -1.0], 60),
                shot(S_B19, S_B22, [-2.5, 6.5, 19.0], [0.5, 6.5, 17.5], [0.0, 3.2, -1.0], [0.5, 3.2, -1.0], 58),
                shot(S_B22, S_B23, [4.0, 6.2, 16.5], [2.5, 6.0, 15.0], [1.0, 3.4, -0.5], [1.0, 3.4, -0.5], 54),
            ],
            "characters": {
                "pickles": [
                    kf(S2, [-7.0, 0, 0.5], HALF, "walk", "deadpan"),
                    kf(T.B["b18"], [-2.6, 0, 0.5], HALF, "idle", "shocked"),
                    kf(T.B["b20"], [-2.6, 0, 0.5], HALF, "reach_hand", "panic"),
                    *hold(S_B22, S_B23, [-2.6, 0, 0.5], HALF, "idle", "panic"),
                ],
                "shadow": [
                    kf(S2, [-12.5, 0, -4.2], HALF, "walk", "deadpan", "creepy_shadow"),
                    kf(S_B19, [-7.5, 0, -4.2], HALF, "walk", "deadpan", "creepy_shadow"),
                    kf(T.B["b20"], [2.8, 0, -4.0], HALF, "idle", "smile", "creepy_shadow"),
                    *hold(S_B22, S_B23, [2.8, 0, -4.0], face([2.8, 0, -4.0], [-2.6, 0, 0.5]), "idle", "smile", "creepy_shadow"),
                ],
            },
        },

        # SCENE 5: RUNNING HOME & BEDROOM WINDOW (S_B23..S3)
        {
            "id": "scene_05_bedroom_window",
            "location": "house",
            "variant": "blue",
            "isNight": True,
            "skyColor": "#050712",
            "startFrame": S_B23,
            "endFrame": S3,
            "cameraShots": [
                shot(S_B23, S_B24, [2.0, 7.5, 22.0], [-1.0, 7.0, 20.0], [1.0, 3.2, 0.5], [-1.5, 3.2, 0.5], 60),
                shot(S_B24, M_B24, [2.5, 6.5, 17.5], [3.0, 6.2, 16.0], [1.5, 3.4, 1.0], [1.5, 3.4, 1.0], 55),
                shot(M_B24, S3, [-5.0, 6.8, 20.0], [-2.5, 6.6, 18.5], [0.0, 3.4, 0.8], [0.5, 3.4, 1.0], 58),
            ],
            "characters": {
                "pickles": [
                    kf(S_B23, [5.5, 0, 2.0], -HALF, "sprint", "panic"),
                    *hold(S_B24, S3, [-2.5, 0, -0.5], face([-2.5, 0, -0.5], [2.8, 0, 2.2]), "idle", "panic"),
                ],
                "pickles_copy": [
                    kf(S_B23, OFF, 0.0, "idle", "smile"),
                    *hold(S_B24, S3, [2.8, 0, 2.2], face([2.8, 0, 2.2], [-2.5, 0, -0.5]), "idle", "smile", "creepy_shadow"),
                ],
            },
        },

        # SCENE 6: NEXT MORNING IN KITCHEN & PHONE CALL (S3..S4)
        {
            "id": "scene_06_morning_kitchen",
            "location": "kitchen",
            "variant": "blue",
            "startFrame": S3,
            "endFrame": S4,
            "cameraShots": [
                shot(S3, S_B28, [-4.5, 6.8, 20.5], [-2.5, 6.6, 19.0], [0.5, 3.4, 0.5], [0.5, 3.4, 0.5], 58),
                shot(S_B28, M_B28, [1.5, 6.2, 17.5], [2.5, 6.0, 16.0], [1.5, 3.4, 0.8], [1.5, 3.4, 0.8], 55),
                shot(M_B28, S_B30, [-4.0, 6.2, 17.0], [-3.0, 6.0, 15.8], [-1.5, 3.4, 0.8], [-1.5, 3.4, 0.8], 55),
                shot(S_B30, S_B32, [-3.5, 6.0, 16.0], [-2.5, 5.8, 14.8], [-1.5, 3.5, 0.8], [-1.5, 3.5, 0.8], 54),
                shot(S_B32, M_B32, [0.5, 6.5, 19.5], [-0.5, 6.2, 18.0], [2.0, 3.4, 0.8], [2.0, 3.4, 0.8], 58),
                shot(M_B32, S_B34, [6.5, 6.2, 17.5], [7.5, 6.0, 16.0], [6.5, 3.4, 0.8], [6.5, 3.4, 0.8], 56),
                shot(S_B34, S4, [-2.5, 6.2, 18.0], [-1.5, 6.0, 16.5], [1.0, 3.4, 0.8], [1.0, 3.4, 0.8], 56),
            ],
            "characters": {
                "pickles": [
                    kf(S3, [-2.4, 0, 0.8], face([-2.4, 0, 0.8], [2.6, 0, 0.8]), "idle", "smile"),
                    kf(S_B30, [-2.4, 0, 0.8], 0.1, "idle", "shocked"),
                    *hold(S_B32, S4, [-2.4, 0, 0.8], 0.1, "talk", "panic"),
                ],
                "mom": [
                    kf(S3, [2.6, 0, 0.8], face([2.6, 0, 0.8], [-2.4, 0, 0.8]), "talk", "smile"),
                    *hold(S_B30, S4, [2.6, 0, 0.8], face([2.6, 0, 0.8], [-2.4, 0, 0.8]), "idle", "deadpan"),
                ],
                "jake": [
                    kf(S3, OFF, 0.0, "idle", "panic"),
                    *hold(S_B32, S4, [8.5, 0, 0.8], -0.2, "talk", "panic"),
                ],
            },
        },

        # SCENE 7: LIVING ROOM DOORWAY HORROR & BLACKOUT (S4..S5)
        {
            "id": "scene_07_living_room_horror",
            "location": "living_room",
            "variant": "blue",
            "isNight": False,
            "cutToBlack": {"startFrame": S_B45, "text": ""},
            "startFrame": S4,
            "endFrame": S_B46,
            "cameraShots": [
                shot(S4, S_B38, [-4.5, 6.8, 20.5], [-2.5, 6.6, 19.0], [0.0, 3.4, 0.5], [0.0, 3.4, 0.5], 58),
                shot(S_B38, M_B38, [-2.5, 6.6, 19.0], [0.0, 6.4, 17.5], [0.0, 3.4, 0.5], [0.0, 3.4, 0.5], 56),
                shot(M_B38, S_B40, [-4.0, 6.2, 17.0], [-2.5, 6.0, 15.8], [-1.0, 3.5, 0.5], [-1.0, 3.5, 0.5], 55),
                shot(S_B40, S_B42, [-3.5, 6.5, 19.5], [-1.5, 6.2, 18.0], [0.0, 3.4, -0.5], [0.0, 3.5, -1.5], 58),
                shot(S_B42, M_B42, [-1.5, 6.2, 18.0], [0.0, 6.0, 16.5], [0.0, 3.5, -2.5], [0.0, 3.5, -3.0], 56),
                shot(M_B42, S_B44, [0.0, 6.0, 16.5], [0.0, 5.8, 15.0], [0.0, 3.5, -3.0], [0.0, 3.6, -3.5], 54),
                shot(S_B44, S_B46, [0.0, 5.8, 15.0], [0.0, 5.6, 13.5], [0.0, 3.6, -3.5], [0.0, 3.6, -3.5], 52),
            ],
            "characters": {
                "pickles": [
                    kf(S4, [-2.4, 0, 0.8], 0.2, "idle", "shocked"),
                    *hold(S_B40, S_B46, [-2.4, 0, 0.8], 3.1, "idle", "panic"),
                ],
                "mom": [
                    kf(S4, [4.5, 0, 2.2], face([4.5, 0, 2.2], [2.6, 0, 0.8]), "walk", "deadpan"),
                    *hold(S_B38, S_B46, [2.6, 0, 0.8], face([2.6, 0, 0.8], [0.0, 0, -4.0]), "idle", "shocked"),
                ],
                "shadow": [
                    kf(S4, OFF, 0.0, "idle", "smile"),
                    *hold(S_B40, S_B46, [0.0, 0, -4.0], 0.0, "idle", "smile", "creepy_shadow"),
                ],
            },
        },

        # SCENE 8: LIGHTS BACK ON — PICKLES GONE, MOM ON FLOOR (S_B46..S5)
        {
            "id": "scene_08_after_blackout",
            "location": "living_room",
            "variant": "blue",
            "isNight": True,
            "skyColor": "#070914",
            "startFrame": S_B46,
            "endFrame": S5,
            "cameraShots": [
                shot(S_B46, M_B46, [-4.0, 6.5, 19.5], [-2.0, 6.2, 18.0], [0.5, 2.5, 0.8], [1.0, 2.2, 0.8], 58),
                shot(M_B46, S_B48, [1.5, 5.5, 16.5], [2.0, 5.2, 15.0], [2.0, 1.8, 0.8], [2.0, 1.8, 0.8], 55),
                shot(S_B48, S5, [-3.0, 6.5, 19.5], [-1.5, 6.2, 18.0], [0.0, 3.0, 1.0], [0.5, 3.0, 2.0], 58),
            ],
            "characters": {
                "mom": hold(S_B46, S5, [3.0, 0, 0.8], 0.4, "unconscious", "sleeping"),
                "pickles_copy": [
                    kf(S_B46, [-2.8, 0, 0.5], 0.3, "idle", "smile", "creepy_shadow"),
                    *hold(S_B48, S5, [-1.5, 0, 4.8], 0.2, "walk", "smile", "creepy_shadow"),
                ],
            },
        },

        # SCENE 9: NEXT MORNING AT SCHOOL & JAKE'S FATE (S5..S_B56)
        {
            "id": "scene_09_school_and_jake",
            "location": "school_exterior",
            "schoolName": "PICKLES HIGH",
            "startFrame": S5,
            "endFrame": S_B56,
            "cameraShots": [
                shot(S5, M_B49, [-5.5, 7.5, 24.0], [-3.5, 7.2, 22.0], [0.0, 3.4, 0.5], [0.0, 3.4, 0.5], 60),
                shot(M_B49, S_B51, [-3.5, 7.2, 22.0], [-1.5, 6.8, 20.0], [0.0, 3.4, 0.5], [0.0, 3.4, 0.5], 58),
                shot(S_B51, S_B53, [2.5, 6.8, 20.0], [1.0, 6.5, 18.5], [0.0, 3.4, 0.5], [0.0, 3.4, 0.5], 58),
                shot(S_B53, M_B53, [7.5, 6.5, 20.0], [8.5, 6.2, 18.5], [6.0, 2.2, 1.5], [6.5, 2.0, 1.5], 58),
                shot(M_B53, S_B55, [8.5, 6.2, 18.5], [9.0, 5.8, 17.0], [6.5, 2.0, 1.5], [6.5, 2.0, 1.5], 56),
                shot(S_B55, S_B56, [-2.0, 6.5, 19.0], [-0.5, 6.2, 17.5], [0.0, 3.4, 0.5], [0.0, 3.4, 0.5], 56),
            ],
            "characters": {
                "pickles_copy": [
                    kf(S5, [-2.5, 0, -2.5], 0.2, "walk", "smile"),
                    kf(M_B49, [0.0, 0, 0.5], 0.1, "wave", "laugh"),
                    *hold(S_B51, S_B56, [0.0, 0, 0.5], 0.0, "talk", "smile"),
                ],
                "chad": hold(S5, S_B56, [-5.5, 0, 1.5], face([-5.5, 0, 1.5], [0.0, 0, 0.5]), "wave", "smile"),
                "teacher": hold(S5, S_B56, [5.5, 0, -1.5], face([5.5, 0, -1.5], [0.0, 0, 0.5]), "talk", "laugh"),
                "jake": [
                    kf(S5, OFF, 0.0, "idle", "sleeping"),
                    *hold(S_B53, S_B56, [11.0, 0, 3.5], 0.3, "unconscious", "sleeping"),
                ],
            },
        },

        # SCENE 10: FINAL WARNING AT NIGHT (S_B56..END)
        {
            "id": "scene_10_final_warning",
            "location": "street",
            "isNight": True,
            "skyColor": "#05060E",
            "startFrame": S_B56,
            "endFrame": END,
            "cameraShots": [
                shot(S_B56, M_B56, [-4.5, 6.8, 20.5], [-2.5, 6.5, 19.0], [0.0, 3.4, 0.5], [0.0, 3.4, 0.5], 58),
                shot(M_B56, END, [-2.5, 6.5, 19.0], [0.0, 6.2, 17.5], [0.0, 3.4, 0.5], [0.0, 3.4, 0.5], 56),
            ],
            "characters": {
                "pickles_copy": hold(S_B56, END, [0.0, 0, 0.5], 0.0, "idle", "smile", "creepy_shadow"),
            },
        },
    ]
