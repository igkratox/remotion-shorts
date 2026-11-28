"""PicklesVerse Part 5 — THE ORIGIN POWER (Direct Continuation of Part 4)."""
from shorts.scene import HALF, OFF, close_up, cover, face, hold, kf, medium, shot, split_shots, wide

TITLE = "PICKLES PART 5: THE ORIGIN POWER"
OUTPUT_PATH = "out/pickles_part5.mp4"
HIDE_CAPTIONS = False
END_CARD_TEXT = None

AUDIO = "/storage/emulated/0/voicefile/Pickle Sick Superpower/part 5/lv_0_20261117033411.mp3"

BEATS = [
    # ====================================================
    # SCENE 1 — THE SYMBOL
    # ====================================================
    {"id": "b1", "text": "That symbol...",
     "audio": (AUDIO, 0.05, 0.85), "pause": 0.08},
    {"id": "b2", "text": "It wasn't just a power.",
     "audio": (AUDIO, 0.85, 2.25), "pause": 0.08},
    {"id": "b3", "text": "It was something much older.",
     "audio": (AUDIO, 2.25, 3.82), "pause": 0.14},
    {"id": "b4", "text": "Boss... what exactly is happening to you?",
     "audio": (AUDIO, 19.30, 21.70), "pause": 0.14},
    {"id": "b5", "text": "I... I don't know.",
     "audio": (AUDIO, 4.12, 5.50), "pause": 0.10},
    {"id": "b6", "text": "But I can feel everything.",
     "audio": (AUDIO, 5.62, 6.96), "pause": 0.10},
    {"id": "b7", "text": "The ground...",
     "audio": (AUDIO, 7.24, 7.96), "pause": 0.08},
    {"id": "b8", "text": "The air...",
     "audio": (AUDIO, 8.04, 8.62), "pause": 0.08},
    {"id": "b9", "text": "Even his energy.",
     "audio": (AUDIO, 8.86, 9.76), "pause": 0.16},

    # ====================================================
    # SCENE 2 — THE VILLAIN'S FEAR
    # ====================================================
    {"id": "b10", "text": "No...",
     "audio": (AUDIO, 49.60, 50.25), "pause": 0.08},
    {"id": "b11", "text": "This is impossible!",
     "audio": (AUDIO, 50.25, 52.45), "pause": 0.12},
    {"id": "b12", "text": "What's wrong?",
     "audio": (AUDIO, 10.02, 10.62), "pause": 0.06},
    {"id": "b13", "text": "You look scared.",
     "audio": (AUDIO, 10.70, 11.46), "pause": 0.12},
    {"id": "b14", "text": "You have no idea what you've awakened!",
     "audio": (AUDIO, 52.45, 55.50), "pause": 0.10},
    {"id": "b15", "text": "That power was supposed to be sealed forever!",
     "audio": (AUDIO, 56.25, 58.60), "pause": 0.12},
    {"id": "b16", "text": "Wait... sealed?",
     "audio": (AUDIO, 22.44, 23.80), "pause": 0.10},
    {"id": "b17", "text": "Boss, what is he talking about?",
     "audio": (AUDIO, 24.24, 25.86), "pause": 0.12},
    {"id": "b18", "text": "I destroyed kingdoms searching for that power!",
     "audio": (AUDIO, 59.00, 61.90), "pause": 0.10},
    {"id": "b19", "text": "And now... it has chosen YOU?!",
     "audio": (AUDIO, 62.25, 65.05), "shout": True, "pause": 0.10},
    {"id": "b19_launch", "text": "", "silent_dur": 1.10, "pause": 0.04},

    # ====================================================
    # SCENE 3 — THE FIRST TRUE POWER
    # ====================================================
    {"id": "b20", "text": "CHAD! GET BACK!",
     "audio": (AUDIO, 11.60, 12.56), "shout": True, "pause": 0.08},
    {"id": "b20_wave", "text": "", "silent_dur": 1.15, "pause": 0.05},
    {"id": "b21", "text": "B-BOSS?!",
     "audio": (AUDIO, 26.40, 27.56), "shout": True, "pause": 0.08},
    {"id": "b22", "text": "YOU STOPPED IT!",
     "audio": (AUDIO, 27.76, 28.88), "shout": True, "pause": 0.14},
    {"id": "b23", "text": "I didn't even... I didn't even try!",
     "audio": (AUDIO, 12.62, 14.22), "pause": 0.14},
    {"id": "b24", "text": "Impossible...",
     "audio": (AUDIO, 66.00, 66.85), "pause": 0.10},
    {"id": "b25", "text": "You can erase my energy?!",
     "audio": (AUDIO, 67.40, 70.15), "pause": 0.16},

    # ====================================================
    # SCENE 4 — THE NAME OF THE POWER
    # ====================================================
    {"id": "b26", "text": "That energy...",
     "audio": (AUDIO, 71.35, 72.15), "pause": 0.08},
    {"id": "b27", "text": "It can't be!",
     "audio": (AUDIO, 72.55, 73.40), "pause": 0.12},
    {"id": "b28", "text": "Then tell me.",
     "audio": (AUDIO, 14.28, 14.90), "pause": 0.08},
    {"id": "b29", "text": "What is this power?",
     "audio": (AUDIO, 15.04, 16.02), "pause": 0.14},
    {"id": "b30", "text": "It's the Origin...",
     "audio": (AUDIO, 73.85, 74.95), "pause": 0.10},
    {"id": "b31", "text": "The first power that ever existed.",
     "audio": (AUDIO, 75.45, 77.70), "pause": 0.12},
    {"id": "b32", "text": "The first power?!",
     "audio": (AUDIO, 29.14, 30.40), "pause": 0.12},
    {"id": "b33", "text": "Before the Dragon...",
     "audio": (AUDIO, 78.60, 79.65), "pause": 0.08},
    {"id": "b34", "text": "Before every superpower...",
     "audio": (AUDIO, 80.10, 82.10), "pause": 0.10},
    {"id": "b35", "text": "There was only ONE source.",
     "audio": (AUDIO, 82.55, 84.85), "pause": 0.10},
    {"id": "b36", "text": "And that source belongs to no one!",
     "audio": (AUDIO, 85.20, 88.05), "pause": 0.16},

    # ====================================================
    # SCENE 5 — SOMETHING IS COMING
    # ====================================================
    {"id": "b37", "text": "Boss... look behind you!",
     "audio": (AUDIO, 30.88, 32.64), "pause": 0.16},
    {"id": "b38", "text": "What... is that?",
     "audio": (AUDIO, 16.18, 17.24), "pause": 0.14},
    {"id": "b39", "text": "NO! Not now!",
     "audio": (AUDIO, 88.05, 90.55), "shout": True, "pause": 0.08},
    {"id": "b40", "text": "It can't be opening!",
     "audio": (AUDIO, 90.55, 93.55), "shout": True, "pause": 0.14},
    {"id": "b41", "text": "You mean... you don't know what's coming?!",
     "audio": (AUDIO, 33.18, 35.46), "pause": 0.12},
    {"id": "b42", "text": "Nobody knows!",
     "audio": (AUDIO, 93.85, 95.35), "shout": True, "pause": 0.08},
    {"id": "b43", "text": "Because nobody has ever survived its arrival!",
     "audio": (AUDIO, 95.40, 97.60), "pause": 0.22},

    # ====================================================
    # FINAL CLIFFHANGER — THE FIRST VOICE
    # ====================================================
    {"id": "b44", "text": "At last...",
     "audio": (AUDIO, 36.68, 38.40), "pause": 0.14},
    {"id": "b45", "text": "I've found you.",
     "audio": (AUDIO, 38.98, 41.16), "pause": 0.16},
    {"id": "b46", "text": "Who... are you?",
     "audio": (AUDIO, 17.42, 18.50), "pause": 0.16},
    {"id": "b47", "text": "The one who created the Origin.",
     "audio": (AUDIO, 41.22, 44.42), "pause": 0.12},
    {"id": "b48", "text": "And the one who should never have let you awaken.",
     "audio": (AUDIO, 44.60, 48.72), "pause": 0.18},
    {"id": "b49", "text": "", "silent_dur": 2.40, "pause": 0.05},
]

