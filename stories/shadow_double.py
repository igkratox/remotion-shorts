"""YOUR SHADOW STEALS YOUR LIFE - one-part CreBox Short (35-45 s).

Put this file in ~/roblox-remotion/stories/shadow_double.py, then:
    crebox stories/shadow_double.py --stills
    crebox stories/shadow_double.py --skip-tts --render
"""
import math

from shorts.scene import FPS, HALF, OFF, close_up, face, hold, kf, medium, shot, split_shots, wide  # noqa: F401

TITLE = "YOUR SHADOW STEALS YOUR LIFE"

# 1. SCRIPT ------------------------------------------------------------------
BEATS = [
    {"id": "b1", "text": "In this town, once in your life, your shadow becomes your doppelganger for three days.", "pause": 0.08},
    {"id": "b2", "text": "If nobody notices, on night three it takes your place and kills everyone you love.", "pause": 0.10},
    {"id": "b3", "text": "Day one. My shadow woke up before me.", "pause": 0.08},
    {"id": "b4", "text": "It had my face, my voice, my hoodie.", "pause": 0.08},
    {"id": "b5", "text": "At breakfast, my mom hugged it, not me.", "pause": 0.08},
    {"id": "b6", "text": "I yelled it was fake. Everyone laughed.", "pause": 0.08},
    {"id": "b7", "text": "Day two. My best friend didn't believe me either.", "pause": 0.08},
    {"id": "b8", "text": "Day three. It counted down on its fingers.", "pause": 0.10},
    {"id": "b9", "text": "At midnight, my family waited in the living room.", "pause": 0.12},
    {"id": "b10", "text": "Then my sister noticed the darkness crawling at its feet.", "pause": 0.22},
    {"id": "w1", "text": "THAT'S!", "voice": "af_bella", "shout": True, "pause": 0.12},
    {"id": "w2", "text": "NOT!", "voice": "af_bella", "shout": True, "pause": 0.12},
    {"id": "w3", "text": "HIM!", "voice": "af_bella", "shout": True, "pause": 0.18},
    {"id": "b11", "text": "The fake screamed and melted into the floor.", "pause": 0.10},
    {"id": "b12", "text": "My family was safe. But in this town, it happens once in your life.", "pause": 0.14},
    {"id": "b13", "text": "And tonight, my little sister's shadow stood up.", "pause": 0.30},
]

# 2. MUSIC + SFX ---------------------------------------------------------------
MUSIC = {
    "file": "music/fallen-down.mp3",
    "under_voice": 0.022,
    "gaps": 0.05,
    "dropouts": [("b10+0.4", "w3.end")],
}

SFX = [
    ("b1", "whoosh"),
    ("b2+2.6", "bell_low"),
    ("b3+0.5", "swish"),
    ("b4+0.9", "pop", {"f": 640}),
    ("b5+0.8", "pop", {"f": 760}),
    ("b6+1.3", "laugh"),
    ("b7+1.5", "sad"),
    ("b8+1.4", "bell_low"),
    ("b9+1.0", "pop", {"f": 300}),
    ("b9+1.9", "pop", {"f": 300}),
    ("b10", "riser", {"dur": 2.4}),
    ("w1", "impact"),
    ("w2", "impact"),
    ("w3", "reveal"),
    ("b11+1.0", "pop_down"),
    ("b12+0.4", "sparkle"),
    ("b13+1.3", "twist"),
]

