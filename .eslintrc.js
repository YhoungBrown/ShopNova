module.exports = {
  root: true,
  extends: '@react-native',

  parser: '@babel/eslint-parser',

  parserOptions: {
    requireConfigFile: false,
    ecmaVersion: 2022,
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
    },
  },

  env: {
    es6: true,
    node: true,
  },

  plugins: ['boundaries'],

  settings: {
    'boundaries/elements': [
      {
        type: 'feature',
        pattern: 'src/features/*',
      },
      {
        type: 'shared',
        pattern: 'src/shared/*',
      },
    ],
  },

  rules: {
    'boundaries/element-types': [
      'error',
      {
        default: 'disallow',
        rules: [
          {
            from: 'feature',
            allow: ['shared'],
            message:
              'Features may only import from shared or their public API files (Index.ts files).',
          },
        ],
      },
    ],
  },
};
