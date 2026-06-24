import preview from "#.storybook/preview";
import { Hero } from "./Hero";

const defaultArgs = {
  kicker: "Introducing Prose",
  headline: "Beautiful typography for the web",
  text: (
    <>
      <p>
        A flexible component library for long-form content, built with CSS
        variables and responsive sizing.
      </p>
      <p>
        Customize appearance, width, and text scale to match your design system
        across breakpoints.
      </p>
    </>
  ),
};

const meta = preview.meta({
  component: Hero,
  title: "Components/Hero",
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    kicker: {
      control: "text",
      description: "Short label shown above the headline.",
    },
    headline: {
      control: "text",
      description: "Primary heading.",
    },
    text: {
      control: false,
      description: "Supporting copy below the headline.",
    },
  },
  args: defaultArgs,
});

export const Default = meta.story({
  args: defaultArgs,
});

export const HeadlineOnly = meta.story({
  args: {
    kicker: undefined,
    headline: defaultArgs.headline,
    text: undefined,
  },
});

export const WithLongText = meta.story({
  args: {
    ...defaultArgs,
    text: (
      <>
        <p>
          A flexible component library for long-form content, built with CSS
          variables and responsive sizing.
        </p>
        <p>
          Customize appearance, width, and text scale to match your design
          system across breakpoints.
        </p>
        <p>
          Prose handles headings, lists, blockquotes, and inline elements out of
          the box, so you can focus on content rather than markup.
        </p>
      </>
    ),
  },
});
