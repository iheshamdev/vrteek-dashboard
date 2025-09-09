/** @type {import('prettier').Config} */
module.exports = {
  // --- Core formatting ---
  printWidth: 100,
  tabWidth: 2,
  useTabs: false,
  semi: false,
  singleQuote: true,
  jsxSingleQuote: false,
  trailingComma: 'all',
  bracketSpacing: true,
  bracketSameLine: false,
  arrowParens: 'always',
  endOfLine: 'lf',

  plugins: ['@ianvs/prettier-plugin-sort-imports', 'prettier-plugin-tailwindcss'],
  importOrder: [
    // 1) React first
    '^react$',
    // 2) Next core modules
    '^next($|/.*)',
    // 3) Other third-party deps
    '<THIRD_PARTY_MODULES>',
    '',

    // 4) Absolute path aliases (keep the most common first for stability)
    '^@/types($|/.*)',
    '^@/env($|/.*)',
    '^@/config($|/.*)',
    '^@/lib($|/.*)',
    '^@/hooks($|/.*)',
    '^@/components/ui($|/.*)',
    '^@/components($|/.*)',
    '^@/styles($|/.*)',
    '^@/app($|/.*)',
    '',

    // 5) Relative imports (parents, siblings, index)
    '^[./]',
  ],
  importOrderSeparation: true,
  importOrderSortSpecifiers: true,
  importOrderParserPlugins: ['typescript', 'jsx'],
  importOrderMergeDuplicateImports: true,
  importOrderCombineTypeAndValueImports: true,
}
