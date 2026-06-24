import postcssGlobalData from "@csstools/postcss-global-data";
import postcssPresetEnv from "postcss-preset-env";

const postcssConfig = {
  plugins: [
    postcssGlobalData({
      files: ["./src/css/custom-media.css", "./src/css/mixins.css"],
    }),
    postcssPresetEnv({
      stage: 3,
      features: {
        /**
         * We want to use CSS Nesting Rules, which are currently Stage 2. Once
         * these rules go to Stage 3, we can probably update our dependencies
         * and remove this config file again to defer to Next's defualts.
         *
         * https://preset-env.cssdb.org/features/#nesting-rules
         */
        "nesting-rules": true,
        // Stage 2 feature — not included when stage is 3 unless enabled explicitly.
        "custom-media-queries": true,
        // Experimental (stage 0) feature — must be enabled explicitly.
        mixins: true,
      },
    }),
  ],
};

export default postcssConfig;
