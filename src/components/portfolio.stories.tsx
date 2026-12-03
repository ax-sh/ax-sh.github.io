import type { PropsWithChildren } from 'react';
import preview from '../../.storybook/preview.tsx';
import { MarkdownArticleContainer } from './markdown-article.tsx';

// import { Alert } from './Alert';

function Alert({ children }: PropsWithChildren) {
  return <div>{children}</div>;
}

const meta = preview.meta({
  component: MarkdownArticleContainer,
});

export const PrimaryInAlert = meta.story({
  args: {
    primary: true,
    label: 'MarkdownArticleContainer',
  },
  render: (args) => (
    <Alert>
      Alert text
      <MarkdownArticleContainer {...args} />
    </Alert>
  ),
});
