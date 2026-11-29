"""THE WHITE CRIME | PICKLES — Full Roblox 3D Comedy Episode in Blackville."""
import math
from shorts.scene import (
    HALF, OFF, cover, dutch_close, doorway_peek, face, floor_pov,
    hold, kf, low_angle, obj, over_shoulder, shot, split_shots, worms_eye, world,
)

TITLE = "THE WHITE CRIME | PICKLES"
OUTPUT_PATH = "out/the_white_crime.mp4"
HIDE_CAPTIONS = False
END_CARD_TEXT = "THE END!"

AUDIO = "public/audio/the_white_crime.mp3"

BEATS = [
    # SCENE 1: Blackville Intro & Rules
    {"id": "b01", "text": "In this town, everyone is black.", "audio": (AUDIO, 0.20, 2.30), "pause": 0.06},
    {"id": "b02", "text": "Dr. Mayor Black controls everything, and he has one very strange rule: being white is illegal.", "audio": (AUDIO, 2.35, 6.00), "pause": 0.06},
    {"id": "b03", "text": "White clothes are banned. Vanilla ice cream is suspicious.", "audio": (AUDIO, 6.05, 10.65), "pause": 0.06},
    {"id": "b04", "text": "White chocolate is a national security threat.", "audio": (AUDIO, 10.75, 12.90), "pause": 0.06},
    {"id": "b05", "text": "And if you say the word snow, you might disappear forever.", "audio": (AUDIO, 12.95, 15.85), "pause": 0.18},

    # SCENE 2: Pickles Enters Blackville
    {"id": "b06", "text": "One day, Pickles walks into the town wearing a completely white outfit.", "audio": (AUDIO, 16.35, 19.30), "pause": 0.08},
    {"id": "b07", "text": "Everyone stops and stares at him.", "audio": (AUDIO, 19.40, 20.90), "pause": 0.08},
    {"id": "b08", "text": "A little kid points at him and screams, MOM! THE MILK MAN IS HERE!", "audio": (AUDIO, 21.10, 24.15), "pause": 0.08},
    {"id": "b09", "text": "Within seconds, the police surround Pickles.", "audio": (AUDIO, 24.40, 26.55), "pause": 0.12},

    # SCENE 3: Police Arrest
    {"id": "b10", "text": "FREEZE! YOU'RE TOO WHITE TO BE OUTSIDE!", "audio": (AUDIO, 27.05, 30.15), "shout": True, "pause": 0.08},
    {"id": "b11", "text": "Pickles raises his hands and says, Bro, I just came here to buy a sandwich.", "audio": (AUDIO, 30.45, 32.45), "pause": 0.12},
    {"id": "b12", "text": "The police take him straight to Mayor Black.", "audio": (AUDIO, 33.00, 34.85), "pause": 0.12},

    # SCENE 4: Mayor Black & Pickles Confrontation
    {"id": "b13", "text": "Mayor Black looks at Pickles and laughs.", "audio": (AUDIO, 35.10, 37.05), "pause": 0.08},
    {"id": "b14", "text": "You look like a walking piece of toothpaste!", "audio": (AUDIO, 37.45, 40.55), "pause": 0.08},
    {"id": "b15", "text": "Pickles replies, At least I don't look like an expired chocolate bar.", "audio": (AUDIO, 40.95, 43.90), "pause": 0.10},
    {"id": "b16", "text": "HOW DARE YOU INSULT MY COLOR!", "audio": (AUDIO, 44.65, 46.75), "shout": True, "pause": 0.12},
    {"id": "b17", "text": "Pickles replies, Bro, you made being white illegal. Even your country's name sounds like a crayon box!", "audio": (AUDIO, 47.50, 53.00), "pause": 0.10},
    {"id": "b18", "text": "Mayor Black gets furious. He slams his desk and sentences Pickles to 100 years of community service painting every wall black.", "audio": (AUDIO, 53.40, 60.75), "pause": 0.15},

    # SCENE 5: Giant White Flag
    {"id": "b19", "text": "Suddenly, Pickles pulls out a giant white flag. NOOO! PUT THAT THING AWAY!", "audio": (AUDIO, 61.30, 65.85), "pause": 0.10},
    {"id": "b20", "text": "Pickles shouts, IF WHITE IS SO DANGEROUS, WHY ARE YOU ALL SCARED OF A PIECE OF CLOTH?", "audio": (AUDIO, 66.25, 70.95), "pause": 0.15},

    # SCENE 6: Revolution
    {"id": "b21", "text": "The citizens look at each other and realize how stupid these laws are.", "audio": (AUDIO, 71.40, 74.30), "pause": 0.08},
    {"id": "b22", "text": "One by one, they start removing their black paint.", "audio": (AUDIO, 74.60, 76.85), "pause": 0.08},
    {"id": "b23", "text": "Soon, everyone begins wearing whatever colors they want.", "audio": (AUDIO, 77.05, 79.95), "pause": 0.12},

    # SCENE 7: Mayor Banana Peel & Arrest
    {"id": "b24", "text": "Meanwhile, Mayor Black slips on a white banana peel and falls flat on his face. The police arrest him for being too dramatic.", "audio": (AUDIO, 80.35, 85.75), "pause": 0.10},
    {"id": "b25", "text": "And just like that, Pickles becomes the new mayor of the town!", "audio": (AUDIO, 85.95, 88.95), "pause": 0.12},

    # SCENE 8: New Laws
    {"id": "b26", "text": "Pickles introduces three new laws. Everyone can wear any color they want! Vanilla ice cream is free for everyone!", "audio": (AUDIO, 89.30, 95.05), "pause": 0.08},
    {"id": "b27", "text": "And the old mayor must wear a pink unicorn costume every Monday!", "audio": (AUDIO, 95.10, 98.40), "pause": 0.08},
    {"id": "b28", "text": "The citizens celebrate their freedom.", "audio": (AUDIO, 98.65, 100.40), "pause": 0.15},

    # SCENE 9: Final Underwear Joke
    {"id": "b29", "text": "And that's how Pickles ended racism in this town.", "audio": (AUDIO, 100.70, 102.95), "pause": 0.12},
    {"id": "b30", "text": "Well... almost. Because the next morning, someone reports Pickles for wearing white underwear.", "audio": (AUDIO, 103.35, 107.95), "pause": 0.15},
    {"id": "b31", "text": "THE END!", "audio": (AUDIO, 108.35, 109.40), "shout": True, "pause": 0.25},
]

