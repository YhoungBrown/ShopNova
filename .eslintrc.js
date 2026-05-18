// module.exports = {
//   root: true,
//   extends: '@react-native',
// };

// .eslintrc.js
module.exports = {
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
              'Features may only import from shared or their public API files (Index.ts Files for each features).',
          },
        ],
      },
    ],
  },
};
