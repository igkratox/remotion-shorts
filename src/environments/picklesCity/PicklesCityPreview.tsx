import React from 'react';
import * as THREE from 'three';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { CITY_CAMERAS, DEFAULT_CITY_NAME } from './cityConfig';
import { PicklesCityWorld } from './PicklesCityWorld';

const CameraRig: React.FC<{ camIndex: number }> = ({ camIndex }) => {
  const { camera } = useThree();
  const preset = CITY_CAMERAS[camIndex] ?? CITY_CAMERAS[0];

  camera.position.set(...preset.pos);
  if ('fov' in camera) {
    (camera as THREE.PerspectiveCamera).fov = preset.fov;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(...preset.target);

  return null;
};

export const PicklesCityPreview: React.FC<{ cityName?: string }> = ({
  cityName = DEFAULT_CITY_NAME,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const camIndex = Math.min(frame, CITY_CAMERAS.length - 1);
  const preset = CITY_CAMERAS[camIndex];

  return (
    <AbsoluteFill style={{ backgroundColor: '#fb923c' }}>
      <ThreeCanvas
        width={width}
        height={height}
        dpr={1}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
        camera={{ position: preset.pos, fov: preset.fov, near: 0.5, far: 600 }}
      >
        <CameraRig camIndex={camIndex} />
        <PicklesCityWorld cityName={cityName} timeOfDay="sunset" />
      </ThreeCanvas>

      {/* Clean HUD Label */}
      <div
        style={{
          position: 'absolute',
          top: 28,
          left: 32,
          padding: '12px 22px',
          borderRadius: 12,
          backgroundColor: 'rgba(15, 23, 42, 0.82)',
          border: '2px solid rgba(250, 204, 21, 0.75)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 700, color: '#facc15', letterSpacing: 1.5 }}>
          {cityName} — PICKLES UNIVERSE
        </div>
        <div style={{ fontSize: 24, fontWeight: 800, marginTop: 2 }}>{preset.label}</div>
      </div>
    </AbsoluteFill>
  );
};
