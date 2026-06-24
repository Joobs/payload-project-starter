const stylelintConfig = {
  extends: "stylelint-config-recommended",
  ignoreFiles: ["src/css/vendor/*"],
  plugins: ["stylelint-use-nesting"],
  rules: {
    /**
     * Eg.
     *
     * (min-width: 600px) ❌
     * (width >= 600px) ✅
     *
     * (max-width: 599px) ❌
     * (width < 600px) ✅
     */
    "media-feature-range-notation": "context",
    /**
     * Eg.
     *
     * ❌
     * .foo {
     *   color: red;
     * }
     * .foo::after {
     *   color: blue;
     * }
     *
     * ✅
     * .foo {
     *   color: red;
     *
     *   &::after {
     *     color: blue;
     *   }
     * }
     */
    "csstools/use-nesting": "always",

    /**
     * Eg.
     *
     * rgba(0, 0, 0, 0.35) ❌
     * rgb(0 0 0 / 0.35) ✅
     *
     * rgb(var(--color-june-red-rgb) / 0.9) ✅
     */
    "color-function-notation": "modern",
    "color-function-alias-notation": "without-alpha",

    /**
     * Seeing as we're using CSS Modules, we need to permit the use of the
     * "special" pseudo selector `:global`.
     */
    "selector-pseudo-class-no-unknown": [
      true,
      {
        ignorePseudoClasses: ["global"],
      },
    ],

    /**
     * Permit the `@mixin` / `@apply` at-rules consumed by
     * `@csstools/postcss-mixins` (enabled via postcss-preset-env).
     */
    "at-rule-no-unknown": [
      true,
      {
        ignoreAtRules: ["mixin", "apply"],
      },
    ],
  },
};

export default stylelintConfig;
