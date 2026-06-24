// For more info, see https://github.com/storybookjs/eslint-plugin-storybook#configuration-flat-config-format
//  @ts-check
import { tanstackConfig } from "@tanstack/eslint-config";
import storybook from "eslint-plugin-storybook";

export default [
  ...tanstackConfig,
  {
    rules: {
      "import/no-cycle": "off",
      "import/order": "off",
      "sort-imports": "off",
      "@typescript-eslint/array-type": "off",
      "@typescript-eslint/require-await": "off",
      "pnpm/json-enforce-catalog": "off",
    },
  },
  {
    ignores: [
      "eslint.config.js",
      "prettier.config.js",
      "postcss.config.js",
      "stylelint.config.js",
      "storybook-static/**",
    ],
  },
  ...storybook.configs["flat/recommended"],
];
