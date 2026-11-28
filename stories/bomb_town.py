# stories/bomb_town.py — "THE TOWN ON A BOMB"
# Locations: bomb_town (BombTown.tsx), gaming_room (GamingRoom.tsx), street.
# Villain actor key: dr_doom. Billboard live mode uses an animated Dr. Doom broadcast.
# BombTown scene key `variant`: "gta" = all billboards show the GTA board photo, "live" = villain live on billboards.
import math
import os
import sys
from shorts.scene import HALF, OFF, kf, shot, face, cover, split_shots

_STORY_DIR = os.path.dirname(os.path.abspath(__file__))
if _STORY_DIR not in sys.path:
    sys.path.insert(0, _STORY_DIR)
from cast_library import pick

PI = math.pi
TITLE = "THE TOWN ON A BOMB"

AUD = "public/bomb_town_dialogue.mp3"
BEATS = [
    {"id": "b1",  "text": "In this town, everyone lives on top of a giant bomb.", "audio": (AUD, 0.00, 2.86), "pause": 0.08},
    {"id": "b2",  "text": "Dr. Doom controls it, so everyone pays him tax and works for him.", "audio": (AUD, 3.12, 6.14), "pause": 0.08},
    {"id": "b3",  "text": "Then, on November nineteenth, GTA Six came out.", "audio": (AUD, 6.44, 8.92), "pause": 0.10},
    {"id": "b4",  "text": "The whole town quit their jobs to play it.", "audio": (AUD, 9.22, 10.94), "pause": 0.08},
    {"id": "b5",  "text": "Everyone played day and night. Even Dr. Doom played for five days straight.", "audio": (AUD, 11.18, 14.79), "pause": 0.08},
    {"id": "b6",  "text": "Then he suddenly remembered nobody worshipped him anymore.", "audio": (AUD, 15.12, 17.71), "pause": 0.10},
    {"id": "b7",  "text": "So every billboard in the city went live.", "audio": (AUD, 17.97, 19.76), "pause": 0.08},
    {"id": "b8",  "text": "I will blow up this city!", "audio": (AUD, 20.01, 21.62), "voice": "am_adam", "pause": 0.12},
    {"id": "b9",  "text": "People ran everywhere, screaming.", "audio": (AUD, 21.88, 23.47), "pause": 0.08},
    {"id": "b10", "text": "He pressed the button, and nothing happened.", "audio": (AUD, 23.74, 25.87), "pause": 0.10},
    {"id": "b10_wait", "text": "", "audio": ("public/sfx_bomb_fail.wav", 0.0, 1.5), "pause": 0.10},
    {"id": "b11", "text": "He pressed it again, and again, and again.", "audio": (AUD, 26.21, 28.14), "pause": 0.08},
    {"id": "b12", "text": "The bomb had rotted away after all those years.", "audio": (AUD, 28.44, 30.25), "pause": 0.12},
    {"id": "b13", "text": "So the town caught him and locked him in jail.", "audio": (AUD, 30.52, 32.52), "pause": 0.10},
    {"id": "b14", "text": "This city is safe, but you are not. GTA Six will not pay your bills. So go get a", "audio": (AUD, 32.75, 38.24), "pause": 0.18},
    {"id": "w1",  "text": "JOB!", "audio": (AUD, 38.25, 38.92), "voice": "am_michael", "shout": True, "pause": 0.5},
]

MUSIC = {"file": "music/fallen-down.mp3", "under_voice": 0.022, "gaps": 0.05,
         "dropouts": [("b10", "b12.end")]}

SFX = [
    ("b1", "bell_low"), ("b2+0.3", "pop"),
    ("b3", "ding_dong"), ("b3+0.3", "sparkle"), ("b4", "whoosh"), ("b5+0.2", "pop_down"),
    ("b6+0.4", "impact"), ("b7", "riser", {"dur": 2.0}), ("b8", "bell_low"),
    ("b9", "whoosh"),
    ("b10+0.8", "thud"), ("b10_wait", "sad"),
    ("b11+0.2", "thud"), ("b11+0.9", "thud"), ("b11+1.6", "thud"),
    ("b12", "sad"),
    ("b13", "thud"), ("b13+0.8", "laugh"),
    ("b14.end-0.4", "riser", {"dur": 0.4}),
    ("w1", "impact"), ("w1+0.1", "reveal"), ("w1+0.5", "twist"),
]

# Everyone comes from stories/cast_library.py (saved for reuse in other videos). "pickles" = main character / narrator.
CAST = pick("pickles", "dr_doom", "baker", "banker", "police_officer", "police_chief",
            "mailman", "farmer", "grandma", "kid_gamer")


def H(a, b, pos, rot, anim, expr, prop=None):
    """stand still from frame a to b"""
    return [kf(a, pos, rot, anim, expr, prop), kf(b, pos, rot, anim, expr, prop)]


