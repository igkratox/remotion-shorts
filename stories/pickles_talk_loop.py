"""Pickles Seamless Talking Loop (4.7s) — Reusable B-roll / Avatar clip for voiceovers.

- Duration: ~4.71s (80 frames @ 17fps -> 1080x1920 @ 30fps)
- Seamless Loop: Frame 0 and the final frame have identical camera and joint angles + matching motion direction,
  so repeating the clip back-to-back produces zero cut feel.
- No voiceover, no captions, no end card, no overhead UI.
"""
from shorts.scene import hold, shot

TITLE = "PICKLES TALK LOOP"
OUTPUT_PATH = "out/pickles_talk_loop.mp4"
HIDE_CAPTIONS = True
END_CARD_TEXT = None

BEATS = [
    {"id": "b1", "text": "", "silent_dur": 4.10, "pause": 0.0},
]

MUSIC = None
SFX = []

CAST = {
    "pickles": "pickles",
}


def scenes(T):
    END = T.END
    return [
        {
            "id": "scene_01",
            "location": "school_exterior",
            "schoolName": "SUPERPOWER HIGH",
            "startFrame": 0,
            "endFrame": END,
            "cameraShots": [
                # Locked medium-closeup framing so start frame and end frame match 100% seamlessly
                shot(0, 40, [0.0, 4.55, 6.8], [0.0, 4.55, 6.8], [0.0, 4.15, 1.0], [0.0, 4.15, 1.0], 44),
                shot(40, END, [0.0, 4.55, 6.8], [0.0, 4.55, 6.8], [0.0, 4.15, 1.0], [0.0, 4.15, 1.0], 44),
            ],
            "characters": {
                "pickles": hold(0, END, [0.0, 0.0, 1.0], 0.0, "talk", "smile", prop="none"),
            },
        },
    ]
