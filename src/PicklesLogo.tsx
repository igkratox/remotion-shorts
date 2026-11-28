import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { useThree } from '@react-three/fiber';
import { R6Character } from './components/R6Character';
import { CHARACTER_PRESETS } from './characters/look';
import { TownExterior } from './environments/town/TownMap';

const LogoCamera: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera } = useThree();
  if (frame === 1) {
    // Full cast group shot (Chad, Pickles, Nami)
    camera.position.set(0, 4.3, 14.8);
    camera.lookAt(0, 3.6, 0);
  } else if (frame === 4) {
    // Mr Beast't full-body 3-angle turnaround (Front, Side, Back)
    camera.position.set(0, 3.0, 15.2);
    camera.lookAt(0, 2.7, 0);
  } else if (frame === 2 || frame === 3) {
    // Half-body portrait of Chad (frame 2) or Nami (frame 3)
    camera.position.set(0, 4.2, 8.2);
    camera.lookAt(0, 3.8, 0);
  } else {
    // Close-up social media logo of Pickles (frame 0)
    camera.position.set(0.35, 4.65, 5.25);
    camera.lookAt(0, 4.35, 0);
  }
  return null;
};

export const PicklesLogo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 38%, #7DD3FC 0%, #0284C7 65%, #0F172A 100%)',
      }}
    >
      <ThreeCanvas
        width={1080}
        height={1080}
        dpr={1}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        camera={{ fov: frame === 1 ? 42 : 38, near: 0.1, far: 300 }}
      >
        <color attach="background" args={['#38BDF8']} />
        <fog attach="fog" args={['#38BDF8', 45, 160]} />
        <LogoCamera frame={frame} />

        <ambientLight intensity={0.95} color="#F8FAFC" />
        <hemisphereLight args={['#FFFFFF', '#334155', 0.75]} position={[0, 25, 0]} />
        <directionalLight position={[10, 22, 16]} intensity={2.3} color="#FFFBEB" />
        <directionalLight position={[-10, 12, 8]} intensity={0.9} color="#BAE6FD" />

        {/* 3D Roblox Town backdrop */}
        {frame !== 4 && <TownExterior location="crossroads" />}
        {frame === 4 && (
          <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[60, 60]} />
            <meshStandardMaterial color="#1E293B" roughness={0.8} />
          </mesh>
        )}

        {frame === 0 && (
          <R6Character
            look={CHARACTER_PRESETS.pickles}
            position={[0, 0, 0]}
            rotationY={-0.12}
            anim="wave"
            expression="smile"
          />
        )}

        {frame === 1 && (
          <>
            <R6Character
              look={CHARACTER_PRESETS.chad}
              position={[-4.5, 0, 0]}
              rotationY={0.20}
              anim="idle"
              expression="laugh"
            />
            <R6Character
              look={CHARACTER_PRESETS.pickles}
              position={[0, 0, 0.6]}
              rotationY={0}
              anim="wave"
              expression="smile"
            />
            <R6Character
              look={CHARACTER_PRESETS.nami}
              position={[4.5, 0, 0]}
              rotationY={-0.20}
              anim="wave"
              expression="smile"
            />
          </>
        )}

        {frame === 2 && (
          <R6Character
            look={CHARACTER_PRESETS.chad}
            position={[0, 0, 0]}
            rotationY={0.08}
            anim="point"
            expression="laugh"
          />
        )}

        {frame === 3 && (
          <R6Character
            look={CHARACTER_PRESETS.nami}
            position={[0, 0, 0]}
            rotationY={-0.08}
            anim="wave"
            expression="smile"
          />
        )}

        {frame === 4 && (
          <>
            <R6Character
              look={CHARACTER_PRESETS.mr_beastnt}
              position={[-3.6, 0, 0]}
              rotationY={0}
              anim="idle"
              expression="smile"
            />
            <R6Character
              look={CHARACTER_PRESETS.mr_beastnt}
              position={[0, 0, 0]}
              rotationY={-Math.PI / 2}
              anim="idle"
              expression="smile"
            />
            <R6Character
              look={CHARACTER_PRESETS.mr_beastnt}
              position={[3.6, 0, 0]}
              rotationY={Math.PI}
              anim="idle"
              expression="smile"
            />
          </>
        )}
      </ThreeCanvas>

      {frame === 1 && (
        <div
          style={{
            position: 'absolute',
            bottom: 48,
            left: 0,
            right: 0,
            display: 'flex',
            justifyContent: 'space-around',
            padding: '0 70px',
            fontFamily: "'Segoe UI', Arial, sans-serif",
            fontWeight: 900,
            fontSize: 42,
            color: '#FFFFFF',
            WebkitTextStroke: '10px #0F172A',
            paintOrder: 'stroke fill',
          }}
        >
          <span style={{ color: '#F472B6' }}>CHAD</span>
          <span style={{ color: '#A3E635' }}>PICKLES</span>
          <span style={{ color: '#FB923C' }}>NAMI</span>
        </div>
      )}
    </AbsoluteFill>
  );
};