def scenes(T):
    B, f = T.B, T.f
    s2, s3, s4, s5, s6 = B["b2"] - 1, B["b3"] - 1, B["b4"] - 1, B["b5"] - 1, B["b6"] - 1
    s7, s9, s10, s12 = B["b7"] - 1, B["b9"] - 1, B["b10"] - 1, B["b12"] - 1
    s13, s14 = B["b13"] - 1, B["b14"] - 1
    b8_cut = B["b8"] - 1
    tail = B["w1"] - 2                # punch-in lands right on JOB! (>= 1 s)

    # ---- camera makers (all pulled back: dist >= 14 / fov 52-62 so full characters & surroundings are visible)
    def aerial_a(a, b): return shot(a, b, [-30, 70, 95], [-20, 64, 85], [10, -12, 0], [10, -12, 0], 58)
    def aerial_b(a, b): return shot(a, b, [30, 55, 90], [22, 50, 80], [10, -8, 0], [10, -8, 0], 56)
    # FULL CITY VIEW for the GTA 6 launch (whole town + bomb in frame, all billboards show the GTA board)
    def full_city_a(a, b): return shot(a, b, [0, 95, 175], [0, 88, 160], [0, -2, 0], [0, 0, 0], 62)
    def full_city_b(a, b): return shot(a, b, [-40, 60, 130], [-25, 58, 120], [0, 25, -5], [0, 25, -5], 60)
    def plaza_wide(a, b): return shot(a, b, [0, 6.2, 9.2], [2.5, 5.8, 8.8], [1, 3.2, -1.5], [1, 3.2, -1.5], 62)
    def plaza_villain(a, b): return shot(a, b, [12, 6.2, 8.2], [10, 5.8, 7.6], [0, 3.4, -1.5], [0, 3.4, -1.5], 56)
    def plaza_worker(a, b): return shot(a, b, [-11, 6.2, 8.2], [-9, 5.8, 7.6], [2, 3.4, -1.5], [2, 3.4, -1.5], 56)
    def street_run(a, b): return shot(a, b, [-2, 6.5, 20], [2, 6.2, 18], [0, 3.2, 0], [0, 3.2, 0], 60)
    # gaming room (3 stations: x -5.0, 0, 5.0, players stand at z 0.4 in front of the chairs)
    def gr_wide(a, b): return shot(a, b, [0, 7.5, 21], [1, 7.0, 19], [0, 4.2, -2], [0, 4.2, -2], 58)
    def gr_side(a, b): return shot(a, b, [-12, 6.5, 14], [-10, 6.0, 12], [0, 4.0, -2], [0, 4.0, -2], 56)
    def gr_screens(a, b): return shot(a, b, [-5, 6.8, 15.5], [5, 6.8, 15.5], [0, 4.8, -2.5], [0, 4.8, -2.5], 54)
    def gr_villain(a, b): return shot(a, b, [6, 6.2, 13.5], [4, 5.8, 12.0], [0, 4.0, 0.4], [0, 4.0, 0.4], 54)
    def look_up_main(a, b): return shot(a, b, [-9, 40, 44], [-9, 44, 34], [-9, 66, -9], [-9, 68, -9], 54)
    def look_up_wall(a, b): return shot(a, b, [14, 30, 38], [14, 31, 31], [14, 33, -8.6], [14, 33, -8.6], 54)
    def city_live(a, b): return shot(a, b, [10, 35, 74], [6, 38, 66], [6, 38, -10], [6, 40, -10], 58)
    def crowd_wide(a, b): return shot(a, b, [0, 5.5, 9.2], [2, 5.2, 8.6], [4, 3.0, -0.5], [6, 3.0, -0.5], 62)
    def crowd_low(a, b): return shot(a, b, [-9, 3.2, 8.2], [-3, 3.4, 7.8], [4, 3.0, 0], [8, 3.0, 0], 60, 0.05)
    def trig_wide(a, b): return shot(a, b, [56, 6.5, 8.8], [53, 6.0, 8.2], [43, 3.5, 2.2], [43, 3.5, 2.2], 58)
    def trig_villain(a, b): return shot(a, b, [54, 5.8, 8.6], [52, 5.5, 8.2], [42.5, 3.5, 2.2], [42.5, 3.5, 2.2], 54)
    def trig_button(a, b): return shot(a, b, [48, 5.2, 8.5], [46.5, 4.8, 7.8], [43, 3.2, 2.2], [43, 3.2, 2.2], 52, 0.05)
    def bomb_side(a, b): return shot(a, b, [10, -12, 58], [18, -14, 52], [22, -23, 22], [22, -23, 22], 58, 0.05)
    def bomb_low(a, b): return shot(a, b, [30, -16, 46], [26, -18, 42], [22, -23, 22], [22, -23, 22], 52)
    def jail_wide(a, b): return shot(a, b, [43, 7.0, 36], [44, 6.5, 33], [43, 3.5, 14], [43, 3.5, 14], 56)
    def jail_villain(a, b): return shot(a, b, [47, 5.5, 29], [47, 5.2, 27], [47, 3.8, 13], [47, 3.8, 13], 52)
    def jail_crowd(a, b): return shot(a, b, [35, 6.0, 32], [37, 5.8, 30], [41, 3.8, 16], [41, 3.8, 16], 54)
    def hero_wide(a, b): return shot(a, b, [8, 5.4, 9.2], [5, 5.2, 8.8], [0, 3.4, 0.8], [0, 3.4, 0.8], 58)
    def hero_close(a, b): return shot(a, b, [-6, 5.0, 8.8], [-3, 4.8, 8.4], [0, 3.4, 0.8], [0, 3.4, 0.8], 54)
    def hero_shout(a, b): return shot(a, b, [0, 4.8, 8.5], [0, 4.6, 7.8], [0, 3.4, 0.8], [0, 3.4, 0.8], 52, 0.08)

    VP = [41.5, 0, 2.5]                   # villain standing right at the trigger console
    VR = face(VP, [44, 0, 2])
    LEFT, RIGHT = PI - 0.8, -(PI - 0.8)    # gamers turned 3/4 toward the screens (back mostly to camera)

    return [
        # 1. HOOK — aerial of the town on the bomb
        {"id": "hook", "location": "bomb_town", "startFrame": 0, "endFrame": s2,
         "cameraShots": cover(0, s2, [aerial_a, aerial_b]), "characters": {}},

        # 2. tax — villain collects tax from a baker and a banker
        {"id": "tax", "location": "bomb_town", "startFrame": s2, "endFrame": s3,
         "cameraShots": cover(s2, s3, [plaza_wide, plaza_villain, plaza_worker]),
         "characters": {
             "dr_doom": H(s2, s3, [-3, 0, -1.5], HALF, "talk", "smile", "clipboard"),
             "baker": H(s2, s3, [3.2, 0, -1.5], -HALF, "idle", "sad"),
             "banker": H(s2, s3, [8, 0, -1.5], -HALF, "idle", "sad")}},

        # 3. GTA 6 launch — FULL CITY VIEW, every billboard shows gta6lauchboardref
        {"id": "gta_launch", "location": "bomb_town", "variant": "gta", "startFrame": s3, "endFrame": s4,
         "cameraShots": cover(s3, s4, [full_city_a, full_city_b]), "characters": {}},

        # 4. everybody quits and runs to play (same speed so spacing never shrinks)
        {"id": "quit", "location": "street", "startFrame": s4, "endFrame": s5,
         "cameraShots": cover(s4, s5, [street_run]),
         "characters": {
             "police_officer": [kf(s4, [-9, 0, 0.5], HALF, "sprint", "laugh", "backpack"),
                                kf(s5, [9, 0, 0.5], HALF, "sprint", "laugh", "backpack")],
             "baker": [kf(s4, [-14.5, 0, 2.8], HALF, "sprint", "laugh"),
                       kf(s5, [3.5, 0, 2.8], HALF, "sprint", "laugh")],
             "banker": [kf(s4, [-20, 0, -1.5], HALF, "sprint", "laugh"),
                        kf(s5, [-2, 0, -1.5], HALF, "sprint", "laugh")]}},

        # 5. all in the gaming room, villain too — every monitor shows gta6ref2
        {"id": "game", "location": "gaming_room", "isNight": True, "startFrame": s5, "endFrame": s6,
         "cameraShots": split_shots(s5, s6, [gr_wide, gr_screens, gr_villain]),
         "characters": {
             "baker": H(s5, s6, [-5.0, 0, 0.4], LEFT, "stare_palms", "laugh"),
             "dr_doom": H(s5, s6, [0, 0, 0.4], PI, "stare_palms", "deadpan"),
             "police_officer": H(s5, s6, [5.0, 0, 0.4], RIGHT, "stare_palms", "laugh")}},

        # 6. remembers worship — freezes, then turns to the camera (shocked -> angry)
        {"id": "remember", "location": "gaming_room", "isNight": True, "startFrame": s6, "endFrame": s7,
         "cameraShots": cover(s6, s7, [gr_villain, gr_wide]),
         "characters": {
             "baker": H(s6, s7, [-5.0, 0, 0.4], LEFT, "stare_palms", "laugh"),
             "police_officer": H(s6, s7, [5.0, 0, 0.4], RIGHT, "stare_palms", "laugh"),
             "dr_doom": [kf(s6, [0, 0, 0.4], PI, "stare_palms", "deadpan"),
                            kf(f("b6+0.4"), [0, 0, 0.4], PI, "idle", "deadpan"),
                            kf(f("b6+1.1"), [0, 0, 0.4], 0, "point", "shocked"),
                            kf(f("b6+1.6"), [0, 0, 0.4], 0, "point", "angry"),
                            kf(s7, [0, 0, 0.4], 0, "point", "angry")]}},

        # 7+8. billboards go live on b7, then Dr. Doom speaks on b8 before scene shifts to panic
        {"id": "live", "location": "bomb_town", "variant": "live", "isNight": True, "startFrame": s7, "endFrame": s9,
         "cameraShots": [city_live(s7, b8_cut), look_up_main(b8_cut, s9)],
         "characters": {}},

        # 9. panic — mailman, farmer, grandma, kid run (same speed)
        {"id": "panic", "location": "bomb_town", "variant": "live", "isNight": True, "startFrame": s9, "endFrame": s10,
         "cameraShots": cover(s9, s10, [crowd_wide, crowd_low]),
         "characters": {
             "mailman": [kf(s9, [-10, 0, -1.5], HALF, "sprint", "panic"), kf(s10, [12, 0, -1.5], HALF, "sprint", "panic")],
             "farmer": [kf(s9, [-5, 0, 2], HALF, "sprint", "panic"), kf(s10, [17, 0, 2], HALF, "sprint", "panic")],
             "grandma": [kf(s9, [-1, 0, -2.5], HALF, "sprint", "panic"), kf(s10, [21, 0, -2.5], HALF, "sprint", "panic")],
             "kid_gamer": [kf(s9, [4, 0, 3], HALF, "sprint", "panic"), kf(s10, [26, 0, 3], HALF, "sprint", "panic")]}},

        # 10+wait+11. presses the button, 1.5s fail pause, then 3 frustrated presses
        {"id": "press", "location": "bomb_town", "variant": "press", "isNight": True, "startFrame": s10, "endFrame": s12,
         "cameraShots": [trig_wide(s10, B["b10_wait"]), trig_villain(B["b10_wait"], B["b11"])] + split_shots(B["b11"], s12, [trig_button, trig_villain]),
         "characters": {"dr_doom": [
             kf(s10, [39.5, 0, 3.2], VR, "sprint", "cool"),
             kf(f("b10+0.5"), VP, VR, "idle", "cool"),
             kf(f("b10+0.8"), VP, VR, "point_down", "cool", rx=0.20),
             kf(f("b10+1.4"), VP, VR, "idle", "shocked", rx=0.0),
             kf(B["b10_wait"], VP, VR, "idle", "shocked", rx=0.0),
             kf(B["b11"], VP, VR, "idle", "angry", rx=0.0),
             kf(f("b11+0.2"), VP, VR, "point_down", "angry", rx=0.22),
             kf(f("b11+0.6"), VP, VR, "idle", "angry", rx=0.0),
             kf(f("b11+0.9"), VP, VR, "point_down", "angry", rx=0.22),
             kf(f("b11+1.3"), VP, VR, "idle", "angry", rx=0.0),
             kf(f("b11+1.6"), VP, VR, "point_down", "angry", rx=0.22),
             kf(s12, VP, VR, "idle", "angry", rx=0.0)]}},

        # 12. bomb rotted
        {"id": "rotted", "location": "bomb_town", "variant": "rotted", "isNight": True, "startFrame": s12, "endFrame": s13,
         "cameraShots": cover(s12, s13, [bomb_side, bomb_low]), "characters": {}},

        # 13. jailed by the police
        {"id": "jail", "location": "bomb_town", "startFrame": s13, "endFrame": s14,
         "cameraShots": cover(s13, s14, [jail_wide, jail_crowd, jail_villain]),
         "characters": {
             "dr_doom": H(s13, s14, [47, 0, 13], 0, "sad_down", "sad"),
             "police_officer": H(s13, s14, [36.5, 0, 18], face([36.5, 0, 18], [47, 0, 13]), "point", "angry"),
             "police_chief": H(s13, s14, [41.5, 0, 18.4], face([41.5, 0, 18.4], [47, 0, 13]), "point", "laugh")}},

        # 14+JOB. Pickles to camera
        {"id": "end", "location": "bomb_town", "startFrame": s14, "endFrame": T.END,
         "cameraShots": cover(s14, tail, [hero_wide, hero_close]) + [hero_shout(tail, T.END)],
         "characters": {"pickles": [
             kf(s14, [0, 0, 0.8], 0, "talk", "smile"),
             kf(f("b14+3.0"), [0, 0, 0.8], 0, "talk", "cool"),
             kf(f("b14.end-0.7"), [0, 0, 0.8], 0, "point", "angry"),
             kf(T.END, [0, 0, 0.8], 0, "point", "angry")]}},
    ]
