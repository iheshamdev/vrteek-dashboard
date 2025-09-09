import { dirname } from 'path'
import { fileURLToPath } from 'url'
import { FlatCompat } from '@eslint/eslintrc'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

const compat = new FlatCompat({
  baseDirectory: __dirname,
})

const eslintConfig = [
  ...compat.extends('next/core-web-vitals', 'next/typescript'),
  ...compat.extends('prettier'),
  ...compat.extends('plugin:tailwindcss/recommended'),
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'coverage/**',
      'dist/**',
      'next-env.d.ts',
      '.husky/**',
    ],
  },

  {
    settings: {
      tailwindcss: {
        // You’re on Tailwind v4 without a config file
        config: false,
        // Let the plugin parse classnames inside cn()
        callees: ['cn'],
      },
    },
  },
  // === Custom rules for cleaner code ===
  {
    files: ['**/*.{ts,tsx}'],
    rules: {
      // General clean code rules
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-unused-vars': ['warn', { vars: 'all', args: 'after-used', ignoreRestSiblings: true }],

      // Tailwind CSS
      'tailwindcss/no-custom-classname': 'off',
      'tailwindcss/classnames-order': 'warn',

      // React best practices
      'react/react-in-jsx-scope': 'off',
      'react/jsx-uses-react': 'off',
      'react/self-closing-comp': 'warn',

      // Import cleanliness
      'sort-imports': 'off', // handled by Prettier plugin
    },
  },
]

export default eslintConfig