MUSIC = {
    "file": "music/fallen-down.mp3",
    "under_voice": 0.012,
    "gaps": 0.025,
    "dropouts": [("b20_wave", "b21.end"), ("b44", "b49.end")],
}

SFX = [
    # Scene 1: Golden symbol resonance & floating rocks
    ("b1+0.1", "sparkle", {"vol": 1.1}),
    ("b3+0.2", "bell_low", {"vol": 1.05}),
    ("b4+0.2", "whoosh", {"dur": 0.6, "vol": 0.85}),
    ("b6+0.1", "sparkle", {"vol": 1.15}),
    ("b9+0.1", "riser", {"dur": 0.9, "vol": 0.95}),

    # Scene 2: Villain's fear & dark projectile launch
    ("b10", "bell_low", {"vol": 1.2}),
    ("b11+0.2", "thunder", {"dur": 1.1, "vol": 1.1}),
    ("b14+0.2", "whoosh", {"dur": 0.7, "vol": 0.95}),
    ("b18", "riser", {"dur": 2.4, "vol": 1.2}),
    ("b19+1.6", "dragon_breath", {"dur": 1.4, "vol": 1.25}),
    ("b19_launch", "whoosh", {"dur": 0.8, "vol": 1.5}),

    # Scene 3: Golden circular wave stops & erases dark energy!
    ("b20", "impact", {"vol": 1.15}),
    ("b20_wave", "impact", {"vol": 1.9}),
    ("b20_wave+0.05", "reveal", {"vol": 1.45}),
    ("b20_wave+0.2", "sparkle", {"vol": 1.3}),
    ("b22+0.1", "reveal", {"vol": 1.1}),
    ("b24+0.1", "bell_low", {"vol": 1.2}),

    # Scene 4: Origin lore & ground trembling
    ("b26+0.1", "bell_low", {"vol": 1.15}),
    ("b30+0.2", "sparkle", {"vol": 1.2}),
    ("b33+0.1", "thunder", {"dur": 1.4, "vol": 1.0}),
    ("b35+0.2", "riser", {"dur": 2.2, "vol": 1.25}),
    ("b36+0.4", "thunder", {"dur": 1.8, "vol": 1.3}),

    # Scene 5: Gigantic golden sky crack & upward wind
    ("b37", "reveal", {"vol": 1.35}),
    ("b37+0.2", "thunder", {"dur": 1.6, "vol": 1.25}),
    ("b38+0.1", "sparkle", {"vol": 1.25}),
    ("b39", "impact", {"vol": 1.3}),
    ("b42", "thunder", {"dur": 1.5, "vol": 1.35}),

    # Final Cliffhanger: Mysterious Voice + flash + cut to black
    ("b44", "bell_low", {"vol": 1.4}),
    ("b45+0.2", "sparkle", {"vol": 1.1}),
    ("b47+0.2", "riser", {"dur": 2.8, "vol": 1.3}),
    ("b48.end-0.1", "impact", {"vol": 1.9}),
    ("b49+0.05", "twist", {"vol": 1.6}),
    ("b49+0.15", "heartbeat", {"vol": 1.85}),
    ("b49+1.25", "heartbeat", {"vol": 1.65}),
]

