import type { ThreeElements } from '@react-three/fiber';
import { Ring } from '@react-three/drei';
import { useMemo } from 'react';

import * as THREE from 'three';

type ArcRingProps = Omit<ThreeElements['mesh'], 'args' | 'children'> & {
  radius?: number;
  thickness?: number;
  color?: THREE.ColorRepresentation;
  startAngle?: number;
  arcLength?: number;
  segments?: number;
  opacity?: number;
  additive?: boolean;
};

export function ArcRing({
  radius = 1,
  thickness = 0.1,
  color = 'cyan',
  startAngle = 0,
  arcLength = Math.PI * 2,
  segments = 64,
  opacity = 1,
  additive = false,
  ...props
}: ArcRingProps) {
  const inner = Math.max(radius - thickness / 2, 0.001);
  const outer = radius + thickness / 2;

  const args: [number, number, number, number, number, number] = [
    inner,
    outer,
    segments,
    1,
    startAngle,
    arcLength,
  ];

  return (
    <Ring args={args} {...props}>
      <meshBasicMaterial
        color={color}
        side={THREE.DoubleSide}
        toneMapped={false}
        transparent
        opacity={opacity}
        blending={additive ? THREE.AdditiveBlending : THREE.NormalBlending}
        depthWrite={!additive}
      />
    </Ring>
  );
}

interface ConcentricRingsProps {
  size: Vec3;
  count: number;
  thickness?: number;
  color?: THREE.ColorRepresentation;
  fill?: number; // 0–1 of the box
}

export function ConcentricRings({
  size,
  count,
  thickness = 0.02,
  color = 'cyan',
  fill = 0.95,
}: ConcentricRingsProps) {
  const [w, h] = size;
  const maxR = (Math.min(w, h) / 2) * fill;
  const spacing = maxR / count; // even gap between rings

  return (
    <group>
      {Array.from({ length: count }, (_, i) => {
        const outer = spacing * (i + 1);
        const inner = Math.max(outer - thickness, 0.001);
        return (
          <mesh key={i}>
            <ringGeometry args={[inner, outer, 64, 1, 0, Math.PI * 2]} />
            <meshBasicMaterial
              color={color}
              side={THREE.DoubleSide}
              toneMapped={false}
              transparent
            />
          </mesh>
        );
      })}
    </group>
  );
}

interface RingGridProps {
  size: Vec3;
  counts: Vec3;
  ringRadius?: number;
  thickness?: number;
  color?: THREE.ColorRepresentation;
  fill?: number;
  /** Optional arc sweep in radians (default full circle) */
  arc?: number;
  startAngle?: number;
  radialSegments?: number;
  tubularSegments?: number;
}

export function RingGrid({
  size,
  counts,
  ringRadius,
  thickness = 0.05,
  color = 'cyan',
  fill = 0.9,
  arc = Math.PI * 2,
  startAngle = 0,
  radialSegments = 16,
  tubularSegments = 96,
}: RingGridProps) {
  const [w, h, d] = size;
  const [cx, cy, cz] = counts;

  const cellW = w / cx;
  const cellH = h / cy;
  const cellD = d / cz;

  // Fit outer extent (radius + tube) into the smallest cell dimension
  const minCell = Math.min(cellW, cellH, cellD);
  const outer = ringRadius ?? (minCell / 2) * fill;

  // Torus math: tube = half thickness, radius = outer - tube
  const tube = Math.min(thickness / 2, outer * 0.99);
  const torusRadius = Math.max(outer - tube, 0.001);

  const positions = useMemo(() => {
    const pts: Vec3[] = [];
    for (let ix = 0; ix < cx; ix++) {
      for (let iy = 0; iy < cy; iy++) {
        for (let iz = 0; iz < cz; iz++) {
          pts.push([
            -w / 2 + cellW * (ix + 0.5),
            -h / 2 + cellH * (iy + 0.5),
            -d / 2 + cellD * (iz + 0.5),
          ]);
        }
      }
    }
    return pts;
  }, [w, h, d, cx, cy, cz, cellW, cellH, cellD]);

  return (
    <group>
      {positions.map((p, i) => (
        <mesh key={i} position={p}>
          <torusGeometry
            args={[torusRadius, tube, radialSegments, tubularSegments, arc]}
          />
          <meshBasicMaterial color={color} toneMapped={false} transparent />
        </mesh>
      ))}
    </group>
  );
}

export function ConcentricTori({
  size,
  count,
  thickness = 0.04,
  color = 'cyan',
  fill = 0.95,
  arc = Math.PI * 2,
  startAngle = 0,
}: ConcentricToriProps) {
  const [w, h] = size;

  const maxOuter = (Math.min(w, h) / 2) * fill;
  const tube = Math.min(thickness / 2, maxOuter / (count * 4 + 2));
  const spacing = (maxOuter - tube) / count;

  return (
    <group>
      {Array.from({ length: count }, (_, i) => {
        const radius = spacing * (i + 1);
        return (
          <mesh key={i} rotation={[0, 0, startAngle]}>
            <torusGeometry args={[radius, tube, 16, 96, arc]} />
            <meshBasicMaterial color={color} toneMapped={false} transparent />
          </mesh>
        );
      })}
    </group>
  );
}

