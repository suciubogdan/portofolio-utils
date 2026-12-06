'use strict';
const gts = require('gts/build/eslint.config.js');
const {defineConfig} = require('eslint/config');

module.exports = defineConfig([
  {ignores: ['build/', '**/node_modules/']},
  ...gts,
  {
    files: ['**/*.ts'],
    languageOptions: {
      parserOptions: {tsconfigRootDir: __dirname},
    },
  },
]);