# 3. CAST ------------------------------------------------------------------------
HERO = {
    "extends": "kid_boy", "skin": "light",
    "hair": {"style": "messyFringe", "color": "lightBrown"},
    "top": {"style": "hoodie", "color": "royal", "secondary": "white", "sleeves": "long"},
    "bottom": {"style": "jeans", "color": "denim"},
    "shoes": {"style": "sneakers", "color": "white", "sole": "white"},
}
SISTER = {
    "extends": "kid_girl",
    "hair": {"style": "pigtails", "color": "black"},
    "top": {"style": "tshirt", "color": "pink", "secondary": "white"},
    "bottom": {"style": "skirt", "color": "denim"},
    "scale": 0.8,
}
CAST = {
    "hero": HERO,
    # same face, but dressed in shadow colours so viewers can tell the two apart
    "double": {**HERO, "hair": {"style": "messyFringe", "color": "black"},
               "top": {"style": "hoodie", "color": "charcoal", "secondary": "black", "sleeves": "long"},
               "bottom": {"style": "jeans", "color": "darkDenim"},
               "shoes": {"style": "sneakers", "color": "black", "sole": "charcoal"}},
    "mom": {"extends": "real_mom", "hair": {"style": "ponytail", "color": "brown"}},
    "friend": {"extends": "schoolboy", "skin": "tan", "hair": {"style": "curly", "color": "brown"}},
    "sister": SISTER,
    "sister_shadow": {**SISTER, "hair": {"style": "pigtails", "color": "black"},
                      "top": {"style": "tshirt", "color": "charcoal", "secondary": "black"},
                      "bottom": {"style": "skirt", "color": "black"},
                      "shoes": {"style": "sneakers", "color": "black", "sole": "charcoal"}},
}


def toward(src, dst, k=0.45):
    """3/4 turn toward dst (k of the full turn) so close-ups still show the face."""
    return face(src, dst) * k


def cov(a, b, makers, target=2.5, longest=3.3):
    """Fill [a, b) with 2-3 s cuts, never longer than `longest` seconds (the build fails shots > 3.5 s)."""
    n = max(1, math.ceil((b - a) / (longest * FPS)), round((b - a) / (target * FPS)))
    return split_shots(a, b, [makers[i % len(makers)] for i in range(n)])


