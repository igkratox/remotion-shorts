from shorts.scene import HALF, OFF, hold, kf, shot, face, close_up, medium, wide, cover, split_shots

TITLE = "GTA 6 RELEASED AND THE WORLD COLLAPSED"
OUTPUT_PATH = "/storage/emulated/0/voicefile/Gta 6/gta6_pickles.mp4"

MP3 = "/storage/emulated/0/voicefile/Gta 6/lv_0_20261119043201.mp3"

BEATS = [
    {"id": "b1",  "text": "In this town,", "audio": (MP3, 0.00, 0.60), "pause": 0.06},
    {"id": "b2",  "text": "everyone had been waiting thirteen years for GTA Six.", "audio": (MP3, 0.80, 3.38), "pause": 0.08},
    {"id": "b3",  "text": "And today...", "audio": (MP3, 3.66, 4.09), "pause": 0.08},
    {"id": "b4",  "text": "it was finally happening.", "audio": (MP3, 4.48, 5.56), "pause": 0.10},
    {"id": "b5",  "text": "People were screaming in the streets. Cars were honking.", "audio": (MP3, 5.88, 8.26), "pause": 0.08},
    {"id": "b6",  "text": "Everyone was celebrating like the world was ending.", "audio": (MP3, 8.50, 10.32), "pause": 0.10},
    {"id": "b7",  "text": "But technically...", "audio": (MP3, 11.02, 11.55), "pause": 0.06},
    {"id": "b8",  "text": "it kinda was.", "audio": (MP3, 11.89, 12.57), "pause": 0.10},
    {"id": "b9",  "text": "Nobody went to work.", "audio": (MP3, 12.95, 13.80), "pause": 0.06},
    {"id": "b10", "text": "Office workers called in sick.", "audio": (MP3, 14.05, 15.21), "pause": 0.06},
    {"id": "b11", "text": "Shop owners locked their stores.", "audio": (MP3, 15.44, 16.73), "pause": 0.06},
    {"id": "b12", "text": "Construction workers abandoned their buildings.", "audio": (MP3, 16.97, 18.62), "pause": 0.06},
    {"id": "b13", "text": "Even taxi drivers left their cars in the middle of the road.", "audio": (MP3, 18.86, 20.92), "pause": 0.06},
    {"id": "b14", "text": "All because everyone wanted to play GTA Six.", "audio": (MP3, 21.23, 23.41), "pause": 0.10},
    {"id": "b15", "text": "Within just a few hours, the entire economy started collapsing.", "audio": (MP3, 23.72, 26.54), "pause": 0.08},
    {"id": "b16", "text": "Nobody was working.", "audio": (MP3, 26.83, 27.60), "pause": 0.06},
    {"id": "b17", "text": "Nobody was selling anything.", "audio": (MP3, 27.85, 28.83), "pause": 0.06},
    {"id": "b18", "text": "Restaurants were closed.", "audio": (MP3, 29.13, 29.98), "pause": 0.06},
    {"id": "b19", "text": "Banks had no employees.", "audio": (MP3, 30.24, 31.34), "pause": 0.08},
    {"id": "b20", "text": "The mayor even went on live television begging people to return to work.", "audio": (MP3, 31.61, 34.42), "pause": 0.08},
    {"id": "b21", "text": "But nobody cared.", "audio": (MP3, 34.76, 35.46), "pause": 0.06},
    {"id": "b22", "text": "They had more important things to do.", "audio": (MP3, 35.78, 36.84), "pause": 0.08},
    {"id": "b23", "text": "Play GTA Six.", "audio": (MP3, 37.15, 38.18), "shout": True, "pause": 0.12},
    {"id": "b24", "text": "Everyone had prepared for this moment.", "audio": (MP3, 38.49, 39.79), "pause": 0.08},
    {"id": "b25", "text": "Massive monitors. Expensive gaming PCs.", "audio": (MP3, 40.10, 42.30), "pause": 0.06},
    {"id": "b26", "text": "RGB keyboards. Gaming chairs. Headsets. Controllers.", "audio": (MP3, 42.50, 45.41), "pause": 0.08},
    {"id": "b27", "text": "Some people even spent their entire life savings on gaming setups.", "audio": (MP3, 45.70, 48.30), "pause": 0.08},
    {"id": "b28", "text": "And honestly...", "audio": (MP3, 48.56, 49.05), "pause": 0.06},
    {"id": "b29", "text": "they looked happier than ever.", "audio": (MP3, 49.38, 50.33), "pause": 0.12},
    {"id": "b30", "text": "Meanwhile, there was Pickles.", "audio": (MP3, 50.72, 51.93), "pause": 0.08},
    {"id": "b31", "text": "He was just standing outside, watching everyone play through their windows.", "audio": (MP3, 52.22, 54.87), "pause": 0.08},
    {"id": "b32", "text": "He looked at their expensive gaming setups.", "audio": (MP3, 55.15, 56.73), "pause": 0.08},
    {"id": "b33", "text": "Then he looked at his empty wallet.", "audio": (MP3, 57.01, 58.32), "pause": 0.08},
    {"id": "b34", "text": "He was broke.", "audio": (MP3, 58.69, 59.27), "pause": 0.10},
    {"id": "b35", "text": "But that wasn't even the worst part.", "audio": (MP3, 59.60, 60.68), "pause": 0.08},
    {"id": "b36", "text": "Every time Pickles tried to find somewhere to play, someone would start following him around.", "audio": (MP3, 61.00, 64.17), "pause": 0.08},
    {"id": "b37", "text": "Bro couldn't even get five seconds of peace.", "audio": (MP3, 64.48, 66.16), "pause": 0.12},
    {"id": "b38", "text": "Eventually, Pickles found an actual gaming setup.", "audio": (MP3, 66.50, 68.62), "pause": 0.08},
    {"id": "b39", "text": "He slowly sat down.", "audio": (MP3, 68.94, 69.86), "pause": 0.06},
    {"id": "b40", "text": "Grabbed the controller.", "audio": (MP3, 70.12, 70.83), "pause": 0.06},
    {"id": "b41", "text": "Turned on the monitor.", "audio": (MP3, 71.10, 71.81), "pause": 0.08},
    {"id": "b42", "text": "And there it was.", "audio": (MP3, 72.12, 72.81), "pause": 0.08},
    {"id": "b43", "text": "GTA Six.", "audio": (MP3, 73.09, 74.01), "shout": True, "pause": 0.10},
    {"id": "b44", "text": "He was finally going to play.", "audio": (MP3, 74.29, 75.44), "pause": 0.08},
    {"id": "b45", "text": "But just as he was about to start...", "audio": (MP3, 75.78, 76.92), "pause": 0.08},
    {"id": "b46", "text": "Someone appeared behind him.", "audio": (MP3, 77.23, 78.16), "pause": 0.08},
    {"id": "b47", "text": "\"Hey Pickles! What are you doing?\"", "audio": (MP3, 78.49, 79.70), "shout": True, "pause": 0.10},
    {"id": "b48", "text": "Pickles slowly turned around.", "audio": (MP3, 80.06, 81.22), "pause": 0.08},
    {"id": "b49", "text": "Not again.", "audio": (MP3, 81.59, 82.30), "pause": 0.08},
    {"id": "b50", "text": "He sighed, put down the controller, and walked away.", "audio": (MP3, 82.60, 84.80), "pause": 0.12},
    {"id": "b51", "text": "So, the entire world waited thirteen years for GTA Six.", "audio": (MP3, 85.13, 88.37), "pause": 0.08},
    {"id": "b52", "text": "The economy collapsed.", "audio": (MP3, 88.63, 89.55), "pause": 0.06},
    {"id": "b53", "text": "People lost their jobs.", "audio": (MP3, 89.79, 90.75), "pause": 0.06},
    {"id": "b54", "text": "Businesses shut down.", "audio": (MP3, 90.98, 91.79), "pause": 0.08},
    {"id": "b55", "text": "And somehow...", "audio": (MP3, 92.10, 92.64), "pause": 0.06},
    {"id": "b56", "text": "Pickles still hasn't played GTA Six.", "audio": (MP3, 92.88, 94.52), "pause": 0.08},
    {"id": "b57", "text": "Because he's broke.", "audio": (MP3, 94.82, 95.49), "pause": 0.08},
    {"id": "b58", "text": "And apparently...", "audio": (MP3, 95.80, 96.35), "pause": 0.06},
    {"id": "b59", "text": "even GTA Six doesn't want him.", "audio": (MP3, 96.54, 97.99), "pause": 0.25},
]

