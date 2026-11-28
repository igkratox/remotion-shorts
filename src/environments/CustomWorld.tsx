import React from 'react';
import type {
  CustomBuildingSpec,
  CustomObjectSpec,
  CustomWorldSpec,
} from '../types/schema';

/**
 * Procedural 3D city & world renderer driven by `scene.world`.
 * Supports custom ground styles, buildings (flat/pitched/dome/neon/pagoda),
 * trees/cars/lamps/portals/craters, and frame-timed appearance & destruction.
 */
const CustomBuilding: React.FC<{ b: CustomBuildingSpec; frame: number; isNight: boolean }> = ({
  b,
  frame,
  isNight,
}) => {
  if (b.appearFrame !== undefined && frame < b.appearFrame) return null;
  const [x, y, z] = b.pos;
  const [w, h, d] = b.size;
  const destroyed = b.destroyFrame !== undefined && frame >= b.destroyFrame;
  const rotY = b.rotY ?? 0;

  if (destroyed) {
    const rubbleColor = b.rubbleColor || '#475569';
    return (
      <group position={[x, y, z]} rotation={[0, rotY, 0]}>
        {/* Broken base */}
        <mesh position={[0, Math.min(1.2, h * 0.12), 0]} rotation={[0.08, 0.05, -0.1]}>
          <boxGeometry args={[w * 0.92, Math.max(1.2, h * 0.24), d * 0.92]} />
          <meshLambertMaterial color={b.color} />
        </mesh>
        {/* Scattered rubble */}
        <mesh position={[-w * 0.28, 0.55, d * 0.35]} rotation={[0.4, 0.6, 0.2]}>
          <boxGeometry args={[w * 0.32, 1.1, d * 0.28]} />
          <meshLambertMaterial color={rubbleColor} />
        </mesh>
        <mesh position={[w * 0.3, 0.45, -d * 0.25]} rotation={[-0.3, 0.2, 0.5]}>
          <boxGeometry args={[w * 0.28, 0.9, d * 0.3]} />
          <meshLambertMaterial color={rubbleColor} />
        </mesh>
        <mesh position={[0, 0.35, d * 0.55]} rotation={[0.2, -0.4, 0.3]}>
          <boxGeometry args={[w * 0.4, 0.7, d * 0.22]} />
          <meshLambertMaterial color={b.roofColor || rubbleColor} />
        </mesh>
      </group>
    );
  }

  const roofColor = b.roofColor || '#334155';
  const winColor = b.windowColor || (isNight || b.glowingWindows ? '#FDE047' : '#BAE6FD');
  const rows = Math.max(1, Math.min(6, Math.floor(h / 4)));
  const cols = Math.max(1, Math.min(4, Math.floor(w / 3.2)));

  return (
    <group position={[x, y, z]} rotation={[0, rotY, 0]}>
      {/* Main building body */}
      <mesh position={[0, h / 2, 0]}>
        <boxGeometry args={[w, h, d]} />
        <meshLambertMaterial color={b.color} />
      </mesh>

      {/* Front windows */}
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => {
          const wx = (c - (cols - 1) / 2) * (w / (cols + 0.6));
          const wy = 2.4 + r * ((h - 2.6) / Math.max(1, rows));
          return (
            <mesh key={`w-${r}-${c}`} position={[wx, wy, d / 2 + 0.06]}>
              <boxGeometry args={[Math.min(1.4, w / (cols * 1.9)), 1.5, 0.08]} />
              {b.glowingWindows || isNight ? (
                <meshBasicMaterial color={winColor} />
              ) : (
                <meshLambertMaterial color={winColor} />
              )}
            </mesh>
          );
        }),
      )}

      {/* Roof styles */}
      {b.roofStyle === 'pitched' && (
        <mesh position={[0, h + 1.4, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[Math.max(w, d) * 0.74, 2.8, 4]} />
          <meshLambertMaterial color={roofColor} />
        </mesh>
      )}
      {b.roofStyle === 'dome' && (
        <mesh position={[0, h, 0]}>
          <sphereGeometry args={[Math.min(w, d) * 0.45, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshLambertMaterial color={roofColor} />
        </mesh>
      )}
      {b.roofStyle === 'neon' && (
        <mesh position={[0, h + 0.25, 0]}>
          <boxGeometry args={[w + 0.3, 0.45, d + 0.3]} />
          <meshBasicMaterial color={roofColor} />
        </mesh>
      )}
      {b.roofStyle === 'pagoda' && (
        <>
          <mesh position={[0, h + 0.5, 0]}>
            <boxGeometry args={[w + 1.6, 0.45, d + 1.6]} />
            <meshLambertMaterial color={roofColor} />
          </mesh>
          <mesh position={[0, h + 1.5, 0]} rotation={[0, Math.PI / 4, 0]}>
            <coneGeometry args={[Math.max(w, d) * 0.65, 1.8, 4]} />
            <meshLambertMaterial color={roofColor} />
          </mesh>
        </>
      )}
      {(!b.roofStyle || b.roofStyle === 'flat') && (
        <mesh position={[0, h + 0.2, 0]}>
          <boxGeometry args={[w + 0.25, 0.4, d + 0.25]} />
          <meshLambertMaterial color={roofColor} />
        </mesh>
      )}
    </group>
  );
};

const CustomObject: React.FC<{ o: CustomObjectSpec; frame: number }> = ({ o, frame }) => {
  if (o.appearFrame !== undefined && frame < o.appearFrame) return null;
  if (o.destroyFrame !== undefined && frame >= o.destroyFrame) return null;

  const [x, y, z] = o.pos;
  const [w, h, d] = o.size || [2, 2, 2];
  const rotY = o.rotY ?? 0;

  switch (o.shape) {
    case 'tree':
    case 'sakura':
      return (
        <group position={[x, y, z]} rotation={[0, rotY, 0]}>
          <mesh position={[0, h * 0.35, 0]}>
            <cylinderGeometry args={[0.35, 0.5, h * 0.7, 7]} />
            <meshLambertMaterial color={o.secondaryColor || '#78350F'} />
          </mesh>
          <mesh position={[0, h * 0.8, 0]}>
            <sphereGeometry args={[w * 0.9, 10, 8]} />
            <meshLambertMaterial color={o.shape === 'sakura' ? o.color || '#F9A8D4' : o.color} />
          </mesh>
        </group>
      );
    case 'pine':
      return (
        <group position={[x, y, z]} rotation={[0, rotY, 0]}>
          <mesh position={[0, h * 0.25, 0]}>
            <cylinderGeometry args={[0.3, 0.45, h * 0.5, 7]} />
            <meshLambertMaterial color={o.secondaryColor || '#78350F'} />
          </mesh>
          <mesh position={[0, h * 0.72, 0]}>
            <coneGeometry args={[w * 0.9, h * 0.8, 7]} />
            <meshLambertMaterial color={o.color} />
          </mesh>
        </group>
      );
    case 'palm':
      return (
        <group position={[x, y, z]} rotation={[0, rotY, 0]}>
          <mesh position={[0, h * 0.45, 0]} rotation={[0.08, 0, 0.05]}>
            <cylinderGeometry args={[0.28, 0.45, h * 0.9, 7]} />
            <meshLambertMaterial color={o.secondaryColor || '#92400E'} />
          </mesh>
          <mesh position={[0, h * 0.92, 0]}>
            <coneGeometry args={[w * 1.1, 1.4, 6]} />
            <meshLambertMaterial color={o.color || '#16A34A'} />
          </mesh>
        </group>
      );
    case 'lamp':
      return (
        <group position={[x, y, z]} rotation={[0, rotY, 0]}>
          <mesh position={[0, h / 2, 0]}>
            <cylinderGeometry args={[0.16, 0.22, h, 7]} />
            <meshLambertMaterial color={o.secondaryColor || '#334155'} />
          </mesh>
          <mesh position={[0, h + 0.25, 0]}>
            <sphereGeometry args={[0.55, 8, 8]} />
            <meshBasicMaterial color={o.color || '#FEF08A'} />
          </mesh>
        </group>
      );
    case 'car':
      return (
        <group position={[x, y, z]} rotation={[0, rotY, 0]}>
          <mesh position={[0, 0.85, 0]}>
            <boxGeometry args={[w * 1.8, 1.0, d]} />
            <meshLambertMaterial color={o.color} />
          </mesh>
          <mesh position={[0, 1.65, 0]}>
            <boxGeometry args={[w, 0.8, d * 0.85]} />
            <meshLambertMaterial color={o.secondaryColor || '#E2E8F0'} />
          </mesh>
        </group>
      );
    case 'portal':
      return (
        <group position={[x, y + h / 2, z]} rotation={[0, rotY, 0]}>
          <mesh>
            <torusGeometry args={[w * 0.5, 0.35, 10, 20]} />
            <meshBasicMaterial color={o.color} />
          </mesh>
          <mesh>
            <circleGeometry args={[w * 0.45, 20]} />
            <meshBasicMaterial color={o.secondaryColor || '#38BDF8'} />
          </mesh>
        </group>
      );
    case 'fire':
      return (
        <group position={[x, y, z]}>
          <mesh position={[0, h * 0.4, 0]}>
            <coneGeometry args={[w * 0.5, h, 7]} />
            <meshBasicMaterial color={o.color || '#F97316'} />
          </mesh>
          <mesh position={[0, h * 0.3, 0]}>
            <coneGeometry args={[w * 0.3, h * 0.7, 7]} />
            <meshBasicMaterial color={o.secondaryColor || '#FACC15'} />
          </mesh>
        </group>
      );
    case 'crater':
      return (
        <mesh position={[x, y + 0.08, z]} rotation={[-Math.PI / 2, 0, rotY]}>
          <ringGeometry args={[w * 0.25, w * 0.5, 16]} />
          <meshLambertMaterial color={o.color || '#1E293B'} />
        </mesh>
      );
    case 'cylinder':
      return (
        <mesh position={[x, y + h / 2, z]} rotation={[0, rotY, 0]}>
          <cylinderGeometry args={[w / 2, w / 2, h, 12]} />
          {o.emissive ? <meshBasicMaterial color={o.color} /> : <meshLambertMaterial color={o.color} />}
        </mesh>
      );
    case 'sphere':
      return (
        <mesh position={[x, y + h / 2, z]}>
          <sphereGeometry args={[w / 2, 12, 10]} />
          {o.emissive ? <meshBasicMaterial color={o.color} /> : <meshLambertMaterial color={o.color} />}
        </mesh>
      );
    case 'cone':
      return (
        <mesh position={[x, y + h / 2, z]} rotation={[0, rotY, 0]}>
          <coneGeometry args={[w / 2, h, 10]} />
          {o.emissive ? <meshBasicMaterial color={o.color} /> : <meshLambertMaterial color={o.color} />}
        </mesh>
      );
    case 'bridge':
      return (
        <group position={[x, y, z]} rotation={[0, rotY, 0]}>
          <mesh position={[0, h / 2, 0]}>
            <boxGeometry args={[w, 0.5, d]} />
            <meshLambertMaterial color={o.color} />
          </mesh>
          <mesh position={[-w / 2 + 0.25, h / 2 + 0.8, 0]}>
            <boxGeometry args={[0.3, 1.3, d]} />
            <meshLambertMaterial color={o.secondaryColor || '#78350F'} />
          </mesh>
          <mesh position={[w / 2 - 0.25, h / 2 + 0.8, 0]}>
            <boxGeometry args={[0.3, 1.3, d]} />
            <meshLambertMaterial color={o.secondaryColor || '#78350F'} />
          </mesh>
        </group>
      );
    case 'arch':
      return (
        <group position={[x, y, z]} rotation={[0, rotY, 0]}>
          <mesh position={[-w / 2 + 0.6, h / 2, 0]}>
            <boxGeometry args={[1.2, h, d]} />
            <meshLambertMaterial color={o.color} />
          </mesh>
          <mesh position={[w / 2 - 0.6, h / 2, 0]}>
            <boxGeometry args={[1.2, h, d]} />
            <meshLambertMaterial color={o.color} />
          </mesh>
          <mesh position={[0, h + 0.6, 0]}>
            <boxGeometry args={[w + 0.6, 1.2, d + 0.2]} />
            <meshLambertMaterial color={o.secondaryColor || o.color} />
          </mesh>
        </group>
      );
    default:
      return (
        <mesh position={[x, y + h / 2, z]} rotation={[0, rotY, 0]}>
          <boxGeometry args={[w, h, d]} />
          {o.emissive ? <meshBasicMaterial color={o.color} /> : <meshLambertMaterial color={o.color} />}
        </mesh>
      );
  }
};

export const CustomWorld: React.FC<{
  world: CustomWorldSpec;
  frame: number;
  isNight?: boolean;
  includeGround?: boolean;
}> = ({ world, frame, isNight = false, includeGround = true }) => {
  const groundSize = world.groundSize ?? 260;
  const styleDefaults: Record<string, string> = {
    asphalt: '#334155',
    grass: '#22C55E',
    cobble: '#64748B',
    neon_grid: '#0F172A',
    sand: '#EAB308',
    lava: '#450A0A',
    snow: '#E2E8F0',
  };
  const groundColor = world.groundColor || styleDefaults[world.groundStyle || 'grass'] || '#22C55E';
  const roadWidth = world.roadWidth ?? 0;

  return (
    <group>
      {includeGround && (
        <>
          <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[groundSize, groundSize]} />
            <meshLambertMaterial color={groundColor} />
          </mesh>

          {world.groundStyle === 'neon_grid' && (
            <gridHelper args={[groundSize, 40, '#06B6D4', '#1E293B']} position={[0, 0.02, 0]} />
          )}

          {roadWidth > 0 && (
            <>
              <mesh position={[0, 0.01, 4]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[groundSize, roadWidth]} />
                <meshLambertMaterial color={world.roadColor || '#1E293B'} />
              </mesh>
              <mesh position={[0, 0.02, 4]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[groundSize, 0.28]} />
                <meshBasicMaterial color="#FACC15" />
              </mesh>
              {world.sidewalkColor && (
                <mesh position={[0, 0.005, 4 - roadWidth / 2 - 2]} rotation={[-Math.PI / 2, 0, 0]}>
                  <planeGeometry args={[groundSize, 4]} />
                  <meshLambertMaterial color={world.sidewalkColor} />
                </mesh>
              )}
            </>
          )}
        </>
      )}

      {(world.buildings || []).map((b, i) => (
        <CustomBuilding key={`cb-${i}`} b={b} frame={frame} isNight={isNight} />
      ))}
      {(world.objects || []).map((o, i) => (
        <CustomObject key={`co-${i}`} o={o} frame={frame} />
      ))}
    </group>
  );
};
