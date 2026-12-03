import preview from '../../../../.storybook/preview.tsx';
import { HeroSection } from './index.tsx';

const meta = preview.meta({
  title: 'Hero section',
  parameters: {
    layout: 'fullscreen',
  },
  component: HeroSection,
});

export const Default = meta.story({
  args: {
    children: 'HeroSection',
  },
});