MUSIC = {
    "file": "music/fallen-down.mp3",
    "under_voice": 0.022,
    "gaps": 0.05,
    "dropouts": [("b45", "b49.end")],
    "fade_out": 1.5,
}

SFX = [
    ("b1", "whoosh", {"dur": 0.6}),
    ("b4", "reveal", {"vol": 0.07}),
    ("b5", "laugh", {"vol": 0.06}),
    ("b7", "bell_low", {"vol": 0.06}),
    ("b11", "thud", {"vol": 0.06}),
    ("b15", "riser", {"dur": 1.2}),
    ("b20", "ding_dong", {"vol": 0.06}),
    ("b23", "impact", {"vol": 0.08}),
    ("b24", "whoosh", {"dur": 0.6}),
    ("b25", "pop", {"f": 620}),
    ("b26", "pop", {"f": 780}),
    ("b29", "sparkle", {"vol": 0.07}),
    ("b30", "whoosh", {"dur": 0.6}),
    ("b34", "sad", {"vol": 0.07}),
    ("b36", "swish", {"vol": 0.05}),
    ("b38", "whoosh", {"dur": 0.6}),
    ("b41", "pop", {"f": 700}),
    ("b43", "reveal", {"vol": 0.09}),
    ("b45", "riser", {"dur": 0.9}),
    ("b47", "impact", {"vol": 0.09}),
    ("b50", "sad", {"vol": 0.07}),
    ("b52", "thud", {"vol": 0.06}),
    ("b59", "twist", {"vol": 0.08}),
]