CAST = {
    "pickles": "pickles",
    "chad": "chad",
    "villain": "villain",
}


def scenes(T):
    # Scene boundaries
    S1 = 0
    S_B3 = T.B["b3"] - 1
    S_B4 = T.B["b4"] - 1
    S_B5 = T.B["b5"] - 1
    S_B7 = T.B["b7"] - 1

    S2 = T.B["b10"] - 1
    S_B12 = T.B["b12"] - 1
    S_B14 = T.B["b14"] - 1
    S_B16 = T.B["b16"] - 1
    S_B18 = T.B["b18"] - 1
    S_B19 = T.B["b19"] - 1
    S_LAUNCH = T.B["b19_launch"] - 1

    S3 = T.B["b20"] - 1
    S_WAVE = T.B["b20_wave"] - 1
    S_B21 = T.B["b21"] - 1
    S_B23 = T.B["b23"] - 1
    S_B24 = T.B["b24"] - 1

    S4 = T.B["b26"] - 1
    S_B28 = T.B["b28"] - 1
    S_B30 = T.B["b30"] - 1
    S_B32 = T.B["b32"] - 1
    S_B33 = T.B["b33"] - 1
    S_B35 = T.B["b35"] - 1
    S_B36 = T.B["b36"] - 1

    S5 = T.B["b37"] - 1
    S_B38 = T.B["b38"] - 1
    S_B39 = T.B["b39"] - 1
    S_B41 = T.B["b41"] - 1
    S_B42 = T.B["b42"] - 1
    S_B43 = T.B["b43"] - 1

    S6 = T.B["b44"] - 1
    S_B45 = T.B["b45"] - 1
    S_B46 = T.B["b46"] - 1
    S_B47 = T.B["b47"] - 1
    S_B48 = T.B["b48"] - 1
    S_BLACK = T.B["b49"]
    END = T.END

    # Midpoints for shots > 3.5s
    M_B14 = (S_B14 + S_B16) // 2
    M_B18 = (S_B18 + S_B19) // 2
    M_B19 = (S_B19 + S_LAUNCH) // 2
    M_B24 = (S_B24 + S4) // 2
    M_B30 = (S_B30 + S_B32) // 2
    M_B33 = (S_B33 + S_B35) // 2
    M_B36 = (S_B36 + S5) // 2
    M_B39 = (S_B39 + S_B41) // 2
    M_B47 = (S_B47 + S_B48) // 2
    M_B48 = (S_B48 + S_BLACK) // 2

    # Key actor positions (>= 4.5 studs apart at every frame!)
    PICKLES_POS = [-2.5, 0, 0.8]
    CHAD_BESIDE = [2.6, 0, 1.4]
    CHAD_FAR = [6.8, 0, 3.2]
    VILLAIN_POS = [0.0, 7.5, -5.8]
    VILLAIN_BACK = [0.0, 7.5, -8.2]

    return [
        # =====================================================================
        # SCENE 1 (S1..S2): THE SYMBOL
        # Pickles surrounded by golden energy + symbol; Chad worried; Villain
        # stunned; Pickles raises hand, golden particles & rocks float.
        # =====================================================================
        {
            "id": "scene_01_the_symbol",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#090614",
            "skyCrack": True,
            "smokeDust": True,
            "floatingDebris": {"mode": "orbit", "centerPos": PICKLES_POS},
            "startFrame": S1,
            "endFrame": S2,
            "cameraShots": [
                # Wide establishing shot continuing directly from Part 4
                shot(S1, S_B3, [-4.2, 3.6, 9.5], [-2.8, 3.8, 7.4], [-2.2, 3.5, 0.4], [-2.4, 3.7, 0.5], 48),
                # Reverse wide showing Villain stunned in sky & symbol glowing behind Pickles
                shot(S_B3, S_B4, [3.2, 3.2, 8.8], [1.8, 3.5, 7.6], [-0.5, 4.5, -2.5], [-0.5, 4.8, -2.5], 50),
                # Medium shot on Chad beside Pickles
                shot(S_B4, S_B5, [1.0, 3.8, 6.2], [1.6, 4.0, 5.2], [2.4, 3.8, 1.4], [2.6, 4.0, 1.4], 44),
                # Medium-close on Pickles looking at his hand as he raises it
                shot(S_B5, S_B7, [-4.4, 3.6, 5.8], [-3.2, 3.8, 4.4], [-2.5, 3.7, 0.8], [-2.5, 3.9, 0.8], 42),
                # Low-angle push-in as rocks & golden particles float around Pickles
                shot(S_B7, S2, [-3.8, 2.2, 5.6], [-2.8, 2.8, 4.6], [-2.5, 3.8, 0.8], [-1.5, 4.8, -1.5], 46),
            ],
            "characters": {
                "pickles": [
                    kf(S1, PICKLES_POS, 0.15, "talk", "cool", "golden_awakened_symbol"),
                    kf(S_B4, PICKLES_POS, face(PICKLES_POS, CHAD_BESIDE), "idle", "cool", "golden_awakened_symbol"),
                    kf(S_B5, PICKLES_POS, 0.15, "talk", "cool", "golden_awakened_symbol"),
                    kf(S_B7, PICKLES_POS, 0.10, "reach_hand", "cool", "golden_awakened_symbol"),
                    *hold(S_B7 + 12, S2, PICKLES_POS, 0.10, "reach_hand", "cool", "golden_awakened_symbol"),
                ],
                "chad": [
                    kf(S1, CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "idle", "shocked"),
                    kf(S_B4, CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "talk", "panic"),
                    *hold(S_B5, S2, CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "idle", "shocked"),
                ],
                "villain": hold(S1, S2, VILLAIN_POS, 0.0, "float", "shocked", "villain_gold_dark_aura"),
            },
        },

        # =====================================================================
        # SCENE 2 (S2..S3): THE VILLAIN'S FEAR
        # Villain loses confidence, steps backward, dark aura flickers,
        # gathers dark energy in both hands and launches massive attack!
        # =====================================================================
        {
            "id": "scene_02_villains_fear",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#080412",
            "skyCrack": True,
            "smokeDust": True,
            "darkProjectile": {
                "startFrame": S_LAUNCH,
                "impactFrame": S3 + 22,
                "cutToBlackFrame": S3 + 25,
                "fromPos": [0.0, 9.8, -6.2],
                "toPos": [-1.2, 3.2, -1.8],
                "noImpactOverlay": True,
            },
            "startFrame": S2,
            "endFrame": S3,
            "cameraShots": [
                # Close-up Villain disbelief -> fear
                shot(S2, S_B12, [-1.8, 17.0, 1.5], [-0.4, 17.6, 0.4], [0.0, 17.8, -5.8], [0.0, 17.8, -5.8], 40),
                # Medium Pickles: "What's wrong? You look scared."
                shot(S_B12, S_B14, [-3.8, 3.8, 5.8], [-2.9, 4.0, 4.8], [-2.5, 4.0, 0.8], [-2.5, 4.1, 0.8], 42),
                # Villain stepping back, aura unstable (split into 2 shots)
                shot(S_B14, M_B14, [2.4, 16.5, 2.2], [1.2, 17.2, 1.0], [0.0, 17.6, -6.5], [0.0, 17.8, -7.2], 44),
                shot(M_B14, S_B16, [1.2, 17.2, 1.0], [-0.8, 17.6, 0.2], [0.0, 17.8, -7.2], [0.0, 17.8, -8.2], 42),
                # Chad worried: "Wait... sealed? Boss, what is he talking about?"
                shot(S_B16, S_B18, [0.4, 3.8, 5.6], [1.4, 4.0, 4.8], [2.6, 4.0, 1.4], [2.6, 4.1, 1.4], 44),
                # Villain gathering dark energy in both hands (split)
                shot(S_B18, M_B18, [-2.2, 16.8, 0.8], [-1.0, 17.4, -0.5], [0.0, 17.8, -8.2], [0.0, 17.6, -8.2], 44),
                shot(M_B18, S_B19, [-1.0, 17.4, -0.5], [0.4, 17.6, -1.2], [0.0, 17.6, -8.2], [0.0, 17.6, -8.2], 42),
                # Villain shouting & launching attack
                shot(S_B19, M_B19, [0.4, 17.6, -1.2], [-1.6, 16.8, 1.2], [0.0, 17.6, -8.2], [0.0, 16.5, -7.8], 46, shake=0.04),
                shot(M_B19, S_LAUNCH, [-1.6, 16.8, 1.2], [-2.8, 15.0, 3.5], [0.0, 16.5, -7.8], [-0.8, 11.0, -5.0], 50, shake=0.06),
                # Wide dramatic shot of dark projectile racing toward Pickles
                shot(S_LAUNCH, S3, [4.8, 6.0, 9.5], [3.2, 5.2, 8.2], [-1.0, 5.5, -2.0], [-1.5, 4.5, -1.5], 54),
            ],
            "characters": {
                "pickles": [
                    kf(S2, PICKLES_POS, 0.1, "idle", "cool", "golden_awakened_symbol"),
                    kf(S_B12, PICKLES_POS, 0.1, "talk", "cool", "golden_awakened_symbol"),
                    *hold(S_B14, S3, PICKLES_POS, 0.1, "idle", "cool", "golden_awakened_symbol"),
                ],
                "chad": [
                    kf(S2, CHAD_BESIDE, face(CHAD_BESIDE, VILLAIN_POS), "idle", "panic"),
                    kf(S_B16, CHAD_BESIDE, face(CHAD_BESIDE, PICKLES_POS), "talk", "panic"),
                    *hold(S_B18, S3, CHAD_BESIDE, face(CHAD_BESIDE, VILLAIN_POS), "idle", "panic"),
                ],
                "villain": [
                    kf(S2, VILLAIN_POS, 0.0, "talk", "shocked", "villain_dark_aura"),
                    kf(S_B12, VILLAIN_POS, 0.0, "float", "panic", "villain_dark_aura"),
                    kf(S_B14, VILLAIN_POS, 0.0, "talk", "panic", "villain_dark_aura"),
                    kf(S_B16, VILLAIN_BACK, 0.0, "float", "angry", "villain_dark_aura"),
                    kf(S_B18, VILLAIN_BACK, 0.0, "talk", "angry", "villain_hand_charge"),
                    kf(S_B19, VILLAIN_BACK, 0.0, "talk", "angry", "villain_hand_charge"),
                    *hold(S_LAUNCH, S3, VILLAIN_BACK, 0.0, "point_down", "angry", "villain_dark_aura"),
                ],
            },
        },

        # =====================================================================
        # SCENE 3 (S3..S4): THE FIRST TRUE POWER
        # Pickles warns Chad -> Chad sprints away -> Pickles raises hand ->
        # Golden wave stops & shatters dark energy -> Origin symbol on ground!
        # =====================================================================
        {
            "id": "scene_03_first_true_power",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#0B0718",
            "skyCrack": True,
            "smokeDust": True,
            "darkProjectile": {
                "startFrame": S3,
                "impactFrame": S_WAVE + 2,
                "cutToBlackFrame": S4 + 100,
                "fromPos": [-0.8, 6.2, -3.5],
                "toPos": [-1.2, 3.2, -1.8],
                "noImpactOverlay": True,
            },
            "goldenWave": {
                "startFrame": S_WAVE,
                "endFrame": S_B21 + 6,
                "origin": [-2.5, 2.8, 0.6],
                "maxRadius": 14.0,
                "stopProjectileAt": [-1.2, 3.2, -1.8],
            },
            "groundOriginSymbol": {
                "startFrame": S_WAVE + 4,
                "pos": PICKLES_POS,
            },
            "startFrame": S3,
            "endFrame": S4,
            "cameraShots": [
                # Pickles shouting "CHAD! GET BACK!" as Chad sprints clear
                shot(S3, S_WAVE, [-3.6, 3.6, 7.8], [-1.5, 3.8, 8.6], [0.0, 3.4, 1.0], [1.5, 3.4, 1.5], 50, shake=0.05),
                # Golden circular wave bursts outward & shatters dark projectile!
                shot(S_WAVE, S_B21, [-4.8, 4.2, 8.8], [-2.5, 4.8, 10.2], [-1.8, 3.0, -0.5], [-1.8, 3.2, -0.5], 52, shake=0.08),
                # Chad amazed: "B-BOSS?! YOU STOPPED IT!"
                shot(S_B21, S_B23, [4.6, 3.6, 7.6], [5.4, 4.0, 6.4], [6.8, 3.8, 3.2], [6.8, 4.0, 3.2], 44, shake=0.04),
                # Close-up Pickles staring at his own hand in disbelief
                shot(S_B23, S_B24, [-4.2, 3.8, 4.6], [-3.2, 4.0, 3.8], [-2.5, 3.9, 0.8], [-2.5, 4.0, 0.8], 40),
                # Villain terrified: "Impossible... You can erase my energy?!" (split)
                shot(S_B24, M_B24, [-1.8, 17.0, -1.2], [-0.4, 17.6, -2.0], [0.0, 17.8, -8.2], [0.0, 17.8, -8.2], 40),
                shot(M_B24, S4, [-0.4, 17.6, -2.0], [1.0, 17.8, -2.6], [0.0, 17.8, -8.2], [0.0, 17.8, -8.2], 38),
            ],
            "characters": {
                "pickles": [
                    kf(S3, PICKLES_POS, 0.2, "talk", "panic", "golden_awakened_symbol"),
                    kf(S_WAVE, PICKLES_POS, 0.0, "reach_hand", "shocked", "golden_awakened_symbol"),
                    kf(S_B23, PICKLES_POS, 0.1, "stare_palms", "shocked", "golden_awakened_symbol"),
                    *hold(S_B24, S4, PICKLES_POS, 0.1, "stare_palms", "shocked", "golden_awakened_symbol"),
                ],
                "chad": [
                    kf(S3, CHAD_BESIDE, face(CHAD_BESIDE, CHAD_FAR), "sprint", "panic"),
                    kf(S_WAVE, CHAD_FAR, face(CHAD_FAR, PICKLES_POS), "guard", "shocked"),
                    kf(S_B21, CHAD_FAR, face(CHAD_FAR, PICKLES_POS), "talk", "shocked"),
                    *hold(S_B23, S4, CHAD_FAR, face(CHAD_FAR, PICKLES_POS), "idle", "shocked"),
                ],
                "villain": [
                    kf(S3, VILLAIN_BACK, 0.0, "float", "shocked", "villain_dark_aura"),
                    kf(S_B24, VILLAIN_BACK, 0.0, "talk", "panic", "villain_dark_aura"),
                    *hold(T.E["b25"], S4, VILLAIN_BACK, 0.0, "float", "panic", "villain_dark_aura"),
                ],
            },
        },

        # =====================================================================
        # SCENE 4 (S4..S5): THE NAME OF THE POWER
        # Villain frightened explains the Origin; Pickles & Chad listen;
        # symbol grows brighter, ground trembles, dust rises, sky distorts.
        # =====================================================================
        {
            "id": "scene_04_name_of_the_power",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#120B24",
            "skyCrack": True,
            "smokeDust": True,
            "groundOriginSymbol": {"startFrame": S4, "pos": PICKLES_POS},
            "floatingDebris": {"mode": "orbit", "centerPos": PICKLES_POS},
            "startFrame": S4,
            "endFrame": S5,
            "cameraShots": [
                # Close-up Villain's frightened face: "That energy... It can't be!"
                shot(S4, S_B28, [-1.4, 17.2, -1.8], [0.2, 17.8, -2.5], [0.0, 17.8, -8.2], [0.0, 17.9, -8.2], 38),
                # Pickles: "Then tell me. What is this power?"
                shot(S_B28, S_B30, [-4.0, 3.8, 5.2], [-2.8, 4.1, 4.2], [-2.5, 4.0, 0.8], [-2.5, 4.1, 0.8], 42),
                # Villain close-up: "It's the Origin... The first power that ever existed." (split)
                shot(S_B30, M_B30, [1.5, 17.2, -2.0], [0.4, 17.8, -2.8], [0.0, 17.9, -8.2], [0.0, 17.9, -8.2], 38),
                shot(M_B30, S_B32, [0.4, 17.8, -2.8], [-0.8, 17.9, -3.2], [0.0, 17.9, -8.2], [0.0, 17.9, -8.2], 36),
                # Chad shocked: "The first power?!" (front angle so face is clearly visible!)
                shot(S_B32, S_B33, [4.2, 3.8, 7.2], [5.2, 4.0, 6.2], [6.8, 4.0, 3.2], [6.8, 4.1, 3.2], 42),
                # Villain explaining: "Before the Dragon... Before every superpower..." (split)
                shot(S_B33, M_B33, [-1.8, 16.8, -1.5], [-0.5, 17.6, -2.4], [0.0, 17.8, -8.2], [0.0, 17.8, -8.2], 40),
                shot(M_B33, S_B35, [-0.5, 17.6, -2.4], [0.8, 17.8, -2.8], [0.0, 17.8, -8.2], [0.0, 17.8, -8.2], 40),
                # Low-angle wide on Pickles & brighter symbol as ground trembles
                shot(S_B35, S_B36, [-4.5, 2.2, 8.0], [-2.6, 2.8, 6.8], [-2.2, 3.8, 0.4], [-2.2, 4.2, 0.2], 48, shake=0.04),
                # Trembling wide shot: "And that source belongs to no one!" (split)
                shot(S_B36, M_B36, [2.8, 4.0, 9.5], [1.2, 4.8, 8.6], [-1.0, 4.5, -2.0], [-1.0, 5.2, -2.5], 50, shake=0.06),
                shot(M_B36, S5, [1.2, 4.8, 8.6], [-0.4, 5.8, 9.2], [-1.0, 5.2, -2.5], [0.0, 9.0, -5.0], 54, shake=0.08),
            ],
            "characters": {
                "pickles": [
                    kf(S4, PICKLES_POS, 0.05, "idle", "cool", "golden_awakened_symbol"),
                    kf(S_B28, PICKLES_POS, 0.05, "talk", "cool", "golden_awakened_symbol"),
                    *hold(S_B30, S5, PICKLES_POS, 0.05, "idle", "cool", "golden_awakened_symbol"),
                ],
                "chad": [
                    kf(S4, CHAD_FAR, face(CHAD_FAR, VILLAIN_BACK), "idle", "shocked"),
                    kf(S_B32, CHAD_FAR, face(CHAD_FAR, PICKLES_POS), "talk", "shocked"),
                    *hold(S_B33, S5, CHAD_FAR, face(CHAD_FAR, VILLAIN_BACK), "idle", "panic"),
                ],
                "villain": [
                    kf(S4, VILLAIN_BACK, 0.0, "talk", "panic", "villain_dark_aura"),
                    kf(S_B28, VILLAIN_BACK, 0.0, "float", "panic", "villain_dark_aura"),
                    kf(S_B30, VILLAIN_BACK, 0.0, "talk", "panic", "villain_dark_aura"),
                    kf(S_B32, VILLAIN_BACK, 0.0, "float", "panic", "villain_dark_aura"),
                    *hold(S_B33, S5, VILLAIN_BACK, 0.0, "talk", "panic", "villain_dark_aura"),
                ],
            },
        },

        # =====================================================================
        # SCENE 5 (S5..S6): SOMETHING IS COMING
        # Gigantic golden-white crack opens in sky! Wind pulls debris upward.
        # Chad turns & warns Pickles; Villain terrified, steps backward.
        # =====================================================================
        {
            "id": "scene_05_something_is_coming",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#2A1F0A",
            "smokeDust": True,
            "groundOriginSymbol": {"startFrame": S5, "pos": PICKLES_POS},
            "goldenSkyCrack": {"startFrame": S5, "showSilhouette": False},
            "floatingDebris": {"mode": "upward"},
            "startFrame": S5,
            "endFrame": S6,
            "cameraShots": [
                # Chad turning around & pointing: "Boss... look behind you!"
                shot(S5, S_B38, [4.2, 3.6, 8.2], [3.2, 4.0, 9.0], [6.0, 4.2, 2.5], [1.5, 9.5, -4.0], 52, shake=0.05),
                # Wide cinematic shot of the enormous golden-white crack in the sky
                shot(S_B38, S_B39, [-3.5, 3.2, 11.5], [-2.2, 4.5, 10.5], [-0.5, 10.5, -5.0], [0.0, 14.5, -7.5], 58, shake=0.05),
                # Villain terrified, stepping back: "NO! Not now! It can't be opening!" (split)
                shot(S_B39, M_B39, [-2.2, 16.6, -1.2], [-0.6, 17.4, -2.2], [0.0, 17.6, -8.2], [0.0, 17.6, -8.8], 42, shake=0.06),
                shot(M_B39, S_B41, [-0.6, 17.4, -2.2], [1.2, 17.6, -2.8], [0.0, 17.6, -8.8], [0.0, 17.6, -9.5], 44, shake=0.06),
                # Chad in disbelief: "You mean... you don't know what's coming?!"
                shot(S_B41, S_B42, [4.6, 3.8, 7.8], [5.4, 4.0, 6.6], [6.8, 4.0, 3.2], [6.8, 4.1, 3.2], 46),
                # Villain close-up: "Nobody knows!"
                shot(S_B42, S_B43, [-1.4, 17.2, -3.5], [0.0, 17.8, -4.2], [0.0, 17.8, -9.5], [0.0, 17.8, -9.5], 40, shake=0.05),
                # Low wide shot showing Villain small against the blinding golden sky crack
                shot(S_B43, S6, [3.5, 5.5, 10.5], [1.2, 7.0, 9.2], [0.0, 12.0, -7.5], [0.0, 15.5, -8.5], 56, shake=0.05),
            ],
            "characters": {
                "pickles": [
                    kf(S5, PICKLES_POS, 0.1, "idle", "shocked", "golden_awakened_symbol"),
                    kf(S_B38, PICKLES_POS, 3.1, "talk", "shocked", "golden_awakened_symbol"),
                    *hold(S_B39, S6, PICKLES_POS, 3.0, "idle", "shocked", "golden_awakened_symbol"),
                ],
                "chad": [
                    kf(S5, CHAD_FAR, 3.1, "point", "panic"),
                    kf(S_B38, CHAD_FAR, 3.1, "idle", "panic"),
                    kf(S_B41, CHAD_FAR, face(CHAD_FAR, VILLAIN_BACK), "talk", "panic"),
                    *hold(S_B42, S6, CHAD_FAR, 3.1, "idle", "panic"),
                ],
                "villain": [
                    kf(S5, VILLAIN_BACK, 0.0, "float", "panic", "villain_dark_aura"),
                    kf(S_B39, VILLAIN_BACK, 0.0, "talk", "panic", "villain_dark_aura"),
                    kf(S_B41, [0.0, 7.5, -9.5], 0.0, "float", "panic", "villain_dark_aura"),
                    *hold(S_B42, S6, [0.0, 7.5, -9.5], 0.0, "talk", "panic", "villain_dark_aura"),
                ],
            },
        },

        # =====================================================================
        # FINAL CLIFFHANGER (S6..END): THE FIRST VOICE
        # Crack opens wider -> Mysterious humanoid silhouette behind golden light ->
        # Camera moves toward silhouette -> Pickles extreme close-up ->
        # Symbol flashes brightly -> Immediate cut to black:
        # "THE CREATOR HAS RETURNED..."
        # =====================================================================
        {
            "id": "scene_06_cliffhanger_first_voice",
            "location": "school_exterior",
            "schoolName": "PICKLES CITY",
            "isNight": True,
            "skyColor": "#36280B",
            "smokeDust": True,
            "groundOriginSymbol": {"startFrame": S6, "pos": PICKLES_POS},
            "goldenSkyCrack": {"startFrame": S6, "widenFrame": S6, "showSilhouette": True},
            "floatingDebris": {"mode": "upward"},
            "goldFlashFrames": [S_BLACK - 5, S_BLACK],
            "cutToBlack": {
                "startFrame": S_BLACK,
                "text": "THE CREATOR HAS RETURNED...",
            },
            "startFrame": S6,
            "endFrame": END,
            "cameraShots": [
                # Slow push toward the mysterious humanoid silhouette in the golden crack
                shot(S6, S_B45, [0.0, 15.0, 8.5], [0.0, 18.0, 4.5], [0.0, 20.5, -10.5], [0.0, 21.5, -10.5], 48),
                shot(S_B45, S_B46, [0.0, 18.0, 4.5], [0.0, 19.8, 1.2], [0.0, 21.5, -10.5], [0.0, 21.5, -10.5], 44),
                # Close-up on Pickles' shocked face: "Who... are you?"
                shot(S_B46, S_B47, [-3.4, 4.1, 4.2], [-2.7, 4.2, 3.4], [-2.5, 4.2, 0.8], [-2.5, 4.2, 0.8], 38),
                # Camera slowly moves closer to the silhouette during Creator's lines (split)
                shot(S_B47, M_B47, [-1.2, 19.0, 2.5], [-0.4, 20.2, 0.0], [0.0, 21.5, -10.5], [0.0, 21.5, -10.5], 42),
                shot(M_B47, S_B48, [-0.4, 20.2, 0.0], [0.4, 20.8, -1.8], [0.0, 21.5, -10.5], [0.0, 21.5, -10.5], 40),
                shot(S_B48, M_B48, [0.4, 20.8, -1.8], [0.0, 21.2, -3.2], [0.0, 21.5, -10.5], [0.0, 21.5, -10.5], 38),
                # Extreme close-up of Pickles' shocked eyes + bright golden flash before black cut!
                shot(M_B48, S_BLACK, [-3.0, 4.25, 3.6], [-2.6, 4.3, 2.9], [-2.5, 4.3, 0.8], [-2.5, 4.3, 0.8], 38),
                # Pure black screen hold: "THE CREATOR HAS RETURNED..."
                shot(S_BLACK, END, [-2.6, 4.3, 2.9], [-2.6, 4.3, 2.9], [-2.5, 4.3, 0.8], [-2.5, 4.3, 0.8], 38),
            ],
            "characters": {
                "pickles": [
                    kf(S6, PICKLES_POS, 3.0, "idle", "shocked", "golden_awakened_symbol"),
                    kf(S_B46, PICKLES_POS, 0.05, "talk", "shocked", "golden_awakened_symbol"),
                    *hold(S_B47, END, PICKLES_POS, 0.05, "idle", "shocked", "golden_awakened_symbol"),
                ],
                "chad": hold(S6, END, CHAD_FAR, 3.1, "idle", "panic"),
                "villain": hold(S6, END, [-4.5, 7.5, -9.5], 0.0, "float", "panic", "villain_dark_aura"),
            },
        },
    ]
