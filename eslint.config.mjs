import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default [
  { ignores: ['.output/**', '.wxt/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ['entrypoints/**/*.{ts,tsx}'],
    languageOptions: {
      globals: {
        console: 'readonly',
        document: 'readonly',
      },
    },
  },
];
