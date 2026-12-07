import antfu from '@antfu/eslint-config';
import prettierConflicts from 'eslint-config-prettier';
import oxlint from 'eslint-plugin-oxlint';
import storybook from 'eslint-plugin-storybook';
import 'eslint-plugin-only-warn';

export default [
  ...(await antfu(
    {
      lessOpinionated: true,
      astro: true,
      react: true,
      typescript: true,
      prettier: true,
      gitignore: true,
      test: true,
      formatter: false,
      // unocss: true,

      /**
       * `.eslintignore` is no longer supported in Flat config, use `ignores` instead
       * The `ignores` option in the option (first argument) is specifically treated to always be global ignores
       * And will **extend** the config's default ignores, not override them
       * You can also pass a function to modify the default ignores
       */
      ignores: [
        '**/fixtures',
        '**/public',
        'storybook-static',
        'vitest.config.ts',
        // ...globs
      ],
      rules: {
        'style/semi': ['off', 'never'],
        'style/indent': ['off', 'never'],
        'style/no-tabs': ['off', 'never'],
        'no-console': [
          'warn',
          {
            allow: ['info', 'error', 'table', 'debug'],
          },
        ],
      },
      formatters: {
        type: true,
        css: true,
        html: true,
        markdown: 'prettier',
      },
      isInEditor: false,
    },
    prettierConflicts,
  )),
  // oxlint.configs['flat/recommended'] // oxlint should be the last one
  // Extend with Storybook's recommended rules
  ...storybook.configs['flat/recommended'],
  ...oxlint.configs['flat/recommended'], // oxlint should be the last one
];
