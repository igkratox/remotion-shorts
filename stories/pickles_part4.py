"""PicklesVerse Part 4 — THE POWER WAS NEVER HIS (Direct Continuation of Part 3)."""
from shorts.scene import HALF, OFF, close_up, cover, face, hold, kf, medium, shot, split_shots, wide

TITLE = "PICKLES PART 4: THE POWER WAS NEVER HIS"
OUTPUT_PATH = "out/pickles_part4.mp4"
HIDE_CAPTIONS = False
END_CARD_TEXT = None

AUDIO = "/storage/emulated/0/voicefile/Pickle Sick Superpower/part 4/part 4 full audio.mp3"

BEATS = [
    # ====================================================
    # SCENE 1 — THE AFTERMATH
    # ====================================================
    {"id": "b0", "text": "", "silent_dur": 1.35, "pause": 0.05},
    {"id": "b1", "text": "That blast... changed everything.",
     "audio": (AUDIO, 5.86, 7.90), "pause": 0.12},
    {"id": "b2", "text": "B-Boss?! Please... wake up!",
     "audio": (AUDIO, 12.50, 15.22), "shout": True, "pause": 0.10},
    {"id": "b3", "text": "Come on, Boss! You can't leave me here!",
     "audio": (AUDIO, 15.36, 17.95), "shout": True, "pause": 0.15},
    {"id": "b4", "text": "Wait... what's that?",
     "audio": (AUDIO, 18.61, 20.19), "pause": 0.15},

    # ====================================================
    # SCENE 2 — THE VILLAIN'S PLAN
    # ====================================================
    {"id": "b5", "text": "HAHAHAHA! Finally...",
     "audio": (AUDIO, 32.15, 34.94), "shout": True, "pause": 0.10},
    {"id": "b6", "text": "That power... belongs to me.",
     "audio": (AUDIO, 35.09, 37.59), "pause": 0.12},
    {"id": "b7", "text": "With the Dragon's power... and this little seed...",
     "audio": (AUDIO, 37.73, 41.54), "pause": 0.10},
    {"id": "b8", "text": "I WILL BECOME UNSTOPPABLE!",
     "audio": (AUDIO, 41.63, 44.81), "shout": True, "pause": 0.15},

    # ====================================================
    # SCENE 3 — CHAD'S LAST STAND
    # ====================================================
    {"id": "b9", "text": "You... you're not taking anything else!",
     "audio": (AUDIO, 21.74, 24.32), "shout": True, "pause": 0.10},
    {"id": "b10", "text": "YOU? You think you can stop me?",
     "audio": (AUDIO, 45.05, 48.17), "pause": 0.10},
    {"id": "b11", "text": "I may not have powers... but I'm still his assistant!",
     "audio": (AUDIO, 24.54, 27.62), "shout": True, "pause": 0.10},
    {"id": "b12", "text": "How pathetic.",
     "audio": (AUDIO, 48.37, 49.90), "pause": 0.10},
    {"id": "b13", "text": "Then disappear... together!",
     "audio": (AUDIO, 50.13, 53.14), "pause": 0.08},

    # ====================================================
    # SCENE 4 — THE UNEXPECTED AWAKENING
    # ====================================================
    {"id": "b13_impact", "text": "", "silent_dur": 0.95, "pause": 0.05},
    {"id": "b14", "text": "WHAT?!",
     "audio": (AUDIO, 20.76, 21.52), "shout": True, "pause": 0.15},
    {"id": "b15", "text": "Chad...",
     "audio": (AUDIO, 0.00, 0.73), "pause": 0.12},
    {"id": "b16", "text": "BOSS?! YOU'RE ALIVE!",
     "audio": (AUDIO, 28.49, 30.37), "shout": True, "pause": 0.12},
    {"id": "b17", "text": "My powers... they're different.",
     "audio": (AUDIO, 1.02, 2.71), "pause": 0.15},

    # ====================================================
    # SCENE 5 — THE BIG TWIST
    # ====================================================
    {"id": "b18", "text": "Impossible...",
     "audio": (AUDIO, 53.91, 55.07), "pause": 0.12},
    {"id": "b19", "text": "You wanted my power?",
     "audio": (AUDIO, 3.05, 3.90), "pause": 0.10},
    {"id": "b20", "text": "Then you should've taken a closer look.",
     "audio": (AUDIO, 4.17, 5.59), "pause": 0.18},
    {"id": "b21", "text": "That symbol...",
     "audio": (AUDIO, 55.19, 56.69), "pause": 0.10},
    {"id": "b22", "text": "No... it can't be!",
     "audio": (AUDIO, 56.74, 59.26), "pause": 0.18},

    # ====================================================
    # FINAL CLIFFHANGER
    # ====================================================
    {"id": "b23", "text": "Because the power inside Pickles... was never the Dragon's power.",
     "audio": (AUDIO, 8.20, 11.10), "pause": 0.12},
    {"id": "b24", "text": "", "silent_dur": 2.35, "pause": 0.05},
]

