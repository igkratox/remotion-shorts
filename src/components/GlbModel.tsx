import React, { useMemo } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';
import { staticFile } from 'remotion';
import { GlbModelSpec } from '../types/schema';

/**
 * Loads a .glb/.gltf file from public/ (e.g. "models/cafe.glb"), clones it so
 * multiple instances work independently, and enables soft shadow casting/receiving
 * on every mesh inside the model.
 */
export const GlbModel: React.FC<{ spec: GlbModelSpec }> = ({ spec }) => {
  const { scene } = useGLTF(staticFile(spec.path));

  const cloned = useMemo(() => {
    const copy = scene.clone(true);
    copy.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
    return copy;
  }, [scene]);

  const sc: [number, number, number] =
    typeof spec.scale === 'number'
      ? [spec.scale, spec.scale, spec.scale]
      : spec.scale ?? [1, 1, 1];

  return (
    <primitive
      object={cloned}
      position={spec.pos}
      rotation={spec.rot ?? [0, 0, 0]}
      scale={sc}
    />
  );
};