CAST = {
    "pickles": "pickles",
    "chad": "chad",
    "nami": "nami",
    "mr_beastnt": "mr_beastnt",
    "worker1": {"extends": "dad", "top": {"style": "suit", "color": "charcoal", "secondary": "red"}},
    "mayor": {"extends": "principal", "top": {"style": "suit", "color": "navy", "secondary": "red"}, "accessories": ["glasses"]},
    "shopkeeper": {"extends": "teacher_man", "top": {"style": "polo", "color": "teal"}},
    "builder": {"extends": "builderman"},
    "taxi_driver": {"extends": "bacon", "top": {"style": "jacket", "color": "yellow", "secondary": "black"}, "accessories": [{"type": "cap", "color": "black"}]},
    "follower": {"extends": "bully"},
}


def scenes(T):
    # 1. Brief 1.6s town establishing shot, then immediately to Pickles & the street!
    S_INTRO = 28
    S2 = T.B["b5"] - 1
    S3 = T.B["b9"] - 1
    S4 = T.B["b11"] - 1
    S5 = T.B["b15"] - 1
    S6 = T.B["b20"] - 1
    S7 = T.B["b24"] - 1
    S8 = T.B["b30"] - 1
    S9 = T.B["b36"] - 1
    S10 = T.B["b38"] - 1
    S11 = T.B["b45"] - 1
    S12 = T.B["b51"] - 1
    S13 = T.B["b55"] - 1

    return [
        # 1. Brief ~1.6s aerial town intro ("In this town...")
        {
            "id": "hook",
            "location": "town_overview",
            "startFrame": 0,
            "endFrame": S_INTRO,
            "cameraShots": [
                shot(0, S_INTRO, [-10, 60, 72], [2, 42, 50], [8, 0, -6], [2, 3, -4], 55),
            ],
            "characters": {},
        },

        # 2. Immediately to Pickles in the street as countdown finishes
        {
            "id": "street_intro",
            "location": "street",
            "startFrame": S_INTRO,
            "endFrame": S2,
            "cameraShots": [
                medium(S_INTRO, S2, [-3, 4.5, 0.5]),
            ],
            "characters": {
                "pickles": [
                    kf(S_INTRO, [-3, 0, 0.5], 0.2, "talk", "shocked"),
                    kf(T.B["b4"], [-3, 0, 0.5], 0.0, "wave", "smile"),
                ],
                "chad": [
                    kf(S_INTRO, [-8, 0, 0.5], 0.3, "jump", "laugh"),
                ],
                "nami": [
                    kf(S_INTRO, [2, 0, 0.5], -0.3, "celebrate", "smile"),
                ],
            },
        },

        # 3. Street celebration & chaos
        {
            "id": "street_chaos",
            "location": "street",
            "startFrame": S2,
            "endFrame": S3,
            "cameraShots": cover(S2, S3, [
                lambda a, b: wide(a, b, [-3, 4, 0]),
                lambda a, b: close_up(a, b, [-8, 0, 0.5]),
                lambda a, b: close_up(a, b, [-3, 0, 0.5]),
            ]),
            "characters": {
                "pickles": [
                    kf(S2, [-3, 0, 0.5], -0.2, "idle", "shocked"),
                    kf(T.B["b7"], [-3, 0, 0.5], 0.0, "stare_palms", "panic"),
                ],
                "chad": [
                    kf(S2, [-8, 0, 0.5], 0.3, "jump", "laugh"),
                    kf(T.B["b7"], [-8, 0, 0.5], 0.2, "celebrate", "laugh"),
                ],
                "mr_beastnt": [
                    kf(S2, [2, 0, 0.5], -0.4, "celebrate", "laugh"),
                    kf(T.B["b7"], [2, 0, 0.5], -0.3, "talk", "panic"),
                ],
            },
        },

        # 4. Nobody went to work / office workers
        {
            "id": "work_abandoned",
            "location": "crossroads",
            "startFrame": S3,
            "endFrame": S4,
            "cameraShots": split_shots(S3, S4, [
                lambda a, b: wide(a, b, [0, 4, 0]),
                lambda a, b: medium(a, b, [2, 4, 0]),
            ]),
            "characters": {
                "worker1": [
                    kf(S3, [-5, 0, 1.0], HALF, "sprint", "panic"),
                    kf(S4, [6, 0, 1.0], HALF, "sprint", "panic"),
                ],
                "builder": [
                    kf(S3, [2, 0, -3.8], HALF, "walk", "cool", "hammer"),
                    kf(S4, [8, 0, -3.8], HALF, "walk", "cool", "hammer"),
                ],
            },
        },

        # 5. Shop locked, construction abandoned, taxi left
        {
            "id": "shop_abandoned",
            "location": "shop",
            "startFrame": S4,
            "endFrame": S5,
            "cameraShots": cover(S4, S5, [
                lambda a, b: shot(a, b, [-4, 8, 19], [2, 7.5, 17], [0, 4, -2], [0, 4, -2], 58),
                lambda a, b: medium(a, b, [-2, 4, 0]),
                lambda a, b: close_up(a, b, [3, 0, 3.0]),
            ]),
            "characters": {
                "shopkeeper": [
                    kf(S4, [-4, 0, -2.0], 3.14, "point", "panic"),
                    kf(T.B["b12"], [-4, 0, -2.0], HALF, "sprint", "smile"),
                    kf(S5, [6, 0, -2.0], HALF, "sprint", "smile"),
                ],
                "builder": [
                    kf(S4, [1, 0, 3.0], -HALF, "idle", "deadpan", "hammer"),
                    kf(T.B["b12"], [1, 0, 3.0], HALF, "sprint", "laugh"),
                    kf(S5, [9, 0, 3.0], HALF, "sprint", "laugh"),
                ],
                "taxi_driver": [
                    kf(S4, [-8, 0, 2.5], 0.3, "wave", "shocked"),
                    kf(T.B["b13"], [-8, 0, 2.5], -HALF, "sprint", "laugh"),
                    kf(S5, [-14, 0, 2.5], -HALF, "sprint", "laugh"),
                ],
            },
        },

        # 6. Economy collapsing
        {
            "id": "economy_collapse",
            "location": "street",
            "isNight": True,
            "startFrame": S5,
            "endFrame": S6,
            "cameraShots": cover(S5, S6, [
                lambda a, b: wide(a, b, [-3, 4, 0]),
                lambda a, b: medium(a, b, [-4, 4, 0]),
                lambda a, b: close_up(a, b, [-7, 0, 0.5]),
            ]),
            "characters": {
                "worker1": [
                    kf(S5, [-7, 0, 0.5], 0.2, "sad_down", "panic"),
                    kf(T.B["b18"], [-7, 0, 0.5], 0.0, "stare_palms", "sad"),
                ],
                "shopkeeper": [
                    kf(S5, [0, 0, 0.5], -0.4, "stare_palms", "sad"),
                    kf(T.B["b18"], [0, 0, 0.5], 0.0, "sad_down", "deadpan"),
                ],
            },
        },

        # 7. Mayor on large physical TV mounted on building exterior!
        {
            "id": "mayor_tv",
            "location": "street",
            "schoolName": "MAYOR_TV",
            "startFrame": S6,
            "endFrame": S7,
            "cameraShots": cover(S6, S7, [
                lambda a, b: shot(a, b, [-3, 7.5, 19], [2, 7.0, 17], [0, 5.8, -3.5], [0, 6.2, -3.5], 56),
                lambda a, b: shot(a, b, [2, 7.2, 13], [-2, 7.0, 12], [0, 6.8, -3.5], [0, 6.8, -3.5], 52),
                lambda a, b: medium(a, b, [0, 3.8, 1.5]),
            ]),
            "characters": {
                "mayor": [
                    kf(S6, [0, 4.4, -3.3], 0.0, "talk", "panic"),
                    kf(T.B["b21"], [0, 4.4, -3.3], 0.0, "point", "angry"),
                    kf(T.B["b22"], [0, 4.4, -3.3], 0.0, "stare_palms", "sad"),
                ],
                "chad": [
                    kf(S6, [-5.0, 0, 1.5], 0.4, "idle", "cool"),
                    kf(T.B["b22"], [-5.0, 0, 1.5], 0.0, "wave", "laugh"),
                    kf(T.B["b23"], [-5.0, 0, 1.5], 0.0, "jump", "laugh"),
                ],
                "pickles": [
                    kf(S6, [0, 0, 2.5], 3.14, "idle", "shocked"),
                    kf(T.B["b22"], [0, 0, 2.5], 0.0, "talk", "sad"),
                ],
                "nami": [
                    kf(S6, [5.0, 0, 1.5], -0.4, "talk", "laugh"),
                    kf(T.B["b23"], [5.0, 0, 1.5], 0.0, "celebrate", "smile"),
                ],
            },
        },

        # 8. Gaming setup montage (supplied GamingRoom.tsx + GTA 6 monitor screens + RGB peripherals)
        {
            "id": "gaming_setups",
            "location": "gaming_room",
            "isNight": True,
            "variant": "purple",
            "startFrame": S7,
            "endFrame": S8,
            "cameraShots": cover(S7, S8, [
                lambda a, b: wide(a, b, [0, 4.5, -2]),
                lambda a, b: shot(a, b, [-3.5, 6.2, 11], [2.5, 5.8, 10], [0, 4.5, -3.5], [0, 4.6, -3.5], 54),
                lambda a, b: shot(a, b, [6.5, 4.5, 11], [4.0, 4.0, 10], [2, 3.0, -3.2], [5, 2.5, -3.5], 54),
                lambda a, b: close_up(a, b, [5.0, 0, 1.5]),
            ]),
            "characters": {
                "mr_beastnt": [
                    kf(S7, [0, 0, -2.0], 3.14, "talk", "smile"),
                    kf(T.B["b26"], [0, 0, -2.0], 3.14, "celebrate", "laugh"),
                    kf(T.B["b28"], [0, 0, -2.0], 0.2, "talk", "laugh"),
                ],
                "nami": [
                    kf(S7, [5.0, 0, 1.5], -0.6, "wave", "smile"),
                    kf(T.B["b27"], [5.0, 0, 1.5], -0.4, "jump", "laugh"),
                ],
            },
        },

        # 9. Pickles outside watching through windows, broke
        {
            "id": "pickles_outside",
            "location": "house",
            "variant": "blue",
            "isNight": True,
            "startFrame": S8,
            "endFrame": S9,
            "cameraShots": cover(S8, S9, [
                lambda a, b: wide(a, b, [0, 4.5, 0]),
                lambda a, b: shot(a, b, [5, 5.5, 14], [2, 5.0, 13], [0, 4.2, -1], [0, 4.2, 0], 54),
                lambda a, b: close_up(a, b, [0, 0, 1.5]),
            ]),
            "characters": {
                "pickles": [
                    kf(S8, [0, 0, 1.5], 3.14, "idle", "sad"),
                    kf(T.B["b32"], [0, 0, 1.5], 3.14, "point", "shocked"),
                    kf(T.B["b33"], [0, 0, 1.5], 0.0, "stare_palms", "sad"),
                    kf(T.B["b34"], [0, 0, 1.5], 0.0, "sad_down", "sad"),
                ],
            },
        },

        # 10. Someone following Pickles around
        {
            "id": "pickles_followed",
            "location": "crossroads",
            "isNight": True,
            "startFrame": S9,
            "endFrame": S10,
            "cameraShots": split_shots(S9, S10, [
                lambda a, b: wide(a, b, [-1, 4, 0]),
                lambda a, b: medium(a, b, [1, 4, 0]),
            ]),
            "characters": {
                "pickles": [
                    kf(S9, [-6, 0, 1.0], HALF, "sprint", "panic"),
                    kf(S10, [5, 0, 1.0], HALF, "sprint", "panic"),
                ],
                "follower": [
                    kf(S9, [-11.5, 0, 1.0], HALF, "sprint", "laugh"),
                    kf(S10, [-0.5, 0, 1.0], HALF, "sprint", "laugh"),
                ],
            },
        },

        # 11. Pickles approaches chair, sits/faces GTA 6 monitor, over-the-shoulder shot!
        {
            "id": "pickles_setup",
            "location": "gaming_room",
            "isNight": True,
            "variant": "blue",
            "startFrame": S10,
            "endFrame": S11,
            "cameraShots": cover(S10, S11, [
                lambda a, b: wide(a, b, [0, 4.5, -2]),
                lambda a, b: shot(a, b, [2.5, 6.0, 11], [1.0, 5.8, 9], [0, 4.2, -3.0], [0, 5.0, -3.5], 54),
                lambda a, b: shot(a, b, [-2.5, 6.2, 10], [0.5, 6.0, 8.5], [0, 5.0, -3.5], [0, 5.2, -3.5], 52),
            ]),
            "characters": {
                "pickles": [
                    kf(S10, [4.5, 0, 1.5], face([4.5, 0, 1.5], [0, 0, -2.0]), "walk", "smile"),
                    kf(T.B["b39"], [0, 0, -2.0], 3.14, "idle", "smile"),
                    kf(T.B["b41"], [0, 0, -2.0], 3.14, "point", "shocked"),
                    kf(T.B["b43"], [0, 0, -2.0], 3.14, "celebrate", "laugh"),
                ],
            },
        },

        # 12. Chad physically appears behind Pickles -> two-shot -> Pickles turns around & walks away
        {
            "id": "interrupted",
            "location": "gaming_room",
            "isNight": True,
            "variant": "red",
            "startFrame": S11,
            "endFrame": S12,
            "cameraShots": cover(S11, S12, [
                lambda a, b: shot(a, b, [6.0, 5.5, 13.0], [4.5, 5.2, 11.5], [0, 3.8, 0.8], [0, 3.8, 0.8], 55),
                lambda a, b: close_up(a, b, [0, 0, 3.6], shake=0.06),
                lambda a, b: close_up(a, b, [0, 0, -1.6]),
            ]),
            "characters": {
                "pickles": [
                    kf(S11, [0, 0, -2.0], 3.14, "idle", "smile"),
                    kf(T.B["b48"], [0, 0, -2.0], 0.0, "idle", "deadpan"),
                    kf(T.B["b50"], [0, 0, -2.0], HALF, "walk", "sad"),
                    kf(S12, [7, 0, -2.0], HALF, "walk", "sad"),
                ],
                "chad": [
                    kf(S11, OFF, 3.14, "idle", "cool"),
                    kf(T.B["b46"], [0, 0, 3.6], 3.14, "idle", "angry"),
                    kf(T.B["b47"], [0, 0, 3.6], 3.14, "point", "angry"),
                    kf(T.B["b50"], [0, 0, 3.6], face([0, 0, 3.6], [4, 0, -1.6]), "talk", "laugh"),
                ],
            },
        },

        # 13. Outro part 1: everyone else celebrating & playing GTA 6
        {
            "id": "outro_celebrate",
            "location": "gaming_room",
            "isNight": True,
            "variant": "purple",
            "startFrame": S12,
            "endFrame": S13,
            "cameraShots": split_shots(S12, S13, [
                lambda a, b: wide(a, b, [0, 4.5, -2]),
                lambda a, b: medium(a, b, [0, 4.5, -1]),
            ]),
            "characters": {
                "chad": [
                    kf(S12, [-4.5, 0, 0.5], 3.14, "celebrate", "laugh"),
                ],
                "mr_beastnt": [
                    kf(S12, [0, 0, -2.0], 3.14, "jump", "laugh"),
                ],
                "nami": [
                    kf(S12, [4.5, 0, 0.5], 3.14, "wave", "smile"),
                ],
            },
        },

        # 14. Outro part 2: Pickles alone in the dark street — funny sad ending
        {
            "id": "outro_pickles",
            "location": "street",
            "isNight": True,
            "startFrame": S13,
            "endFrame": T.END,
            "cameraShots": split_shots(S13, T.END, [
                lambda a, b: close_up(a, b, [-3, 0, 0.5]),
                lambda a, b: wide(a, b, [-3, 4, 0]),
            ]),
            "characters": {
                "pickles": [
                    kf(S13, [-3, 0, 0.5], 0.0, "stare_palms", "sad"),
                    kf(T.B["b58"], [-3, 0, 0.5], 0.0, "sad_down", "deadpan"),
                ],
            },
        },
    ]