# 4. SCENES ------------------------------------------------------------------------
def scenes(T):
    B, E, END = T.B, T.E, T.END
    S_RULE, S_BED, S_KIT = B["b2"] - 1, B["b3"] - 1, B["b5"] - 1
    S_HALL, S_NIGHT, S_LIVE = B["b7"] - 1, B["b8"] - 1, B["b9"] - 1
    S_FIN = B["b13"] - 1
    out = []

    # A. HOOK - aerial town at night (b1 is long, so two aerial cuts) -------------
    mid = S_RULE // 2
    out.append({
        "id": "hook", "location": "town_overview", "isNight": True, "startFrame": 0, "endFrame": S_RULE,
        "cameraShots": [
            shot(0, mid, [-10, 62, 74], [-2, 46, 56], [8, 0, -6], [6, 2, -8], 55),
            shot(mid, S_RULE, [34, 54, 62], [18, 38, 46], [8, 0, -6], [4, 2, -8], 55),
        ],
        "characters": {},
    })

    # B. RULE - hero with a living shadow puddle at his feet ----------------------
    H = [-2, 0, 0.5]
    out.append({
        "id": "rule", "location": "street", "isNight": True, "startFrame": S_RULE, "endFrame": S_BED,
        "cameraShots": cov(S_RULE, S_BED, [lambda a, b: medium(a, b, H), lambda a, b: close_up(a, b, H, shake=0.04)]),
        "characters": {
            "hero": [kf(S_RULE, H, 0, "idle", "deadpan", "creepy_shadow"),
                     kf(B["b2"] + int(2.4 * FPS), H, 0, "idle", "shocked", "creepy_shadow"),
                     kf(S_BED, H, 0, "idle", "shocked", "creepy_shadow")],
        },
    })

    # C. BEDROOM (day 1) - the double is already awake -----------------------------
    HP, DP = [-3, 0, 2.5], [3, 0, 2.5]
    out.append({
        "id": "bedroom", "location": "bedroom", "variant": "blue", "startFrame": S_BED, "endFrame": S_KIT,
        "cameraShots": cov(S_BED, S_KIT, [
            lambda a, b: wide(a, b, (0, 0, 1)),
            lambda a, b: close_up(a, b, DP, side=1.5),
            lambda a, b: close_up(a, b, HP, side=-1.5),
        ]),
        "characters": {
            "hero": [kf(S_BED, HP, toward(HP, DP), "idle", "shocked"), kf(S_KIT, HP, toward(HP, DP), "idle", "shocked")],
            "double": [kf(S_BED, DP, toward(DP, HP), "idle", "smile"), kf(B["b4"], DP, toward(DP, HP), "talk", "cool"),
                       kf(S_KIT, DP, toward(DP, HP), "talk", "cool")],
        },
    })

    # D. KITCHEN (day 1) - mom prefers the fake ------------------------------------
    KH, KM, KD = [-5, 0, 2.5], [0, 0, 1.0], [5, 0, 2.5]
    out.append({
        "id": "kitchen", "location": "kitchen", "variant": "blue", "startFrame": S_KIT, "endFrame": S_HALL,
        "cameraShots": cov(S_KIT, S_HALL, [
            lambda a, b: wide(a, b, (0, 0, 2), dist=23, height=8, fov=60, push=0.8),
            lambda a, b: close_up(a, b, KM),
            lambda a, b: close_up(a, b, KH, side=1.5),
        ]),
        "characters": {
            "hero": [kf(S_KIT, KH, toward(KH, KM), "idle", "sad"), kf(B["b6"], KH, toward(KH, KD, 0.6), "point", "angry"),
                     kf(S_HALL, KH, toward(KH, KD, 0.6), "point", "angry")],
            "mom": [kf(S_KIT, KM, toward(KM, KD), "idle", "smile"), kf(B["b6"], KM, toward(KM, KH), "idle", "laugh"),
                    kf(S_HALL, KM, toward(KM, KH), "idle", "laugh")],
            "double": [kf(S_KIT, KD, toward(KD, KM), "wave", "smile"), kf(B["b6"], KD, toward(KD, KH), "idle", "laugh"),
                       kf(S_HALL, KD, toward(KD, KH), "idle", "laugh")],
        },
    })

    # E. HALLWAY (day 2) - the best friend laughs it off ----------------------------
    FH, FF = [-3, 0, 1.5], [2.5, 0, 1.5]
    laugh_f = B["b7"] + int(0.45 * (E["b7"] - B["b7"]))
    out.append({
        "id": "hallway", "location": "hallway", "startFrame": S_HALL, "endFrame": S_NIGHT,
        "cameraShots": cov(S_HALL, S_NIGHT, [
            lambda a, b: wide(a, b, (0, 0, 1)),
            lambda a, b: close_up(a, b, FF),
            lambda a, b: close_up(a, b, FH, side=1.2),
        ]),
        "characters": {
            "hero": [kf(S_HALL, FH, toward(FH, FF, 0.6), "point", "panic"), kf(S_NIGHT, FH, toward(FH, FF, 0.6), "point", "panic")],
            "friend": [kf(S_HALL, FF, toward(FF, FH), "idle", "smile"), kf(laugh_f, FF, toward(FF, FH), "idle", "smile"),
                       kf(laugh_f + 4, FF, toward(FF, FH), "idle", "laugh"), kf(S_NIGHT, FF, toward(FF, FH), "idle", "laugh")],
        },
    })

    # F. BEDROOM NIGHT (day 3) - the countdown --------------------------------------
    NH, ND = [-4, 0, 2.5], [3, 0, 2.5]
    out.append({
        "id": "countdown", "location": "bedroom", "variant": "blue", "isNight": True,
        "startFrame": S_NIGHT, "endFrame": S_LIVE,
        "cameraShots": cov(S_NIGHT, S_LIVE, [
            lambda a, b: close_up(a, b, ND, side=1.2, shake=0.05),
            lambda a, b: wide(a, b, (0, 0, 1)),
            lambda a, b: close_up(a, b, NH, side=-1.2),
        ]),
        "characters": {
            "hero": [kf(S_NIGHT, NH, toward(NH, ND), "idle", "panic"), kf(S_LIVE, NH, toward(NH, ND), "idle", "panic")],
            "double": [kf(S_NIGHT, ND, toward(ND, NH, 0.4), "point", "cool"), kf(S_LIVE, ND, toward(ND, NH, 0.4), "point", "cool")],
        },
    })

    # G. LIVING ROOM NIGHT - family waits, sister spots the shadow, the fake melts ---
    LM, LS, LH, LD = [-5, 0, 0.5], [5, 0, 0.5], [-2.5, 0, 4.5], [2.5, 0, 4.5]
    X = B["w1"] - int(1.5 * FPS)                 # cut to the sister before the shouts
    # back to wide while the fake melts (kept >= 1 s after the shouts and >= 1 s before b12, whatever the voice timing)
    Y = max(B["w3"] + 18, min(B["b11"] + int(0.6 * FPS), B["b12"] - 18))
    M0 = Y + 2                                   # fake drops while the wide shot shows it
    M1 = B["b12"] - 2                            # fake is gone just before b12
    wide_l = lambda a, b: wide(a, b, (0, 0, 2.5), dist=23, height=8, fov=60, push=0.8)
    shots = cov(S_LIVE, B["b10"], [wide_l, lambda a, b: close_up(a, b, LH, side=-1.2)])
    shots += [
        # low angle on the double's feet where the darkness crawls
        shot(B["b10"], X, [2.5, 3.2, 14.5], [2.5, 3.0, 13.3], [2.5, 1.4, 4.5], [2.5, 1.4, 4.5], 50),
        close_up(X, B["w3"], LS, scale=0.8, shake=0.06),
        close_up(B["w3"], Y, LD, shake=0.1),
        wide_l(Y, B["b12"]),
    ]
    shots += cov(B["b12"], S_FIN, [lambda a, b: close_up(a, b, LM, side=1.0), wide_l,
                                   lambda a, b: close_up(a, b, LS, scale=0.8, side=-1.0)])
    out.append({
        "id": "living", "location": "living_room", "variant": "blue", "isNight": True,
        "startFrame": S_LIVE, "endFrame": S_FIN,
        "cameraShots": shots,
        "characters": {
            "mom": [kf(S_LIVE, LM, 0, "idle", "smile"), kf(B["w1"], LM, 0, "idle", "shocked"),
                    kf(B["b12"], LM, 0, "idle", "smile"), kf(S_FIN, LM, 0, "idle", "smile")],
            "sister": [kf(S_LIVE, LS, 0, "idle", "smile"), kf(B["b10"], LS, toward(LS, LD, 0.6), "idle", "shocked"),
                       kf(B["w1"], LS, toward(LS, LD, 0.6), "point", "angry"), kf(M0, LS, toward(LS, LD, 0.6), "point", "angry"),
                       kf(B["b12"], LS, 0, "idle", "smile"), kf(S_FIN, LS, 0, "idle", "smile")],
            "hero": [kf(S_LIVE, LH, face(LH, LD), "idle", "panic"), kf(B["w3"], LH, face(LH, LD), "idle", "shocked"),
                     kf(B["b12"], LH, 0, "idle", "smile"), kf(S_FIN, LH, 0, "idle", "smile")],
            "double": [kf(S_LIVE, LD, 0, "idle", "smile"), kf(B["b10"], LD, 0, "idle", "smile", "creepy_shadow"),
                       kf(B["w3"], LD, 0, "idle", "panic", "creepy_shadow"),
                       kf(M0, LD, 0, "knocked", "panic", "creepy_shadow"),
                       kf(M1, LD, 0, "knocked", "panic", "creepy_shadow"), kf(M1 + 1, OFF, 0, "idle", "panic")],
        },
    })

    # H. SISTER'S ROOM - the twist: her own shadow stands up ------------------------
    SP, SH = [-2.0, 0, 2.5], [2.0, 0, 2.5]
    UP = B["b13"] + int(1.2 * FPS)
    out.append({
        "id": "twist", "location": "bedroom", "variant": "blue", "isNight": True,
        "startFrame": S_FIN, "endFrame": END,
        "cameraShots": [
            close_up(S_FIN, UP, SP, scale=0.8),
            wide(UP, END, (0, 0, 2.5), dist=16, height=6.0, fov=52, push=1.5),
        ],
        "characters": {
            "sister": [kf(S_FIN, SP, 0, "idle", "smile", "creepy_shadow"), kf(UP, SP, 0, "idle", "smile", "creepy_shadow"),
                       kf(UP + 4, SP, toward(SP, SH, 0.6), "idle", "shocked", "creepy_shadow"),
                       kf(END, SP, toward(SP, SH, 0.6), "idle", "shocked", "creepy_shadow")],
            "sister_shadow": [kf(S_FIN, OFF, 0, "idle", "cool"), kf(UP - 1, OFF, 0, "idle", "cool"),
                              kf(UP, SH, toward(SH, SP, 0.6), "idle", "cool"), kf(END, SH, toward(SH, SP, 0.6), "idle", "cool")],
        },
    })
    return out