export function ConcentricInBox({
  bounds,
  count,
  ringRadius = 1,
  thickness = 0.04,
  color = 'cyan',
}: {
  bounds: Vec3;
  count: number;
  ringRadius?: number;
  thickness?: number;
  color?: THREE.ColorRepresentation;
}) {
  // Container vertical center — this is the "vertical coord" from bounds
  const [, height] = bounds;
  const centerY = 0; // box is at origin, so its center is y=0
  // (if your box is offset, pass that offset in and add it here)

  const tube = Math.min(thickness / 2, ringRadius * 0.9);
  const spacing = (ringRadius - tube) / count;

  return (
    <group position={[0, centerY, 0]}>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i}>
          <torusGeometry args={[spacing * (i + 1), tube, 16, 96]} />
          <meshBasicMaterial color={color} toneMapped={false} transparent />
        </mesh>
      ))}
    </group>
  );
}

type Vec3 = [number, number, number];

interface RingStackProps {
  /** Container bounds — only `height` matters for placement */
  bounds: Vec3;
  count: number;
  /** FIXED ring size — never derived from the container */
  ringRadius?: number;
  thickness?: number;
  color?: THREE.ColorRepresentation;
  /** 0–1: fraction of container height to spread rings across */
  fill?: number;
  arc?: number;
  startAngle?: number;
}

export function RingStack({
  bounds,
  count,
  ringRadius = 1,
  thickness = 0.04,
  color = 'cyan',
  fill = 0.9,
  arc = Math.PI * 2,
  startAngle = 0,
}: RingStackProps) {
  const [, height] = bounds;

  // Ring size is FIXED — no squish/stretch
  const tube = Math.min(thickness / 2, ringRadius * 0.9);

  // Container height → Y positions only
  const usableH = height * fill;
  const step = count > 1 ? usableH / (count - 1) : 0;

  return (
    <group>
      {Array.from({ length: count }, (_, i) => {
        const y = count === 1 ? 0 : -usableH / 2 + step * i;
        return (
          <mesh key={i} position={[0, y, 0]} rotation={[0, 0, startAngle]}>
            <torusGeometry args={[ringRadius, tube, 16, 96, arc]} />
            <meshBasicMaterial color={color} toneMapped={false} transparent />
          </mesh>
        );
      })}
    </group>
  );
}

// ----

type StackedToriProps = {
  /** Container bounds — only `height` (Y) drives spacing */
  bounds: Vec3;
  count: number;
  /** Fixed ring radius in world units */
  ringRadius?: number;
  /** Fixed tube diameter */
  thickness?: number;
  color?: THREE.ColorRepresentation;
  /** 0–1: fraction of bounds.height used for the stack span */
  fill?: number;
  /** Optional arc sweep */
  arc?: number;
  startAngle?: number;
};

export function StackedTori({
  bounds,
  count,
  ringRadius = 1,
  thickness = 0.04,
  color = 'cyan',
  fill = 0.9,
  arc = Math.PI * 2,
  startAngle = 0,
}: StackedToriProps) {
  const [, height] = bounds;

  // Geometry is FIXED — nothing here touches bounds
  const tube = Math.min(thickness / 2, ringRadius * 0.9);

  // Only Y spacing comes from bounds.height
  const span = height * fill;
  const step = count > 1 ? span / (count - 1) : 0;
  const startY = count > 1 ? -span / 2 : 0;

  return (
    <group>
      {Array.from({ length: count }, (_, i) => (
        <mesh
          key={i}
          position={[0, startY + step * i, 0]}
          rotation={[0, 0, startAngle]}
        >
          <torusGeometry args={[ringRadius, tube, 16, 96, arc]} />
          <meshBasicMaterial color={color} toneMapped={false} transparent />
        </mesh>
      ))}
    </group>
  );
}

type NestedRingsProps = {
  bounds: Vec3;
  count: number;
  thickness?: number;
  color?: THREE.ColorRepresentation;
  /** 0–1: fraction of `height` used for the outer radius (default 1 = full) */
  fill?: number;
  arc?: number;
  startAngle?: number;
};

export function NestedRings({
  bounds,
  count,
  thickness = 0.04,
  color = 'cyan',
  fill = 1,
  arc = Math.PI * 2,
  startAngle = 0,
}: NestedRingsProps) {
  const [, height] = bounds;

  // THIS is the fix: radius step = height / count
  // height=6, count=3 → radii 2, 4, 6
  const radialStep = (height * fill) / count;
  const tube = Math.min(thickness / 2, radialStep * 0.4);

  return (
    <group rotation={[0, 0, startAngle]}>
      {Array.from({ length: count }, (_, i) => (
        <mesh key={i}>
          <torusGeometry args={[radialStep * (i + 1), tube, 16, 96, arc]} />
          <meshBasicMaterial color={color} toneMapped={false} transparent />
        </mesh>
      ))}
    </group>
  );
}