MUSIC = {
    "file": "music/fallen-down.mp3",
    "under_voice": 0.012,
    "gaps": 0.025,
    "dropouts": [("b13_impact", "b14.end"), ("b24", "b24.end")],
}

SFX = [
    # Scene 1: Explosion tail fading + faint golden spark
    ("b0+0.05", "thunder", {"dur": 1.2, "vol": 0.9}),
    ("b0+0.85", "sparkle", {"vol": 0.95}),
    ("b1+0.2", "bell_low", {"vol": 1.05}),
    ("b2+0.1", "whoosh", {"dur": 0.65, "vol": 0.9}),
    ("b3+0.3", "sad", {"vol": 0.95}),
    ("b4+0.1", "sparkle", {"vol": 1.25}),

    # Scene 2: Villain plan & golden orb absorption
    ("b5", "thunder", {"dur": 2.2, "vol": 1.2}),
    ("b6+0.2", "riser", {"dur": 2.2, "vol": 1.1}),
    ("b7+0.2", "sparkle", {"vol": 1.25}),
    ("b7+1.2", "dragon_breath", {"dur": 2.2, "vol": 1.25}),
    ("b8", "impact", {"vol": 1.5}),
    ("b8+0.1", "thunder", {"dur": 1.8, "vol": 1.4}),

    # Scene 3: Chad's last stand & dark sphere charge
    ("b9+0.1", "whoosh", {"dur": 0.7, "vol": 0.9}),
    ("b10+0.2", "bell_low", {"vol": 1.15}),
    ("b11+0.2", "impact", {"vol": 0.85}),
    ("b13", "riser", {"dur": 2.4, "vol": 1.45}),
    ("b13+2.2", "whoosh", {"dur": 0.9, "vol": 1.55}),

    # Scene 4: Golden shield blocks attack! Deep energy boom & awakening
    ("b13_impact", "impact", {"vol": 2.1}),
    ("b13_impact+0.03", "thunder", {"dur": 0.9, "vol": 1.75}),
    ("b13_impact+0.08", "reveal", {"vol": 1.35}),
    ("b14", "sparkle", {"vol": 1.1}),
    ("b15+0.1", "sparkle", {"vol": 1.2}),
    ("b16+0.1", "reveal", {"vol": 1.15}),
    ("b17+0.2", "bell_low", {"vol": 1.1}),

    # Scene 5: Big twist & mysterious symbol
    ("b18+0.1", "bell_low", {"vol": 1.25}),
    ("b20+0.4", "riser", {"dur": 1.3, "vol": 1.3}),
    ("b20.end-0.1", "reveal", {"vol": 1.6}),
    ("b21", "lightning", {"vol": 1.2}),
    ("b22+0.2", "twist", {"vol": 1.45}),

    # Final Cliffhanger: Golden pulse + cut to black + deep mysterious heartbeat
    ("b23+0.3", "bell_low", {"vol": 1.2}),
    ("b24+0.15", "heartbeat", {"vol": 1.85}),
    ("b24+1.25", "heartbeat", {"vol": 1.7}),
]

CAST = {
    "pickles": "pickles",
    "chad": "chad",
    "villain": "villain",
}


