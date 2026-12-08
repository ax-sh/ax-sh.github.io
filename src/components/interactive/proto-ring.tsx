export function ProtoRing({
  radius = 1,
  thickness = 0.1,
  color = 'cyan',
  startAngle = 0,
  arcLength = Math.PI * 2,
}) {
  return (
    <mesh>
      <ringGeometry
        args={[
          Math.max(radius - thickness / 2, 0.001),
          radius + thickness / 2,
          64,
          1,
          startAngle,
          arcLength,
        ]}
      />
      <meshBasicMaterial color={color} side={THREE.DoubleSide} transparent />
    </mesh>
  );
}
