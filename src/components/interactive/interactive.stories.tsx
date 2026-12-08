import type { PropsWithChildren } from 'react';
import { OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import preview from '../../../.storybook/preview.tsx';
import { NestedRings } from './arc-ring';
import { useControls } from 'leva';
function Studio({ children }: PropsWithChildren) {
  return (
    <div className="w-dvw h-dvh relative">
      <Canvas className="w-full h-full">{children}</Canvas>{' '}
    </div>
  );
}
function StudioContent({ children }: PropsWithChildren) {
  return <Studio>{children}</Studio>;
}

const meta = preview.meta({
  title: 'Interactive',
  parameters: { layout: 'fullscreen' },
});

export const Default = meta.story({
  render() {
    const { size } = useControls({ size: { value: 3, step: 1, min: 0 } });
    return (
      <StudioContent>
        <ambientLight intensity={Math.PI / 2} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.15}
          penumbra={1}
          decay={0}
          intensity={Math.PI}
        />
        <NestedRings
          bounds={[size, size, size]}
          count={5}
          thickness={0.04}
          color="cyan"
          position={[-3, 0, 0]}
        />
        {/* New 3D torus version — visible from any angle */}
        {/* <ConcentricTori */}
        {/*  size={[6, 6, 6]} */}
        {/*  count={5} */}
        {/*  thickness={0.06} */}
        {/*  color="magenta" */}
        {/*  position={[0, 0, -1]} */}
        {/* /> */}
        {/* /!* Partial arcs, still 3D *!/ */}
        {/* <ConcentricTori */}
        {/*  size={[6, 6, 1]} */}
        {/*  count={3} */}
        {/*  thickness={0.08} */}
        {/*  arc={Math.PI * 1.5} */}
        {/*  startAngle={Math.PI / 4} */}
        {/*  color="lime" */}
        {/*  position={[0, 0, -2]} */}
        {/* /> */}

        {/* <ArcRing radius={1 * 1.6} /> */}
        {/* <ArcRing radius={2 * 1.6} /> */}
        {/* <ArcRing radius={3 * 1.6} /> */}
        {/* /!*<RingGrid size={[6, 6, 1]} count={3} thickness={0.03} />*!/ */}
        {/* /!* Half-torus arcs, still 3D *!/ */}
        {/* <RingGrid */}
        {/*  size={[6, 4, 2]} */}
        {/*  counts={[3, 2, 1]} */}
        {/*  thickness={0.08} */}
        {/*  arc={Math.PI} */}
        {/*  startAngle={-Math.PI / 2} */}
        {/*  color="lime" */}
        {/* /> */}
        <OrbitControls makeDefault />
      </StudioContent>
    );
  },
});