MUSIC = {
    "file": "music/fallen-down.mp3",
    "under_voice": 0.020,
    "gaps": 0.045,
    "dropouts": [("b18.end-0.4", "b19+0.4"), ("b29.end", "b30+0.6")],
    "fade_out": 0.8,
}

SFX = [
    ("b01", "whoosh"),
    ("b03+0.5", "pop", {"f": 560}),
    ("b04+0.4", "bell_low"),
    ("b06", "whoosh"),
    ("b08+1.2", "pop", {"f": 720}),
    ("b10", "impact"),
    ("b13+0.8", "laugh"),
    ("b16", "impact"),
    ("b18+2.2", "thud"),
    ("b19+0.8", "riser", {"dur": 1.0}),
    ("b20", "reveal"),
    ("b22+0.5", "sparkle"),
    ("b24+1.5", "thud"),
    ("b25+0.5", "reveal"),
    ("b26+2.5", "sparkle"),
    ("b27+1.5", "laugh"),
    ("b30+1.5", "twist"),
    ("b31", "impact"),
]

# Blackville Skin Constant (natural rich dark-brown so eyes, mouth & expressions stay clearly visible)
BLACK_SKIN = "#6B4226"

CAST = {
    # Pickles: EXACT original face, hair, freckles, proportions — ONLY outfit changed to completely WHITE
    "pickles": {
        "extends": "pickles",
        "top": {"style": "jacket", "color": "white", "secondary": "white", "sleeves": "long"},
        "bottom": {"style": "jeans", "color": "white"},
        "shoes": {"style": "sneakers", "color": "white", "sole": "white"},
    },
    "pickles_mayor": {
        "extends": "pickles",
        "top": {"style": "jacket", "color": "white", "secondary": "white", "sleeves": "long"},
        "bottom": {"style": "jeans", "color": "white"},
        "shoes": {"style": "sneakers", "color": "white", "sole": "white"},
        "accessories": ["crown"],
    },
    # Mayor Black
    "mayor_black": {
        "skin": BLACK_SKIN,
        "hair": {"style": "slickBack", "color": "black"},
        "top": {"style": "suit", "color": "black", "secondary": "charcoal"},
        "bottom": {"style": "pants", "color": "black"},
        "shoes": {"style": "formal", "color": "black"},
        "facialHair": "mustache",
        "facialHairColor": "black",
        "accessories": ["crown"],
    },
    "mayor_unicorn": {
        "skin": BLACK_SKIN,
        "hair": {"style": "slickBack", "color": "pink"},
        "top": {"style": "hoodie", "color": "pink", "secondary": "white"},
        "bottom": {"style": "pants", "color": "pink"},
        "shoes": {"style": "sneakers", "color": "pink", "sole": "white"},
        "facialHair": "mustache",
        "facialHairColor": "black",
        "accessories": [{"type": "crown", "color": "pink"}],
    },
    # Police Officers (all black skin at start)
    "cop1": {
        "skin": BLACK_SKIN,
        "hair": {"style": "buzz", "color": "black"},
        "top": {"style": "uniform", "color": "navy", "secondary": "black"},
        "bottom": {"style": "pants", "color": "navy"},
        "shoes": {"style": "boots", "color": "black"},
        "accessories": [{"type": "cap", "color": "navy", "secondary": "yellow"}],
    },
    "cop2": {
        "skin": BLACK_SKIN,
        "hair": {"style": "sidePart", "color": "black"},
        "top": {"style": "uniform", "color": "navy", "secondary": "black"},
        "bottom": {"style": "pants", "color": "navy"},
        "shoes": {"style": "boots", "color": "black"},
        "accessories": [{"type": "cap", "color": "navy", "secondary": "yellow"}],
    },
    "cop3": {
        "skin": BLACK_SKIN,
        "hair": {"style": "buzz", "color": "black"},
        "top": {"style": "uniform", "color": "navy", "secondary": "black"},
        "bottom": {"style": "pants", "color": "navy"},
        "shoes": {"style": "boots", "color": "black"},
        "accessories": [{"type": "cap", "color": "navy", "secondary": "yellow"}],
    },
    # Blackville Citizens (completely black skin & dark clothes initially)
    "mom": {
        "skin": BLACK_SKIN,
        "hair": {"style": "ponytail", "color": "black"},
        "top": {"style": "blouse", "color": "charcoal", "secondary": "black"},
        "bottom": {"style": "skirt", "color": "black"},
        "shoes": {"style": "formal", "color": "black"},
    },
    "kid": {
        "skin": BLACK_SKIN,
        "hair": {"style": "messyFringe", "color": "black"},
        "top": {"style": "tshirt", "color": "charcoal", "secondary": "black"},
        "bottom": {"style": "shorts", "color": "black"},
        "shoes": {"style": "sneakers", "color": "black"},
        "scale": 0.72,
    },
    "cit1": {
        "skin": BLACK_SKIN,
        "hair": {"style": "fluffySwept", "color": "black"},
        "top": {"style": "hoodie", "color": "black", "secondary": "charcoal"},
        "bottom": {"style": "pants", "color": "charcoal"},
        "shoes": {"style": "sneakers", "color": "black"},
    },
    "cit2": {
        "skin": BLACK_SKIN,
        "hair": {"style": "bob", "color": "black"},
        "top": {"style": "sweater", "color": "charcoal", "secondary": "black"},
        "bottom": {"style": "jeans", "color": "black"},
        "shoes": {"style": "sneakers", "color": "black"},
    },
    "cit3": {
        "skin": BLACK_SKIN,
        "hair": {"style": "curly", "color": "black"},
        "top": {"style": "polo", "color": "black", "secondary": "charcoal"},
        "bottom": {"style": "pants", "color": "black"},
        "shoes": {"style": "sneakers", "color": "charcoal"},
    },
    "cit4": {
        "skin": BLACK_SKIN,
        "hair": {"style": "wavyLong", "color": "black"},
        "top": {"style": "jacket", "color": "charcoal", "secondary": "black"},
        "bottom": {"style": "jeans", "color": "black"},
        "shoes": {"style": "boots", "color": "black"},
    },
    # Liberated Citizens (natural skin tones + colorful clothes after removing paint)
    "mom_free": {
        "skin": "tan",
        "hair": {"style": "ponytail", "color": "brown"},
        "top": {"style": "blouse", "color": "pink", "secondary": "white"},
        "bottom": {"style": "skirt", "color": "purple"},
        "shoes": {"style": "formal", "color": "pink"},
    },
    "kid_free": {
        "skin": "tan",
        "hair": {"style": "messyFringe", "color": "darkBrown"},
        "top": {"style": "tshirt", "color": "yellow", "secondary": "red"},
        "bottom": {"style": "shorts", "color": "blue"},
        "shoes": {"style": "sneakers", "color": "red"},
        "scale": 0.72,
    },
    "cit1_free": {
        "skin": "light",
        "hair": {"style": "fluffySwept", "color": "blonde"},
        "top": {"style": "hoodie", "color": "sky", "secondary": "white"},
        "bottom": {"style": "jeans", "color": "denim"},
        "shoes": {"style": "sneakers", "color": "white"},
    },
    "cit2_free": {
        "skin": "brown",
        "hair": {"style": "bob", "color": "auburn"},
        "top": {"style": "sweater", "color": "red", "secondary": "yellow"},
        "bottom": {"style": "jeans", "color": "darkDenim"},
        "shoes": {"style": "sneakers", "color": "orange"},
    },
    "cit3_free": {
        "skin": "medium",
        "hair": {"style": "curly", "color": "ginger"},
        "top": {"style": "polo", "color": "lime", "secondary": "white"},
        "bottom": {"style": "pants", "color": "khaki"},
        "shoes": {"style": "sneakers", "color": "green"},
    },
    "cit4_free": {
        "skin": "fair",
        "hair": {"style": "wavyLong", "color": "goldenBlonde"},
        "top": {"style": "jacket", "color": "purple", "secondary": "pink"},
        "bottom": {"style": "jeans", "color": "denim"},
        "shoes": {"style": "boots", "color": "lavender"},
    },
}


