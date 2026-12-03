import preview from '../../../../.storybook/preview.tsx';
import { HeroSection } from './index.tsx';

const meta = preview.meta({});

export const PrimaryInAlert = meta.story({
  args: {
    children: 'HeroSection',
  },
  render: (args) => (
    <main className="min-h-screen w-screen overflow-hidden">
      <HeroSection />
    </main>
  ),
});
