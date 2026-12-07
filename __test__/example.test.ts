/// <reference types="astro/client" />

import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { expect, it } from 'vitest';
import Card from './Card.astro';
import { z } from 'zod';
// import Card from '../src/components/Card.astro';

it('card with slots', async () => {
  const container = await AstroContainer.create();
  const result = await container.renderToString(Card, {
    slots: {
      default: 'Card content',
    },
  });

  expect(result).toContain('This is a card');
  expect(result).toContain('Mon, 15 Jan 2024 12:00:00 GMT');
  expect(result).toContain('Card content');
});

it.fails('parse schema', async () => {
  const schema = z.string();
  const text = schema.parse(1);
  console.info(text);
});
