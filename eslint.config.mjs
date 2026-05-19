// import js from '@eslint/js';
// import tseslint from 'typescript-eslint';
// import reactPlugin from 'eslint-plugin-react';
// import reactHooksPlugin from 'eslint-plugin-react-hooks';
// import boundaries from 'eslint-plugin-boundaries';

// export default tseslint.config(
//   js.configs.recommended,
//   ...tseslint.configs.recommended,
//   {
//     files: ['**/*.{js,jsx,ts,tsx}'],
//     plugins: {
//       react: reactPlugin,
//       'react-hooks': reactHooksPlugin,
//       boundaries,
//     },
//     languageOptions: {
//       ecmaVersion: 2022,
//       sourceType: 'module',
//       parserOptions: {
//         ecmaFeatures: {
//           jsx: true,
//         },
//       },
//     },
//     settings: {
//       react: {
//         version: 'detect',
//       },
//       'boundaries/elements': [
//         { type: 'feature', pattern: 'src/features/*' },
//         { type: 'shared', pattern: 'src/shared/*' },
//       ],
//     },
//     rules: {
//       'react-hooks/rules-of-hooks': 'error',
//       'react-hooks/exhaustive-deps': 'warn',
//       'boundaries/element-types': [
//         'error',
//         {
//           default: 'disallow',
//           rules: [
//             {
//               from: 'feature',
//               allow: ['shared'],
//             },
//           ],
//         },
//       ],
//     },
//   },
//   {
//     ignores: [
//       'node_modules/**',
//       'android/**',
//       'ios/**',
//       '.bundle/**',
//       'vendor/**',
//     ],
//   }
// );

import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
import boundaries from 'eslint-plugin-boundaries';

export default tseslint.config(
  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['**/*.{js,jsx,ts,tsx}'],

    plugins: {
      react: reactPlugin,
      'react-hooks': reactHooksPlugin,
      boundaries,
    },

    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },

    settings: {
      react: {
        version: 'detect',
      },

      'boundaries/elements': [
        {
          type: 'feature-public',
          pattern: 'src/features/*/index.{ts,tsx,js,jsx}',
        },
        {
          type: 'feature-internal',
          pattern: 'src/features/*/**',
          mode: 'full',
        },
        {
          type: 'shared',
          pattern: 'src/shared/**',
        },
      ],
    },

    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',

          rules: [
            // shared can be used everywhere
            {
              from: ['feature-internal'],
              allow: ['shared'],
            },

            // features can import OTHER features ONLY through index.ts
            {
              from: ['feature-internal'],
              allow: ['feature-public'],
            },

            // internal feature files can import within same feature
            {
              from: 'feature-internal',
              allow: ['feature-internal'],
            },
          ],
        },
      ],
    },
  },

  {
    ignores: [
      'node_modules/**',
      'android/**',
      'ios/**',
      '.bundle/**',
      'vendor/**',
    ],
  },
);