def scenes(T):
    S2 = T.B["b06"]
    S3 = T.B["b10"]
    S4 = T.B["b13"]
    S5 = T.B["b19"]
    S6 = T.B["b21"]
    S7 = T.B["b24"]
    S8 = T.B["b26"]
    S9 = T.B["b29"]

    # ------------------------------------------------------------------
    # SCENE 1: Blackville Intro & Absurd Rules (0 -> S2)
    # ------------------------------------------------------------------
    b02, b03, b04, b05 = T.B["b02"], T.B["b03"], T.B["b04"], T.B["b05"]
    s1_cams = (
        split_shots(0, b02, [
            lambda a, b: shot(a, b, [0, 72, 132], [0, 52, 96], [0, 8, -18], [0, 6, -12], 52),
        ])
        + split_shots(b02, b03, [
            lambda a, b: worms_eye(a, b, [0, 0, 22], dist=11.0, side=2.0),
            lambda a, b: over_shoulder(a, b, [-10.5, 0.24, 28], [0, 0, 22], side=5.8, back=7.0),
        ])
        + split_shots(b03, b04, [
            lambda a, b: low_angle(a, b, [4.0, 0, 24], dist=13.0, side=-2.0),
            lambda a, b: doorway_peek(a, b, [-4.0, 0, 32], [6.5, 0, 24], side=5.0, back=7.0),
        ])
        + split_shots(b04, b05, [
            lambda a, b: low_angle(a, b, [-6.5, 0, 24], dist=13.5, side=-2.0),
        ])
        + split_shots(b05, S2, [
            lambda a, b: dutch_close(a, b, [-10.5, 0.24, 28], dist=10.5, side=-6.5, tilt_deg=-7.0),
        ])
    )

    s1_props = world(
        objects=[
            # Display pedestal in plaza for banned white items
            obj("box", [6.5, 0.8, 24.0], "#1E293B", [2.4, 1.6, 2.4], appear_frame=b03),
            # Vanilla Ice Cream Cone (banned!)
            obj("cylinder", [6.5, 2.0, 24.0], "#D97706", [0.5, 0.9, 0.5], appear_frame=b03),
            obj("sphere", [6.5, 2.7, 24.0], "#FFFBEB", [0.9, 0.9, 0.9], appear_frame=b03),
            # White Chocolate Bar (national security threat!)
            obj("box", [-6.5, 0.8, 24.0], "#1E293B", [2.4, 1.6, 2.4], appear_frame=b04),
            obj("box", [-6.5, 1.85, 24.0], "#FEFCE8", [1.6, 0.35, 1.0], appear_frame=b04),
        ]
    )

    s1_labels = [
        {"text": "NO WHITE!", "pos": [0.0, 7.2, 22.0], "color": "#EF4444", "scale": 1.3},
        {"text": "BANNED", "pos": [6.5, 4.6, 24.0], "color": "#FDE047", "scale": 0.9},
    ]

    s1_chars = {
        "mayor_black": [
            kf(0, [0, 0, 22], 0, "idle", "angry"),
            kf(b02, [0, 0, 22], 0, "talk", "angry", bubble="NO WHITE!"),
            kf(b03, [0, 0, 22], face([0, 0, 22], [6.5, 0, 24]), "point", "angry"),
            kf(b04, [0, 0, 22], face([0, 0, 22], [-6.5, 0, 24]), "head_shake", "angry"),
            kf(S2 - 1, [0, 0, 22], 0, "idle", "angry"),
        ],
        "mom": [
            kf(0, [-10.5, 0.24, 28], face([-10.5, 0.24, 28], [0, 0, 22]), "idle", "sad"),
            kf(b05, [-10.5, 0.24, 28], 0, "peek", "panic", prop="sweat_drop", bubble="Shh!"),
            kf(S2 - 1, [-10.5, 0.24, 28], 0, "idle", "panic"),
        ],
        "kid": [
            kf(0, [-10.5, 0.24, 33], face([-10.5, 0.24, 33], [0, 0, 22]), "idle", "sad"),
            kf(b05, [-10.5, 0.24, 33], 0, "nod", "panic"),
            kf(S2 - 1, [-10.5, 0.24, 33], 0, "idle", "panic"),
        ],
        "cit1": [
            kf(0, [10.5, 0.24, 28], face([10.5, 0.24, 28], [0, 0, 22]), "talk", "deadpan"),
            kf(b05, [10.5, 0.24, 28], 0, "idle", "panic", prop="sweat_drop"),
            kf(S2 - 1, [10.5, 0.24, 28], 0, "idle", "panic"),
        ],
        "cit2": [
            kf(0, [10.5, 0.24, 33], face([10.5, 0.24, 33], [10.5, 0.24, 28]), "talk", "deadpan"),
            kf(b05, [10.5, 0.24, 33], 0, "idle", "panic"),
            kf(S2 - 1, [10.5, 0.24, 33], 0, "idle", "panic"),
        ],
    }

    # ------------------------------------------------------------------
    # SCENE 2: Pickles Enters Blackville (S2 -> S3)
    # ------------------------------------------------------------------
    b07, b08, b09 = T.B["b07"], T.B["b08"], T.B["b09"]
    s2_cams = (
        split_shots(S2, b07, [
            lambda a, b: shot(a, b, [10, 14.5, 58], [8, 13.5, 52], [0, 5.2, 34], [0, 5.2, 26], 60),
        ])
        + split_shots(b07, b09, [
            lambda a, b: doorway_peek(a, b, [-9.5, 0.24, 27], [0, 0, 28], side=7.2, back=8.5),
            lambda a, b: dutch_close(a, b, [-9.5, 0.24, 32], dist=9.5, side=-1.5, tilt_deg=7.5),
        ])
        + split_shots(b09, S3, [
            lambda a, b: worms_eye(a, b, [0, 0, 28], dist=14.0, side=3.0),
        ])
    )

    s2_chars = {
        "pickles": [
            kf(S2, [0, 0, 44], math.pi, "walk", "smile"),
            kf(b07, [0, 0, 28], math.pi, "idle", "smile"),
            kf(b08, [0, 0, 28], face([0, 0, 28], [-9.5, 0.24, 32]), "idle", "shocked", prop="sweat_drop"),
            kf(b09, [0, 0, 28], 0, "idle", "panic", prop="sweat_drop"),
            kf(S3 - 1, [0, 0, 28], 0, "idle", "panic"),
        ],
        "mom": [
            kf(S2, [-9.5, 0.24, 27], 0, "walk", "deadpan"),
            kf(b07, [-9.5, 0.24, 27], face([-9.5, 0.24, 27], [0, 0, 28]), "peek", "shocked"),
            kf(S3 - 1, [-9.5, 0.24, 27], face([-9.5, 0.24, 27], [0, 0, 28]), "idle", "shocked"),
        ],
        "kid": [
            kf(S2, [-9.5, 0.24, 32], math.pi, "walk", "smile"),
            kf(b07, [-9.5, 0.24, 32], face([-9.5, 0.24, 32], [0, 0, 28]), "idle", "shocked"),
            kf(b08, [-9.5, 0.24, 32], face([-9.5, 0.24, 32], [0, 0, 28]), "point", "panic", bubble="MILK MAN?!"),
            kf(S3 - 1, [-9.5, 0.24, 32], face([-9.5, 0.24, 32], [0, 0, 28]), "point", "shocked"),
        ],
        "cit1": [
            kf(S2, [9.5, 0.24, 26], 0, "walk", "deadpan"),
            kf(b07, [9.5, 0.24, 26], face([9.5, 0.24, 26], [0, 0, 28]), "point", "shocked", prop="phone"),
            kf(S3 - 1, [9.5, 0.24, 26], face([9.5, 0.24, 26], [0, 0, 28]), "idle", "shocked", prop="phone"),
        ],
        "cit2": [
            kf(S2, [9.5, 0.24, 32], math.pi, "talk", "deadpan"),
            kf(b07, [9.5, 0.24, 32], face([9.5, 0.24, 32], [0, 0, 28]), "idle", "shocked"),
            kf(S3 - 1, [9.5, 0.24, 32], face([9.5, 0.24, 32], [0, 0, 28]), "idle", "shocked"),
        ],
        "cop1": [
            kf(S2, [-5.0, 0, 12], 0, "idle", "deadpan"),
            kf(b09, [-5.0, 0, 12], 0, "sprint", "angry"),
            kf(S3 - 1, [-5.0, 0, 25], face([-5.0, 0, 25], [0, 0, 28]), "point", "angry"),
        ],
        "cop2": [
            kf(S2, [5.0, 0, 12], 0, "idle", "deadpan"),
            kf(b09, [5.0, 0, 12], 0, "sprint", "angry"),
            kf(S3 - 1, [5.0, 0, 25], face([5.0, 0, 25], [0, 0, 28]), "idle", "angry"),
        ],
        "cop3": [
            kf(S2, [0, 0, 10], 0, "idle", "deadpan"),
            kf(b09, [0, 0, 10], 0, "sprint", "angry"),
            kf(S3 - 1, [0, 0, 22], 0, "idle", "angry"),
        ],
    }

    # ------------------------------------------------------------------
    # SCENE 3: Police Freeze & Escort to Mayor Black (S3 -> S4)
    # ------------------------------------------------------------------
    b11, b12 = T.B["b11"], T.B["b12"]
    s3_cams = (
        split_shots(S3, b11, [
            lambda a, b: dutch_close(a, b, [0, 0, 28], dist=11.0, side=2.0, tilt_deg=8.0, shake=0.07),
        ])
        + split_shots(b11, b12, [
            lambda a, b: low_angle(a, b, [0, 0, 28], dist=14.0, side=-1.5),
        ])
        + split_shots(b12, S4, [
            lambda a, b: shot(a, b, [-14, 13.0, 36], [-14, 12.5, 24], [0, 5.2, 24], [0, 5.2, 14], 58),
        ])
    )

    s3_chars = {
        "pickles": [
            kf(S3, [0, 0, 28], 0, "wave", "panic", prop="sweat_drop"),
            kf(b11, [0, 0, 28], 0, "talk", "deadpan", prop="sandwich", bubble="Just a sandwich!"),
            kf(b12, [0, 0, 28], math.pi, "walk", "sad"),
            kf(S4 - 1, [0, 0, 14], math.pi, "walk", "sad"),
        ],
        "cop1": [
            kf(S3, [-5.0, 0, 25], face([-5.0, 0, 25], [0, 0, 28]), "point", "angry", bubble="FREEZE!"),
            kf(b11, [-5.0, 0, 25], face([-5.0, 0, 25], [0, 0, 28]), "head_shake", "angry"),
            kf(b12, [-5.0, 0, 25], math.pi, "walk", "angry"),
            kf(S4 - 1, [-5.0, 0, 14], math.pi, "walk", "angry"),
        ],
        "cop2": [
            kf(S3, [5.0, 0, 25], face([5.0, 0, 25], [0, 0, 28]), "idle", "angry"),
            kf(b12, [5.0, 0, 25], math.pi, "walk", "angry"),
            kf(S4 - 1, [5.0, 0, 14], math.pi, "walk", "angry"),
        ],
        "cop3": [
            kf(S3, [0, 0, 22], 0, "idle", "angry"),
            kf(b12, [0, 0, 22], math.pi, "walk", "angry"),
            kf(S4 - 1, [0, 0, 8], math.pi, "walk", "angry"),
        ],
        "mom": hold(S3, S4 - 1, [-9.5, 0.24, 27], face([-9.5, 0.24, 27], [0, 0, 28]), "idle", "shocked"),
        "kid": hold(S3, S4 - 1, [-9.5, 0.24, 32], face([-9.5, 0.24, 32], [0, 0, 28]), "idle", "shocked"),
    }

    # ------------------------------------------------------------------
    # SCENE 4: Mayor Black & Pickles Confrontation (S4 -> S5)
    # ------------------------------------------------------------------
    b14, b15, b16, b17, b18 = T.B["b14"], T.B["b15"], T.B["b16"], T.B["b17"], T.B["b18"]
    P_OFF = [-3.0, 1.0, -65.5]
    M_OFF = [3.0, 1.0, -66.5]
    s4_cams = (
        split_shots(S4, b14, [
            lambda a, b: doorway_peek(a, b, [-3.0, 1.0, -60.0], [0, 1.0, -66.0], side=3.8, back=7.0),
        ])
        + cover(b14, b15, [
            lambda a, b: over_shoulder(a, b, P_OFF, M_OFF, side=8.6, back=7.8),
        ], target_sec=2.0)
        + cover(b15, b16, [
            lambda a, b: over_shoulder(a, b, M_OFF, P_OFF, side=-8.6, back=7.8),
        ], target_sec=2.0)
        + split_shots(b16, b17, [
            lambda a, b: dutch_close(a, b, M_OFF, dist=9.0, side=1.5, tilt_deg=-8.5, shake=0.08),
        ])
        + cover(b17, b18, [
            lambda a, b: over_shoulder(a, b, M_OFF, P_OFF, side=-8.6, back=7.8),
            lambda a, b: over_shoulder(a, b, P_OFF, M_OFF, side=8.6, back=7.8),
        ], target_sec=2.4)
        + cover(b18, S5, [
            lambda a, b: worms_eye(a, b, M_OFF, dist=12.0, side=-2.5),
            lambda a, b: shot(a, b, [0, 5.6, -48], [-1.5, 5.2, -49], [0, 4.0, -66], [0, 4.0, -66], 56),
        ], target_sec=2.5)
    )

    s4_props = world(
        objects=[
            # Paint buckets, brushes & black-painted wall visual for 100 years community service
            obj("cylinder", [-5.8, 1.5, -63.0], "#18181B", [0.7, 0.9, 0.7], appear_frame=b18),
            obj("cylinder", [-4.6, 1.5, -63.0], "#334155", [0.7, 0.9, 0.7], appear_frame=b18),
            obj("box", [-5.2, 2.2, -63.0], "#D97706", [0.15, 0.9, 0.15], appear_frame=b18),
            obj("box", [-6.2, 3.0, -69.0], "#09090B", [3.6, 4.0, 0.4], appear_frame=b18),
        ]
    )

    s4_labels = [
        {"text": "100 YEARS!", "pos": [-3.0, 6.2, -65.5], "color": "#EF4444", "scale": 1.15},
    ]

    s4_chars = {
        "pickles": [
            kf(S4, P_OFF, face(P_OFF, M_OFF), "idle", "deadpan"),
            kf(b15, P_OFF, face(P_OFF, M_OFF), "talk", "cool", bubble="Expired chocolate!"),
            kf(b16, P_OFF, face(P_OFF, M_OFF), "idle", "cool"),
            kf(b17, P_OFF, face(P_OFF, M_OFF), "sit_talk", "cool"),
            kf(b18, P_OFF, face(P_OFF, M_OFF), "idle", "shocked", prop="sweat_drop"),
            kf(S5 - 1, P_OFF, face(P_OFF, M_OFF), "idle", "shocked"),
        ],
        "mayor_black": [
            kf(S4, M_OFF, face(M_OFF, P_OFF), "sit_talk", "laugh", prop="coffee_cup"),
            kf(b14, M_OFF, face(M_OFF, P_OFF), "point", "laugh", bubble="Toothpaste!"),
            kf(b15, M_OFF, face(M_OFF, P_OFF), "idle", "shocked", prop="sweat_drop"),
            kf(b16, M_OFF, face(M_OFF, P_OFF), "point", "angry", bubble="HOW DARE YOU!"),
            kf(b17, M_OFF, face(M_OFF, P_OFF), "head_shake", "angry"),
            kf(b18, M_OFF, face(M_OFF, P_OFF), "point_down", "angry"),
            kf(S5 - 1, M_OFF, face(M_OFF, P_OFF), "point", "angry"),
        ],
    }

    # ------------------------------------------------------------------
    # SCENE 5: Giant White Flag in Town Center Plaza (S5 -> S6)
    # ------------------------------------------------------------------
    b20 = T.B["b20"]
    s5_cams = (
        split_shots(S5, b20, [
            lambda a, b: worms_eye(a, b, [0, 0, 24], dist=13.5, side=-2.5, shake=0.05),
            lambda a, b: dutch_close(a, b, [5.5, 0, 22], dist=10.5, side=1.5, tilt_deg=8.0),
        ])
        + cover(b20, S6, [
            lambda a, b: over_shoulder(a, b, [5.5, 0, 22], [0, 0, 24], side=8.2, back=7.8),
        ], target_sec=2.3)
    )

    s5_props = world(
        objects=[
            # Giant White Flag Pole & Unfolded White Cloth Banner right beside Pickles
            obj("cylinder", [-1.6, 4.5, 24.0], "#CBD5E1", [0.16, 9.0, 0.16], appear_frame=S5),
            obj("box", [-1.6, 7.2, 26.8], "#FFFFFF", [0.18, 3.6, 5.4], emissive=True, appear_frame=S5),
        ]
    )

    s5_labels = [
        {"text": "WHITE FLAG!", "pos": [-1.6, 10.2, 24.0], "color": "#FFFFFF", "scale": 1.2},
    ]

    s5_chars = {
        "pickles": [
            kf(S5, [0, 0, 24], 0, "wave", "cool"),
            kf(b20, [0, 0, 24], 0, "point", "cool", bubble="SCARED OF CLOTH?"),
            kf(S6 - 1, [0, 0, 24], 0, "wave", "cool"),
        ],
        "mayor_black": [
            kf(S5, [5.5, 0, 22], face([5.5, 0, 22], [0, 0, 24]), "wave", "panic", prop="sweat_drop", bubble="NOOO!"),
            kf(S6 - 1, [7.5, 0, 20], face([7.5, 0, 20], [0, 0, 24]), "idle", "panic", prop="sweat_drop"),
        ],
        "cop1": [
            kf(S5, [-6.0, 0, 22], face([-6.0, 0, 22], [0, 0, 24]), "point", "panic"),
            kf(S6 - 1, [-8.0, 0, 20], face([-8.0, 0, 20], [0, 0, 24]), "idle", "panic"),
        ],
        "cit1": [
            kf(S5, [9.5, 0.24, 28], face([9.5, 0.24, 28], [0, 0, 24]), "idle", "panic"),
            kf(S6 - 1, [11.5, 0.24, 28], face([11.5, 0.24, 28], [0, 0, 24]), "idle", "shocked"),
        ],
        "mom": hold(S5, S6 - 1, [-9.5, 0.24, 28], face([-9.5, 0.24, 28], [0, 0, 24]), "idle", "panic"),
        "kid": hold(S5, S6 - 1, [-9.5, 0.24, 33], face([-9.5, 0.24, 33], [0, 0, 24]), "idle", "shocked"),
    }

    # ------------------------------------------------------------------
    # SCENE 6: The Revolution — Removing Black Paint (S6 -> S7)
    # ------------------------------------------------------------------
    b22, b23 = T.B["b22"], T.B["b23"]
    swap1 = b22 + 6
    swap2 = b22 + 18
    swap3 = b23 + 4
    s6_cams = (
        split_shots(S6, b22, [
            lambda a, b: over_shoulder(a, b, [-9.5, 0.24, 27], [9.5, 0.24, 27], side=4.2, back=7.2),
        ])
        + split_shots(b22, b23, [
            lambda a, b: low_angle(a, b, [0, 0, 26], dist=18.0, side=-4.0),
        ])
        + split_shots(b23, S7, [
            lambda a, b: shot(a, b, [4, 10.0, 47], [0, 9.5, 45], [0, 3.8, 26], [0, 3.8, 26], 60),
        ])
    )

    s6_props = world(
        objects=[
            # Water buckets & blue splash droplets as citizens wash off the black paint
            obj("cylinder", [-7.8, 0.6, 27.0], "#2563EB", [0.9, 1.0, 0.9], appear_frame=b22),
            obj("sphere", [-9.5, 5.2, 27.0], "#38BDF8", [0.85, 0.85, 0.85], appear_frame=swap1 - 2, destroy_frame=swap1 + 8),
            obj("cylinder", [7.8, 0.6, 27.0], "#2563EB", [0.9, 1.0, 0.9], appear_frame=b22),
            obj("sphere", [9.5, 5.2, 27.0], "#38BDF8", [0.85, 0.85, 0.85], appear_frame=swap2 - 2, destroy_frame=swap2 + 8),
            obj("cylinder", [0.0, 0.6, 18.0], "#2563EB", [0.9, 1.0, 0.9], appear_frame=b22),
            obj("sphere", [-5.0, 5.0, 18.0], "#38BDF8", [0.85, 0.85, 0.85], appear_frame=swap3 - 2, destroy_frame=swap3 + 8),
        ]
    )

    s6_labels = [
        {"text": "WASHING OFF!", "pos": [0.0, 7.0, 24.0], "color": "#38BDF8", "scale": 1.15},
    ]

    s6_chars = {
        "pickles": hold(S6, S7 - 1, [0, 0, 24], 0, "celebrate", "smile", prop="love_hearts"),
        # Citizens wipe with cloth & splash water bucket to reveal natural skin + colorful clothes
        "mom": [kf(S6, [-9.5, 0.24, 27], 0, "wipe_nose", "smile", prop="tissue_wipe"), kf(swap1, [-9.5, 0.24, 27], 0, "wave", "smile"), kf(swap1 + 1, OFF, 0, "idle", "smile")],
        "mom_free": [kf(S6, OFF, 0, "idle", "smile"), kf(swap1, OFF, 0, "idle", "smile"), kf(swap1 + 1, [-9.5, 0.24, 27], 0, "celebrate", "laugh", prop="love_hearts"), kf(S7 - 1, [-9.5, 0.24, 27], 0, "celebrate", "smile")],
        "kid": [kf(S6, [-9.5, 0.24, 32], 0, "wipe_nose", "smile", prop="tissue_wipe"), kf(swap1, [-9.5, 0.24, 32], 0, "wave", "smile"), kf(swap1 + 1, OFF, 0, "idle", "smile")],
        "kid_free": [kf(S6, OFF, 0, "idle", "smile"), kf(swap1, OFF, 0, "idle", "smile"), kf(swap1 + 1, [-9.5, 0.24, 32], 0, "jump", "laugh"), kf(S7 - 1, [-9.5, 0.24, 32], 0, "celebrate", "smile")],
        "cit1": [kf(S6, [9.5, 0.24, 27], 0, "wipe_nose", "smile", prop="tissue_wipe"), kf(swap2, [9.5, 0.24, 27], 0, "wave", "smile"), kf(swap2 + 1, OFF, 0, "idle", "smile")],
        "cit1_free": [kf(S6, OFF, 0, "idle", "smile"), kf(swap2, OFF, 0, "idle", "smile"), kf(swap2 + 1, [9.5, 0.24, 27], 0, "celebrate", "laugh", bubble="FREEDOM!"), kf(S7 - 1, [9.5, 0.24, 27], 0, "celebrate", "smile")],
        "cit2": [kf(S6, [9.5, 0.24, 32], 0, "wipe_nose", "smile", prop="tissue_wipe"), kf(swap2, [9.5, 0.24, 32], 0, "wave", "smile"), kf(swap2 + 1, OFF, 0, "idle", "smile")],
        "cit2_free": [kf(S6, OFF, 0, "idle", "smile"), kf(swap2, OFF, 0, "idle", "smile"), kf(swap2 + 1, [9.5, 0.24, 32], 0, "celebrate", "laugh"), kf(S7 - 1, [9.5, 0.24, 32], 0, "celebrate", "smile")],
        "cit3": [kf(S6, [-5.0, 0, 18], 0, "wipe_nose", "smile", prop="tissue_wipe"), kf(swap3, [-5.0, 0, 18], 0, "wave", "smile"), kf(swap3 + 1, OFF, 0, "idle", "smile")],
        "cit3_free": [kf(S6, OFF, 0, "idle", "smile"), kf(swap3, OFF, 0, "idle", "smile"), kf(swap3 + 1, [-5.0, 0, 18], 0, "celebrate", "laugh"), kf(S7 - 1, [-5.0, 0, 18], 0, "celebrate", "smile")],
        "cit4": [kf(S6, [5.0, 0, 18], 0, "wipe_nose", "smile", prop="tissue_wipe"), kf(swap3, [5.0, 0, 18], 0, "wave", "smile"), kf(swap3 + 1, OFF, 0, "idle", "smile")],
        "cit4_free": [kf(S6, OFF, 0, "idle", "smile"), kf(swap3, OFF, 0, "idle", "smile"), kf(swap3 + 1, [5.0, 0, 18], 0, "celebrate", "laugh"), kf(S7 - 1, [5.0, 0, 18], 0, "celebrate", "smile")],
    }

    # ------------------------------------------------------------------
    # SCENE 7: Mayor Slips on White Banana Peel & Pickles Becomes Mayor (S7 -> S8)
    # ------------------------------------------------------------------
    b25 = T.B["b25"]
    slip_f = S7 + 22
    s7_cams = (
        split_shots(S7, b25, [
            lambda a, b: floor_pov(a, b, [0.0, 0, 24], dist=10.5, side=1.5),
            lambda a, b: dutch_close(a, b, [0.0, 0, 24], dist=9.0, tilt_deg=-7.5),
        ])
        + split_shots(b25, S8, [
            lambda a, b: worms_eye(a, b, [0, 0, 22], dist=11.5, side=1.5),
        ])
    )

    s7_props = world(
        objects=[
            # White Banana Peel clearly on the ground
            obj("box", [0.0, 0.14, 24.0], "#FFFFFF", [1.4, 0.12, 1.4], emissive=True, destroy_frame=b25),
            obj("box", [0.0, 0.30, 24.0], "#FEF9C3", [0.45, 0.35, 0.45], destroy_frame=b25),
        ]
    )

    s7_labels = [
        {"text": "SLIP!", "pos": [0.0, 2.8, 24.0], "color": "#FDE047", "scale": 1.0},
    ]

    s7_chars = {
        "mayor_black": [
            kf(S7, [-5.0, 0, 24], HALF, "walk", "angry"),
            kf(slip_f, [0.0, 0, 24], HALF, "faceplant", "panic"),
            kf(slip_f + 18, [0.0, 0, 24], 0, "knocked", "xx_eyes"),
            kf(b25 - 1, [0.0, 0, 24], 0, "knocked", "xx_eyes"),
            kf(b25, OFF, 0, "idle", "sad"),
        ],
        "cop1": [
            kf(S7, [-9.0, 0, 20], face([-9.0, 0, 20], [0, 0, 24]), "idle", "deadpan"),
            kf(slip_f + 10, [-5.2, 0, 23], face([-5.2, 0, 23], [0, 0, 24]), "walk", "angry"),
            kf(b25 - 1, [-5.2, 0, 23], face([-5.2, 0, 23], [0, 0, 24]), "point", "angry", bubble="ARRESTED!"),
            kf(S8 - 1, [-5.2, 0, 23], 0, "idle", "smile"),
        ],
        "cop2": [
            kf(S7, [9.0, 0, 20], face([9.0, 0, 20], [0, 0, 24]), "idle", "deadpan"),
            kf(slip_f + 10, [5.2, 0, 23], face([5.2, 0, 23], [0, 0, 24]), "walk", "angry"),
            kf(S8 - 1, [5.2, 0, 23], 0, "idle", "smile"),
        ],
        "pickles": [
            kf(S7, [0, 0, 18], 0, "idle", "smile"),
            kf(b25 - 1, [0, 0, 18], 0, "idle", "smile"),
            kf(b25, OFF, 0, "idle", "smile"),
        ],
        "pickles_mayor": [
            kf(S7, OFF, 0, "idle", "smile"),
            kf(b25 - 1, OFF, 0, "idle", "smile"),
            kf(b25, [0, 0, 22], 0, "hero_pose", "laugh", prop="trophy", bubble="NEW MAYOR!"),
            kf(S8 - 1, [0, 0, 22], 0, "celebrate", "smile", prop="trophy"),
        ],
        "mom_free": hold(S7, S8 - 1, [-9.5, 0.24, 30], face([-9.5, 0.24, 30], [0, 0, 22]), "celebrate", "laugh"),
        "cit1_free": hold(S7, S8 - 1, [9.5, 0.24, 30], face([9.5, 0.24, 30], [0, 0, 22]), "celebrate", "laugh"),
    }

    # ------------------------------------------------------------------
    # SCENE 8: Pickles' Three New Laws & Pink Unicorn Costume (S8 -> S9)
    # ------------------------------------------------------------------
    b27, b28 = T.B["b27"], T.B["b28"]
    s8_cams = (
        cover(S8, b27, [
            lambda a, b: low_angle(a, b, [-3.0, 0, 22], dist=14.0, side=-1.5),
            lambda a, b: over_shoulder(a, b, [-3.0, 0, 22], [9.5, 0.24, 28], side=-3.6, back=6.5),
        ], target_sec=2.8)
        + split_shots(b27, b28, [
            lambda a, b: dutch_close(a, b, [3.0, 0, 22], dist=8.5, tilt_deg=6.5),
        ])
        + split_shots(b28, S9, [
            lambda a, b: shot(a, b, [0, 10.5, 48], [0, 9.5, 45], [0, 3.8, 24], [0, 3.8, 24], 60),
        ])
    )

    s8_props = world(
        objects=[
            # Free Vanilla Ice Cream cones for citizens!
            obj("cylinder", [-6.0, 1.0, 24.0], "#D97706", [0.45, 0.8, 0.45], appear_frame=S8),
            obj("sphere", [-6.0, 1.6, 24.0], "#FFFBEB", [0.8, 0.8, 0.8], appear_frame=S8),
            obj("cylinder", [6.0, 1.0, 24.0], "#D97706", [0.45, 0.8, 0.45], appear_frame=S8),
            obj("sphere", [6.0, 1.6, 24.0], "#FFFBEB", [0.8, 0.8, 0.8], appear_frame=S8),
        ]
    )

    s8_labels = [
        {"text": "FREE ICE CREAM!", "pos": [-3.0, 7.0, 22.0], "color": "#FDE047", "scale": 1.15},
    ]

    s8_chars = {
        "pickles_mayor": [
            kf(S8, [-3.0, 0, 22], 0, "talk", "smile", prop="mic", bubble="FREE ICE CREAM!"),
            kf(b27, [-3.0, 0, 22], face([-3.0, 0, 22], [3.0, 0, 22]), "point", "laugh", prop="mic"),
            kf(b28, [-3.0, 0, 22], 0, "celebrate", "laugh"),
            kf(S9 - 1, [-3.0, 0, 22], 0, "celebrate", "smile"),
        ],
        "mayor_unicorn": [
            kf(S8, [3.0, 0, 22], 0, "sit", "sad", prop="sweat_drop"),
            kf(b27, [3.0, 0, 22], 0, "sad_down", "sad", bubble="Why pink?!"),
            kf(S9 - 1, [3.0, 0, 22], 0, "idle", "deadpan"),
        ],
        "mom_free": hold(S8, S9 - 1, [-9.5, 0.24, 28], face([-9.5, 0.24, 28], [0, 0, 22]), "celebrate", "laugh"),
        "kid_free": hold(S8, S9 - 1, [-9.5, 0.24, 33], face([-9.5, 0.24, 33], [0, 0, 22]), "jump", "laugh"),
        "cit1_free": hold(S8, S9 - 1, [9.5, 0.24, 28], face([9.5, 0.24, 28], [0, 0, 22]), "celebrate", "laugh"),
        "cit2_free": hold(S8, S9 - 1, [9.5, 0.24, 33], face([9.5, 0.24, 33], [0, 0, 22]), "celebrate", "laugh"),
    }

    # ------------------------------------------------------------------
    # SCENE 9: Final Underwear Joke (S9 -> T.END)
    # ------------------------------------------------------------------
    b30, b31 = T.B["b30"], T.B["b31"]
    s9_cams = (
        split_shots(S9, b30, [
            lambda a, b: shot(a, b, [0, 10.0, 46], [0, 9.5, 44], [0, 3.8, 24], [0, 3.8, 24], 58),
        ])
        + split_shots(b30, T.END, [
            lambda a, b: low_angle(a, b, [0, 0, 22], dist=14.0, side=2.0),
            lambda a, b: dutch_close(a, b, [0, 0, 22], dist=9.5, side=-1.5, tilt_deg=9.0, shake=0.06),
        ])
    )

    s9_chars = {
        "pickles_mayor": [
            kf(S9, [0, 0, 22], 0, "hero_pose", "smile"),
            kf(b30, [0, 0, 22], 0, "stare_palms", "shocked", prop="sweat_drop", bubble="WAIT WHAT?!"),
            kf(b31, [0, 0, 22], 0, "idle", "shocked", prop="sweat_drop"),
            kf(T.END, [0, 0, 22], 0, "idle", "shocked"),
        ],
        "cit1_free": [
            kf(S9, [7.0, 0, 24], face([7.0, 0, 24], [0, 0, 22]), "celebrate", "smile"),
            kf(b30, [7.0, 0, 24], face([7.0, 0, 24], [0, 0, 22]), "point", "shocked", prop="phone"),
            kf(T.END, [7.0, 0, 24], face([7.0, 0, 24], [0, 0, 22]), "point", "shocked", prop="phone"),
        ],
        "cop1": [
            kf(S9, [-6.5, 0, 24], face([-6.5, 0, 24], [0, 0, 22]), "idle", "smile"),
            kf(b30, [-6.5, 0, 24], face([-6.5, 0, 24], [0, 0, 22]), "point", "angry", prop="phone", bubble="REPORTED!"),
            kf(T.END, [-6.5, 0, 24], face([-6.5, 0, 24], [0, 0, 22]), "point", "angry"),
        ],
        "mom_free": hold(S9, T.END, [-9.5, 0.24, 30], face([-9.5, 0.24, 30], [0, 0, 22]), "idle", "shocked"),
        "cit2_free": hold(S9, T.END, [9.5, 0.24, 30], face([9.5, 0.24, 30], [0, 0, 22]), "idle", "shocked"),
    }

    return [
        {"id": "s1_intro", "location": "pickles_city", "schoolName": "BLACKVILLE", "startFrame": 0, "endFrame": S2, "cameraShots": s1_cams, "characters": s1_chars, "world": s1_props, "worldLabels": s1_labels, "screenOverlay": "horror_vignette"},
        {"id": "s2_enter", "location": "pickles_city", "schoolName": "BLACKVILLE", "startFrame": S2, "endFrame": S3, "cameraShots": s2_cams, "characters": s2_chars},
        {"id": "s3_arrest", "location": "pickles_city", "schoolName": "BLACKVILLE", "startFrame": S3, "endFrame": S4, "cameraShots": s3_cams, "characters": s3_chars, "screenOverlay": "horror_vignette"},
        {"id": "s4_mayor", "location": "pickles_city", "schoolName": "BLACKVILLE", "startFrame": S4, "endFrame": S5, "cameraShots": s4_cams, "characters": s4_chars, "world": s4_props, "worldLabels": s4_labels},
        {"id": "s5_flag", "location": "pickles_city", "schoolName": "BLACKVILLE", "startFrame": S5, "endFrame": S6, "cameraShots": s5_cams, "characters": s5_chars, "world": s5_props, "worldLabels": s5_labels},
        {"id": "s6_revolution", "location": "pickles_city", "schoolName": "BLACKVILLE", "startFrame": S6, "endFrame": S7, "cameraShots": s6_cams, "characters": s6_chars, "world": s6_props, "worldLabels": s6_labels, "screenOverlay": "warm_love"},
        {"id": "s7_banana", "location": "pickles_city", "schoolName": "BLACKVILLE", "startFrame": S7, "endFrame": S8, "cameraShots": s7_cams, "characters": s7_chars, "world": s7_props, "worldLabels": s7_labels},
        {"id": "s8_laws", "location": "pickles_city", "schoolName": "BLACKVILLE", "startFrame": S8, "endFrame": S9, "cameraShots": s8_cams, "characters": s8_chars, "world": s8_props, "worldLabels": s8_labels},
        {"id": "s9_ending", "location": "pickles_city", "schoolName": "BLACKVILLE", "startFrame": S9, "endFrame": T.END, "cameraShots": s9_cams, "characters": s9_chars, "screenOverlay": "crt"},
    ]
