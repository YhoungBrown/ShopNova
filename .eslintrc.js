// module.exports = {
//   root: true,
//   extends: ['@react-native', 'plugin:@typescript-eslint/recommended'],

//   parser: '@typescript-eslint/parser',

//   parserOptions: {
//     ecmaVersion: 2022,
//     sourceType: 'module',
//     ecmaFeatures: {
//       jsx: true,
//     },
//   },

//   plugins: ['@typescript-eslint', 'boundaries'],

//   env: {
//     es6: true,
//     node: true,
//   },

//   settings: {
//     'boundaries/elements': [
//       { type: 'feature', pattern: 'src/features/*' },
//       { type: 'shared', pattern: 'src/shared/*' },
//     ],
//   },

//   rules: {
//     'boundaries/element-types': [
//       'error',
//       {
//         default: 'disallow',
//         rules: [
//           {
//             from: 'feature',
//             allow: ['shared'],
//           },
//         ],
//       },
//     ],
//   },
// };

// //Dependency rule violation:
// //feature is not allowed to import feature