def scenes(T):
    # Scene boundaries
    S_B1 = T.B["b1"]
    S_B2 = T.B["b2"] - 1
    S_B3 = T.B["b3"] - 1
    S_B4 = T.B["b4"] - 1
    S2 = T.B["b5"] - 1
    S_B6 = T.B["b6"] - 1
    S_B7 = T.B["b7"] - 1
    S_B8 = T.B["b8"] - 1
    S3 = T.B["b9"] - 1
    S_B10 = T.B["b10"] - 1
    S_B11 = T.B["b11"] - 1
    S_B12 = T.B["b12"] - 1
    S_B13 = T.B["b13"] - 1
    S4 = T.B["b13_impact"] - 1
    S_B14 = T.B["b14"] - 1
    S_B15 = T.B["b15"] - 1
    S_B16 = T.B["b16"] - 1
    S_B17 = T.B["b17"] - 1
    S5 = T.B["b18"] - 1
    S_B19 = T.B["b19"] - 1
    S_B20 = T.B["b20"] - 1
    S_B21 = T.B["b21"] - 1
    S_B22 = T.B["b22"] - 1
    S6 = T.B["b23"] - 1
    S_BLACK = T.B["b24"]
    END = T.END

    # Midpoints for shots > 3.5s
    M_B5 = (S2 + S_B6) // 2
    M_B7 = (S_B7 + S_B8) // 2
    M_B8 = (S_B8 + S3) // 2
    M_B10 = (S_B10 + S_B11) // 2
    M_B11 = (S_B11 + S_B12) // 2
    M_B13 = (S_B13 + S4) // 2
    M_B23 = (S6 + S_BLACK) // 2

    # Key actor positions (Pickles & Chad >= 4.6 studs apart; Villain floating high at y=7.5)
    PICKLES_POS = [-2.5, 0, 0.8]
    CHAD_START = [6.5, 0, 2.2]
    CHAD_BESIDE = [2.3, 0, 1.4]
    CHAD_GUARD = [1.8, 0, 2.8]
    VILLAIN_POS = [0.0, 7.5, -5.8]

    return [
        # =========================================================================
        # SCENE 1 (0..S2): THE AFTERMATH
        # Black screen -> explosion fades -> faint golden spark -> Pickles unconscious,
        # Chad runs over, kneels, gently shakes Pickles, notices golden spark.
        # =========================================================================
        {
            "id": "scene_01_aftermath",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#070510",
            "skyCrack": True,
            "smokeDust": True,
            "blackIntroEndFrame": S_B1 - 2,
            "goldenSpark": {
                "startFrame": T.B["b0"] + 12,
                "endFrame": S2 - 1,
                "pos": [-2.5, 1.35, 0.8],
            },
            "startFrame": 0,
            "endFrame": S2,
            "cameraShots": [
                # Black intro fading in to faint golden spark, then slow reveal of Pickles
                shot(0, S_B1, [-1.5, 3.2, 10.5], [-1.8, 2.8, 9.2], [-2.5, 0.8, 0.8], [-2.5, 0.8, 0.8], 46),
                shot(S_B1, S_B2, [-1.8, 2.8, 9.2], [-2.2, 2.2, 7.5], [-2.5, 0.8, 0.8], [-2.5, 0.8, 0.8], 46),
                # Medium shot showing Chad kneeling beside Pickles (camera from front-left so Chad's face is visible!)
                shot(S_B2, S_B3, [-1.0, 2.8, 7.5], [-0.4, 2.6, 6.2], [1.2, 2.0, 1.2], [1.6, 2.0, 1.3], 48),
                # Closer emotional shot of Chad gently shaking Pickles
                shot(S_B3, S_B4, [-0.5, 2.6, 6.2], [-0.8, 2.3, 5.4], [0.8, 1.8, 1.2], [-0.8, 1.4, 0.9], 46),
                # Close-up emphasizing the tiny golden spark emerging from Pickles' chest!
                shot(S_B4, S2, [-1.2, 2.6, 5.2], [-2.1, 2.0, 3.8], [-2.5, 1.3, 0.8], [-2.5, 1.35, 0.8], 40),
            ],
            "characters": {
                "pickles": hold(0, S2, PICKLES_POS, 0.0, "unconscious", "sleeping", "chest_faint_glow"),
                "chad": [
                    kf(0, CHAD_START, face(CHAD_START, PICKLES_POS), "sprint", "panic"),
                    kf(S_B2 - 2, CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "kneel", "sad"),
                    kf(T.B["b2"], CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "talk", "sad"),
                    kf(T.E["b2"], CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "kneel", "panic"),
                    kf(T.B["b3"], CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "talk", "panic"),
                    kf(T.E["b3"], CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "kneel", "shocked"),
                    kf(T.B["b4"], CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "talk", "shocked"),
                    *hold(T.E["b4"], S2, CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "idle", "shocked"),
                ],
                "villain": hold(0, S2, VILLAIN_POS, 0.0, "float", "laugh", "villain_dark_aura"),
            },
        },

        # =========================================================================
        # SCENE 2 (S2..S3): THE VILLAIN'S PLAN
        # Villain floats above city, extends hand, golden orb rises from Pickles'
        # chest into Villain, mixing gold + dark aura; eyes glow brighter, ground shakes.
        # =========================================================================
        {
            "id": "scene_02_villain_plan",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#05020C",
            "skyCrack": True,
            "smokeDust": True,
            "goldenOrbTransfer": {
                "startFrame": T.B["b6"],
                "endFrame": T.B["b7"] + 12,
                "fromPos": [-2.5, 1.5, 0.8],
                "toPos": [0.8, 9.5, -4.2],
            },
            "startFrame": S2,
            "endFrame": S3,
            "cameraShots": [
                # Low-angle intimidating shot of Villain laughing above (head at y=17.8!)
                shot(S2, M_B5, [-4.2, 11.5, 8.5], [-2.5, 13.5, 6.2], [0.0, 16.8, -5.8], [0.0, 17.4, -5.8], 50),
                shot(M_B5, S_B6, [3.6, 13.5, 6.8], [1.8, 15.2, 5.0], [0.0, 17.4, -5.8], [0.0, 17.8, -5.8], 46),
                # Wide shot showing Villain extending hand & golden orb rising from Pickles
                shot(S_B6, S_B7, [-6.5, 6.2, 18.5], [-4.5, 7.8, 16.5], [-0.8, 7.8, -2.5], [0.0, 9.5, -3.5], 60),
                # Medium-low shot of Villain absorbing the golden orb into his dark aura
                shot(S_B7, M_B7, [-4.0, 12.2, 7.5], [-2.0, 14.0, 5.8], [0.0, 16.5, -5.8], [0.0, 17.2, -5.8], 48, shake=0.04),
                shot(M_B7, S_B8, [3.8, 13.0, 7.0], [1.8, 14.8, 5.4], [0.0, 16.8, -5.8], [0.0, 17.4, -5.8], 46, shake=0.06),
                # Intense shaking low-angle close-up as Villain becomes unstoppable!
                shot(S_B8, M_B8, [-2.5, 15.0, 4.2], [-0.8, 16.2, 2.8], [0.0, 17.6, -5.8], [0.0, 17.8, -5.8], 44, shake=0.10),
                shot(M_B8, S3, [2.4, 15.8, 3.6], [0.6, 16.8, 2.4], [0.0, 17.8, -5.8], [0.0, 18.0, -5.8], 42, shake=0.11),
            ],
            "characters": {
                "pickles": [
                    kf(S2, PICKLES_POS, 0.0, "unconscious", "sleeping", "chest_faint_glow"),
                    *hold(T.B["b6"] + 6, S3, PICKLES_POS, 0.0, "unconscious", "sleeping", "none"),
                ],
                "chad": hold(S2, S3, CHAD_BESIDE, face(CHAD_BESIDE, VILLAIN_POS), "idle", "panic"),
                "villain": [
                    kf(S2, VILLAIN_POS, 0.0, "talk", "laugh", "villain_dark_aura"),
                    kf(T.E["b5"], VILLAIN_POS, 0.0, "reach_hand", "smile", "villain_dark_aura"),
                    kf(T.B["b6"], VILLAIN_POS, 0.0, "talk", "cool", "villain_dark_aura"),
                    kf(T.E["b6"], VILLAIN_POS, 0.0, "reach_hand", "laugh", "villain_dark_aura"),
                    kf(T.B["b7"], VILLAIN_POS, 0.0, "talk", "laugh", "villain_gold_dark_aura"),
                    kf(T.E["b7"], VILLAIN_POS, 0.0, "float", "angry", "villain_gold_dark_aura"),
                    kf(T.B["b8"], VILLAIN_POS, 0.0, "talk", "angry", "villain_gold_dark_aura"),
                    *hold(T.E["b8"], S3, VILLAIN_POS, 0.0, "float", "laugh", "villain_gold_dark_aura"),
                ],
            },
        },

        # =========================================================================
        # SCENE 3 (S3..S4): CHAD'S LAST STAND
        # Chad steps in front of Pickles, trembling fists raised, Villain mocks him,
        # forms huge dark energy sphere and fires!
        # =========================================================================
        {
            "id": "scene_03_chads_stand",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#05020C",
            "skyCrack": True,
            "smokeDust": True,
            "darkProjectile": {
                "startFrame": T.E["b13"] - 4,
                "impactFrame": S4 + 2,
                "cutToBlackFrame": S4 + 1,
                "fromPos": [0.8, 9.2, -4.5],
                "toPos": [0.2, 2.2, 2.2],
                "noImpactOverlay": True,
            },
            "startFrame": S3,
            "endFrame": S4,
            "cameraShots": [
                # Reverse front-3/4 shot of Chad stepping forward between Pickles and Villain (face clearly visible!)
                shot(S3, S_B10, [-2.8, 3.8, -3.6], [-1.8, 4.0, -2.6], [1.8, 3.2, 2.8], [1.8, 3.4, 2.8], 48),
                # Low-angle Villain mocking Chad (head at y=17.8!)
                shot(S_B10, M_B10, [-3.6, 13.5, 6.2], [-1.8, 15.0, 4.4], [0.0, 17.4, -5.8], [0.0, 17.8, -5.8], 46),
                shot(M_B10, S_B11, [3.2, 14.2, 5.4], [1.4, 15.8, 3.8], [0.0, 17.6, -5.8], [0.0, 18.0, -5.8], 44),
                # Front-angle medium shot of Chad raising trembling fists in front of Pickles
                shot(S_B11, M_B11, [4.6, 3.8, -2.8], [3.6, 4.0, -1.8], [1.8, 3.4, 2.8], [1.8, 3.5, 2.8], 46),
                shot(M_B11, S_B12, [-1.8, 3.8, -2.4], [-0.8, 4.0, -1.6], [1.8, 3.5, 2.8], [1.8, 3.6, 2.8], 44),
                # Villain close-up: "How pathetic."
                shot(S_B12, S_B13, [-2.2, 16.0, 2.8], [-0.4, 17.0, 1.6], [0.0, 17.8, -5.8], [0.0, 18.0, -5.8], 42),
                # Massive dark energy sphere forming in Villain's palm -> firing!
                shot(S_B13, M_B13, [4.2, 11.2, 5.4], [2.8, 12.6, 4.2], [0.6, 13.5, -4.5], [0.8, 12.8, -4.2], 50, shake=0.05),
                shot(M_B13, S4, [-6.5, 6.0, 16.5], [-4.2, 6.5, 14.5], [0.0, 6.8, -1.5], [0.2, 4.2, 1.5], 58, shake=0.07),
            ],
            "characters": {
                "pickles": hold(S3, S4, PICKLES_POS, 0.0, "unconscious", "sleeping", "none"),
                "chad": [
                    kf(S3, CHAD_BESIDE, face(CHAD_BESIDE, CHAD_GUARD), "walk", "panic"),
                    kf(T.B["b9"] + 4, CHAD_GUARD, face(CHAD_GUARD, VILLAIN_POS), "talk", "angry"),
                    kf(T.E["b9"], CHAD_GUARD, face(CHAD_GUARD, VILLAIN_POS), "guard", "panic"),
                    kf(T.B["b11"], CHAD_GUARD, face(CHAD_GUARD, VILLAIN_POS), "talk", "angry"),
                    *hold(T.E["b11"], S4, CHAD_GUARD, face(CHAD_GUARD, VILLAIN_POS), "guard", "panic"),
                ],
                "villain": [
                    kf(S3, VILLAIN_POS, 0.0, "float", "laugh", "villain_gold_dark_aura"),
                    kf(T.B["b10"], VILLAIN_POS, 0.0, "talk", "laugh", "villain_gold_dark_aura"),
                    kf(T.E["b10"], VILLAIN_POS, 0.0, "float", "deadpan", "villain_gold_dark_aura"),
                    kf(T.B["b12"], VILLAIN_POS, 0.0, "talk", "deadpan", "villain_gold_dark_aura"),
                    kf(T.E["b12"], VILLAIN_POS, 0.0, "reach_hand", "angry", "villain_hand_charge"),
                    kf(T.B["b13"], VILLAIN_POS, 0.0, "talk", "angry", "villain_hand_charge"),
                    *hold(T.E["b13"], S4, VILLAIN_POS, 0.0, "float", "laugh", "villain_gold_dark_aura"),
                ],
            },
        },

        # =========================================================================
        # SCENE 4 (S4..S5): THE UNEXPECTED AWAKENING
        # Sudden gold flash -> golden shield blocks attack -> Chad shocked ->
        # Pickles stirs, eyes open with golden light, slowly stands up (no chest symbol).
        # =========================================================================
        {
            "id": "scene_04_awakening",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#0A0716",
            "skyCrack": True,
            "smokeDust": True,
            "goldFlashFrames": [S4, S4 + 3],
            "goldenShield": {
                "startFrame": S4,
                "impactFrame": S4 + 2,
                "pos": [-0.3, 0.0, 1.8],
                "radius": 4.8,
            },
            "startFrame": S4,
            "endFrame": S5,
            "cameraShots": [
                # Wide shot of golden shield blocking the dark attack with shockwave!
                shot(S4, S_B14, [-5.2, 4.4, 14.5], [-3.2, 4.0, 12.5], [-0.3, 2.8, 1.8], [-0.3, 2.8, 1.8], 54, shake=0.11),
                # Chad shocked front-side reaction -> Pickles' eyes opening with golden light!
                shot(S_B14, S_B16, [-1.2, 4.6, -2.6], [-2.0, 2.8, 4.6], [1.8, 3.8, 2.8], [-2.5, 2.0, 0.8], 46),
                # Chad turns toward Pickles in disbelief: "BOSS?! YOU'RE ALIVE!" (front-left camera)
                shot(S_B16, S_B17, [-1.2, 3.8, 7.2], [-0.4, 3.9, 6.2], [1.8, 3.6, 2.8], [1.2, 3.6, 2.4], 44),
                # Medium shot of Pickles standing up with glowing golden eyes (no chest symbol)
                shot(S_B17, S5, [-3.6, 3.2, 7.2], [-2.8, 3.6, 5.6], [-2.5, 3.2, 0.8], [-2.5, 3.6, 0.8], 42),
            ],
            "characters": {
                "pickles": [
                    kf(S4, PICKLES_POS, 0.0, "unconscious", "sleeping", "none"),
                    kf(S_B15 - 3, PICKLES_POS, 0.0, "sad_down", "shocked", "golden_eyes_aura"),
                    kf(T.B["b15"], PICKLES_POS, face(PICKLES_POS, CHAD_GUARD), "talk", "cool", "golden_eyes_aura"),
                    kf(T.E["b15"], PICKLES_POS, face(PICKLES_POS, CHAD_GUARD), "idle", "cool", "golden_eyes_aura"),
                    kf(T.B["b17"], PICKLES_POS, 0.0, "talk", "cool", "golden_eyes_aura"),
                    *hold(T.E["b17"], S5, PICKLES_POS, 0.0, "idle", "cool", "golden_eyes_aura"),
                ],
                "chad": [
                    kf(S4, CHAD_GUARD, face(CHAD_GUARD, VILLAIN_POS), "guard", "shocked"),
                    kf(T.B["b14"], CHAD_GUARD, face(CHAD_GUARD, VILLAIN_POS), "talk", "shocked"),
                    kf(T.E["b14"], CHAD_GUARD, face(CHAD_GUARD, PICKLES_POS), "idle", "shocked"),
                    kf(T.B["b16"], CHAD_GUARD, face(CHAD_GUARD, PICKLES_POS), "talk", "laugh"),
                    *hold(T.E["b16"], S5, CHAD_GUARD, face(CHAD_GUARD, PICKLES_POS), "idle", "shocked"),
                ],
                "villain": hold(S4, S5, VILLAIN_POS, 0.0, "float", "shocked", "villain_gold_dark_aura"),
            },
        },

        # =========================================================================
        # SCENE 5 (S5..S6): THE BIG TWIST
        # Villain shocked -> Pickles faces Villain, golden energy spreads across
        # arms -> mysterious golden symbol appears behind Pickles -> Villain pure fear!
        # =========================================================================
        {
            "id": "scene_05_big_twist",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#090614",
            "skyCrack": True,
            "smokeDust": True,
            "startFrame": S5,
            "endFrame": S6,
            "cameraShots": [
                # Villain close-up: "Impossible..." (head at y=17.8!)
                shot(S5, S_B19 + 6, [-2.4, 15.8, 3.2], [-0.6, 16.8, 2.0], [0.0, 17.6, -5.8], [0.0, 17.8, -5.8], 42),
                # Pickles facing forward/camera-right, golden energy spreading across arms -> mysterious symbol!
                shot(S_B19 + 6, S_B21, [-4.2, 3.4, 7.6], [-2.5, 3.8, 6.2], [-2.5, 3.5, 0.4], [-2.5, 3.8, 0.2], 46),
                # Extreme close-up of Villain's glowing eyes: "That symbol..."
                shot(S_B21, S_B22, [1.6, 17.2, 0.6], [0.4, 17.8, -0.4], [0.0, 18.0, -5.8], [0.0, 18.0, -5.8], 38),
                # Villain's expression turns to pure fear: "No... it can't be!"
                shot(S_B22, S6, [-1.8, 16.8, 1.6], [0.2, 17.5, 0.8], [0.0, 17.8, -5.8], [0.0, 18.0, -5.8], 40, shake=0.05),
            ],
            "characters": {
                "pickles": [
                    kf(S5, PICKLES_POS, 0.18, "idle", "cool", "golden_eyes_aura"),
                    kf(T.B["b19"], PICKLES_POS, 0.18, "talk", "cool", "golden_eyes_aura"),
                    kf(T.B["b20"], PICKLES_POS, 0.18, "talk", "cool", "golden_arms_aura"),
                    *hold(T.B["b20"] + 16, S6, PICKLES_POS, 0.12, "idle", "cool", "golden_awakened_symbol"),
                ],
                "chad": hold(S5, S6, CHAD_GUARD, face(CHAD_GUARD, PICKLES_POS), "idle", "shocked"),
                "villain": [
                    kf(S5, VILLAIN_POS, 0.0, "talk", "shocked", "villain_gold_dark_aura"),
                    kf(T.E["b18"], VILLAIN_POS, 0.0, "float", "shocked", "villain_gold_dark_aura"),
                    kf(T.B["b21"], VILLAIN_POS, 0.0, "talk", "panic", "villain_gold_dark_aura"),
                    kf(T.B["b22"], VILLAIN_POS, 0.0, "talk", "panic", "villain_gold_dark_aura"),
                    *hold(T.E["b22"], S6, VILLAIN_POS, 0.0, "float", "panic", "villain_gold_dark_aura"),
                ],
            },
        },

        # =========================================================================
        # FINAL CLIFFHANGER (S6..END):
        # Slow zoom toward Pickles & pulsing golden symbol -> immediate cut to black
        # with "WHAT IS PICKLES REALLY?" + deep mysterious heartbeat.
        # =========================================================================
        {
            "id": "scene_06_cliffhanger",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#05030C",
            "skyCrack": True,
            "smokeDust": True,
            "cutToBlack": {
                "startFrame": S_BLACK,
                "text": "WHAT IS PICKLES REALLY?",
            },
            "startFrame": S6,
            "endFrame": END,
            "cameraShots": [
                # Slow dramatic zoom toward Pickles & pulsing awakened symbol
                shot(S6, M_B23, [-3.8, 3.8, 8.2], [-3.1, 3.9, 6.4], [-2.5, 3.6, 0.4], [-2.5, 3.7, 0.4], 46),
                shot(M_B23, S_BLACK, [-3.1, 3.9, 6.4], [-2.6, 4.0, 4.6], [-2.5, 3.7, 0.4], [-2.5, 3.8, 0.4], 42),
                # Pure black screen hold for "WHAT IS PICKLES REALLY?"
                shot(S_BLACK, END, [-2.6, 4.0, 4.6], [-2.6, 4.0, 4.6], [-2.5, 3.8, 0.4], [-2.5, 3.8, 0.4], 42),
            ],
            "characters": {
                "pickles": hold(S6, END, PICKLES_POS, 0.0, "idle", "cool", "golden_awakened_symbol"),
                "chad": hold(S6, END, CHAD_GUARD, face(CHAD_GUARD, PICKLES_POS), "idle", "shocked"),
                "villain": hold(S6, END, VILLAIN_POS, 0.0, "float", "panic", "villain_gold_dark_aura"),
            },
        },
    ]
