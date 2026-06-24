//  @ts-check

/** @type {import('prettier').Config} */
const config = {
  semi: false,
  singleQuote: true,
  trailingComma: "all",
  plugins: [
    'prettier-plugin-css-order',
    '@trivago/prettier-plugin-sort-imports',
  ],
  // cssDeclarationSorterKeepOverrides: true,
  // importOrder: ['^(?!.*\\.css$).*$', '^.+\\.css$'],
  // importOrderSortSpecifiers: true,
};

export default config;
