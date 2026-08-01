import js from '@eslint/js'

/** @type {import('eslint').Linter.Config[]} */
const eslintConfig = [
  js.configs.recommended,
  {
    rules: {
      'no-console': ['warn', { allow: ['error', 'warn'] }],
      'no-unused-vars': 'warn',
    },
    ignores: ['.next/**', 'node_modules/**'],
  },
]

export default eslintConfig
