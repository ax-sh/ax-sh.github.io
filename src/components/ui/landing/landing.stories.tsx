import { withViewport } from '../../../../.storybook/decorators.tsx';
import preview from '../../../../.storybook/preview.tsx';

function Landing() {
  return (
    <article className="prose">
      <h1 className="gradient-animate">Prose</h1>
    </article>
  );
}

const meta = preview.meta({
  title: 'Landing',
  component: Landing,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [withViewport({ className: 'grid place-content-center' })],
});

export const LandingPage = meta.story({});
