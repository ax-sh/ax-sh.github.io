// quotes-and-brackets.ts
import type { MarkdownExtension } from '@tanstack/markdown';

// "straight", “curly”, or [bracketed]
const pattern =
  /^(?:"(?=\S)([^"\n]{0,500}?[^"\s])"|“([^”\n]{1,500})”|\[(?!\^)([^[\]\n]{1,500})\](?![([:]))/;

export const quotesAndBrackets: MarkdownExtension = {
  name: 'quotes-and-brackets',
  inlineParser: {
    markers: '"“[', // characters that can start a match
    parse({ source, index, parseInline }) {
      const match = pattern.exec(source.slice(index));
      if (!match) return undefined;

      const text = match[0];
      const inner = (match[1] ?? match[2] ?? match[3])!;
      const tagName = match[3] === undefined ? 'md-quote' : 'md-bracket';

      return {
        length: text.length,
        node: {
          type: 'inlineComponent',
          name: tagName,
          tagName,
          attributes: {},
          properties: {},
          children: [
            { type: 'text', value: text.charAt(0) }, // opening mark
            ...parseInline(inner), // keeps **bold** etc. working
            { type: 'text', value: text.slice(-1) }, // closing mark
          ],
        },
      };
    },
  },
};
