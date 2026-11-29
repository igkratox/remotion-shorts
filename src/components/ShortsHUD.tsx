import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { RobloxShortStory } from '../types/schema';

export const ShortsHUD: React.FC<{ story: RobloxShortStory }> = ({ story }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const currentCaption = story.captions.find(
    (c) => frame >= c.startFrame && frame <= c.endFrame
  );

  // Fast pop-in spring for word-by-word / short-phrase subtitle (matching reference shorts)
  const captionLocalFrame = currentCaption ? Math.max(0, frame - currentCaption.startFrame) : 0;
  const pop = spring({
    frame: captionLocalFrame,
    fps,
    config: { damping: 14, stiffness: 280, mass: 0.45 },
  });

  const scale = interpolate(pop, [0, 1], [0.86, 1.0]);

  const words = currentCaption ? currentCaption.text.trim().split(/\s+/) : [];
  const captionDuration = currentCaption
    ? Math.max(1, currentCaption.endFrame - currentCaption.startFrame + 1)
    : 1;
  const activeWordIdx = currentCaption
    ? Math.min(
        words.length - 1,
        Math.floor((captionLocalFrame / captionDuration) * words.length)
      )
    : -1;

  // End card text (e.g. "Part 2 below") shown during the last 2.5 seconds
  const endCardThreshold = story.durationInFrames - Math.round(2.5 * fps);
  const showEndCard = (story.endCardText || story.hideCaptions) && frame >= endCardThreshold;
  const endCardText = story.endCardText || 'Part 2 below';

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        fontFamily: "'Inter', 'Segoe UI', 'Arial Black', sans-serif",
      }}
    >
      {!story.hideCaptions && currentCaption && (
        <div
          style={{
            position: 'absolute',
            left: 60,
            right: 60,
            top: '68%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            transform: `scale(${scale})`,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0 26px',
              fontSize: 78,
              fontWeight: 900,
              textAlign: 'center',
              lineHeight: 1.15,
              letterSpacing: '-1.5px',
              WebkitTextStroke: '16px #000000',
              paintOrder: 'stroke fill',
              textShadow: '0 8px 24px rgba(0, 0, 0, 0.9)',
              padding: '8px 16px',
            }}
          >
            {words.map((word, idx) => {
              const isActive = idx === activeWordIdx;
              return (
                <span
                  key={`${currentCaption.startFrame}_${idx}`}
                  style={{
                    color: isActive ? '#FDE047' : '#FFFFFF',
                    transform: isActive ? 'scale(1.07)' : 'scale(1)',
                    display: 'inline-block',
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {showEndCard && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: '14%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              color: '#FDE047',
              fontSize: 68,
              fontWeight: 900,
              textAlign: 'center',
              letterSpacing: '0.5px',
              WebkitTextStroke: '12px #000000',
              paintOrder: 'stroke fill',
              textShadow: '0 8px 30px rgba(0, 0, 0, 0.95)',
              padding: '12px 36px',
              backgroundColor: 'rgba(0, 0, 0, 0.65)',
              borderRadius: '24px',
              border: '3px solid #FDE047',
            }}
          >
            {endCardText}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
