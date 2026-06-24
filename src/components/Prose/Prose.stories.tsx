import preview from "#.storybook/preview";
import { Prose } from "./Prose";
import { ProseExampleContent } from "./ProseExampleContent.tsx";

const proseTextSizes = ["sm", "base", "lg", "xl", "2xl"] as const;
const proseBreakpoints = ["sm", "md", "lg", "xl", "2xl"] as const;

const proseResponsiveSizeOptions = proseBreakpoints.flatMap((breakpoint) =>
  proseTextSizes.map((textSize) => `${breakpoint}:${textSize}`),
);

const defaultArgs = {
  appearance: "dark" as const,
  size: "base" as const,
  width: "full" as const,
  children: <ProseExampleContent />,
};

const meta = preview.meta({
  component: Prose,
  title: "Components/Prose",
  argTypes: {
    size: {
      control: "select",
      options: proseTextSizes,
      description: "Base text size (required).",
    },
    responsiveSizes: {
      control: "multi-select",
      options: proseResponsiveSizeOptions,
      description:
        "Optional breakpoint overrides. Each breakpoint (sm, md, lg, xl, 2xl) may only be used once.",
    },
    appearance: {
      control: "select",
      options: ["light", "dark"],
    },
    width: {
      control: "select",
      options: ["full", "optimal"],
    },
  },
  args: defaultArgs,
});

export const Sm = meta.story({
  args: { ...defaultArgs, size: "sm" },
});

export const Base = meta.story({
  args: { ...defaultArgs, size: "base" },
});

export const Lg = meta.story({
  args: { ...defaultArgs, size: "lg" },
});

export const Xl = meta.story({
  args: { ...defaultArgs, size: "xl" },
});

export const TwoXl = meta.story({
  name: "2xl",
  args: { ...defaultArgs, size: "2xl" },
});

export const Responsive = meta.story({
  args: {
    ...defaultArgs,
    size: "2xl",
    responsiveSizes: ["md:sm", "xl:lg"],
  },
});
