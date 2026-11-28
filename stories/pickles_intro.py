"""Pickles ~10s Flying City Intro Short."""
from shorts.scene import HALF, OFF, close_up, cover, face, hold, kf, medium, shot, split_shots, wide  # noqa: F401

TITLE = "MEET PICKLES IN THE SKY"

BEATS = [
    {"id": "b1", "text": "In this town, nobody walks when you can fly in the sky!", "pause": 0.06},
    {"id": "b2", "text": "What's up guys, my name is Pickles, and welcome to my city!", "pause": 0.06},
    {"id": "b3", "text": "Down there is Main Street, our school, and the town park.", "pause": 0.06},
    {"id": "b4", "text": "Follow along, because Pickles City is about to get crazy!", "pause": 0.15},
]

MUSIC = {
    "file": "music/fallen-down.mp3",
    "under_voice": 0.025,
    "gaps": 0.05,
}

SFX = [
    ("b1", "whoosh", {"dur": 0.9}),
    ("b1+1.1", "sparkle"),
    ("b2", "pop", {"f": 680}),
    ("b2+1.2", "whoosh", {"dur": 0.7}),
    ("b3+0.4", "sparkle"),
    ("b4", "riser", {"dur": 1.1}),
    ("b4.end-0.4", "reveal"),
]

CAST = {
    "pickles": {
        "extends": "kid_boy",
        "skin": "light",
        "hair": {"style": "spikyAnime", "color": "darkBrown"},
        "top": {"style": "jacket", "color": "lime", "secondary": "white", "sleeves": "long"},
        "bottom": {"style": "jeans", "color": "darkDenim"},
        "shoes": {"style": "sneakers", "color": "green", "sole": "white"},
        "freckles": True,
    },
    "citizen1": "cool_kid",
    "citizen2": "schoolgirl",
}


def scenes(T):
    S2 = T.B["b2"] - 1
    S3 = T.B["b3"] - 1
    S4 = T.B["b4"] - 1
    END = T.END

    return [
        # Scene 1 (b1): Pickles launches up into the sky above Main Street
        {
            "id": "sky_launch",
            "location": "street",
            "startFrame": 0,
            "endFrame": S2,
            "cameraShots": [
                shot(0, S2, [-4, 14, 24], [1, 22, 26], [-1, 10, 0], [0, 16, -4], 56),
            ],
            "characters": {
                "pickles": [
                    kf(0, [-2, 6, 2], 0.15, "jump", "smile", prop="halo_gold", rx=-0.16, rz=0.05),
                    kf(S2, [0, 15, 0], -0.10, "celebrate", "laugh", prop="halo_gold", rx=-0.14, rz=-0.05),
                ],
                "citizen1": hold(0, S2, [-7.5, 0, 0.5], 0.3, "wave", "shocked"),
                "citizen2": hold(0, S2, [4.5, 0, -3.0], -0.3, "celebrate", "smile"),
            },
        },
        # Scene 2 (b2): Aerial tracking shot of Pickles flying high over the whole town introducing himself
        {
            "id": "pickles_intro_sky",
            "location": "town_overview",
            "startFrame": S2,
            "endFrame": S3,
            "cameraShots": [
                shot(S2, S3, [0, 33, 44], [5, 35, 40], [0, 26, 10], [4, 27, 6], 52),
            ],
            "characters": {
                "pickles": [
                    kf(S2, [0, 26, 32], 0.0, "wave", "smile", prop="halo_gold", rx=-0.10, rz=0.04),
                    kf(S3, [4, 28, 28], 0.12, "celebrate", "laugh", prop="halo_gold", rx=-0.12, rz=-0.04),
                ],
            },
        },
        # Scene 3 (b3): Pickles glides across the sky over Crossroads & School pointing down at the city sights
        {
            "id": "city_tour_flight",
            "location": "crossroads",
            "startFrame": S3,
            "endFrame": S4,
            "cameraShots": [
                shot(S3, S4, [-5, 21, 27], [5, 19, 25], [-2, 11, -2], [2, 10, -4], 58),
            ],
            "characters": {
                "pickles": [
                    kf(S3, [-3, 13, 8], 0.22, "point", "smile", prop="halo_gold", rx=-0.20, rz=-0.06),
                    kf(S4, [3, 12, 6], -0.22, "wave", "laugh", prop="halo_gold", rx=-0.18, rz=0.06),
                ],
                "citizen1": hold(S3, S4, [-5, 0, -2], 0.2, "wave", "laugh"),
                "citizen2": hold(S3, S4, [5, 0, -2], -0.2, "celebrate", "smile"),
            },
        },
        # Scene 4 (b4): Two dynamic sky cuts over the town park as Pickles does a mid-air victory celebration
        {
            "id": "sky_finale",
            "location": "playground",
            "startFrame": S4,
            "endFrame": END,
            "cameraShots": split_shots(S4, END, [
                lambda a, b: shot(a, b, [-3, 19, 21], [2, 20, 19], [0, 14, 4], [0, 15, 4], 52),
                lambda a, b: shot(a, b, [0, 18.2, 17.5], [0, 19.0, 15.5], [0, 15.8, 6], [0, 16.5, 6], 46),
            ]),
            "characters": {
                "pickles": [
                    kf(S4, [0, 12, 6], 0.0, "celebrate", "smile", prop="halo_gold", rx=-0.08, rz=0.0),
                    kf(END, [0, 13.5, 6], 0.0, "dance", "laugh", prop="halo_gold", rx=-0.05, rz=0.0),
                ],
            },
        },
    ]
