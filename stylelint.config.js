/**
 * We are using stylelint-config-standard as our base config.
 * https://github.com/stylelint/stylelint-config-standard.
 * But with a few opinionated overrides.
 */

const stylelintConfig = {
  extends: "stylelint-config-standard",
  ignoreFiles: ["src/css/vendor/*"],
  plugins: ["stylelint-use-nesting"],
  rules: {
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
     * Allow numbers to be set to a higher precision.
     */
    "number-max-precision": null,

    /**
     * Designers work with long hex values, not short ones.
     */
    "color-hex-length": "long",

    /**
     * Keywords should be lowercase.
     *
     * SVG keywords should be camelCase.
     *
     * Font family stacks must keep their canonical casing (e.g. "Georgia",
     * "SFMono-Regular") whether set on `font-family` or stored in custom
     * properties such as `--font-family-text`.
     *
     * Ignore properties that are not font-family related.
     */
    "value-keyword-case": [
      "lower",
      {
        camelCaseSvgKeywords: true,
        ignoreProperties: ["font-family", /^--.*font-family/],
      },
    ],

    /**
     * Numbers are easier to manipulate than percentages.
     */
    "alpha-value-notation": "number",

    /**
     * Allow longhand for readability and avoiding setting confusing 0px values on shorthand properties.
     */
    "declaration-block-no-redundant-longhand-properties": null,

    /**
     * Prettier line-breaks long custom properties; when the trailing comment
     * stays on the closing line, Stylelint no longer recognises the previous
     * custom property and false-positives on `after-custom-property`.
     * Section spacing in variable files is handled by comment-empty-line-before.
     */
    "custom-property-empty-line-before": null,

    /**
     * Prettier likes to line break properties, Stylelint treats this like a new block and wants to add a line break.
     */
    "declaration-empty-line-before": null,

    "comment-empty-line-before": [
      "always",
      {
        except: ["first-nested"],
        ignore: ["stylelint-commands", "after-comment"],
      },
    ],

    /**
     * Require kebab-case custom property names, with an optional leading
     * underscore for pseudo-private variables (e.g. `--_prose-max-width`).
     */
    "custom-property-pattern": [
      "^_?([a-z][a-z0-9]*)(-[a-z0-9]+)*$",
      {
        message: (name) =>
          `Expected custom property name "${name}" to be kebab-case`,
      },
    ],

    /**
     * Require kebab-case custom media query names. Segments may start with a
     * digit (e.g. `--2xl-n-above`).
     */
    "custom-media-pattern": [
      "^([a-z0-9][a-z0-9]*)(-[a-z0-9]+)*$",
      {
        message: (name) =>
          `Expected custom media query name "${name}" to be kebab-case`,
      },
    ],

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
