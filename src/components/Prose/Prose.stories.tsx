import { Prose } from './Prose'
import { ProseExampleContent } from './ProseExampleContent.tsx'
import type { Meta, StoryObj } from '@storybook/tanstack-react'

const proseTextSizes = ['sm', 'base', 'lg', 'xl', '2xl'] as const
const proseBreakpoints = ['sm', 'md', 'lg', 'xl', '2xl'] as const

const proseResponsiveSizeOptions = proseBreakpoints.flatMap((breakpoint) =>
  proseTextSizes.map((textSize) => `${breakpoint}:${textSize}`),
)

const meta: Meta<typeof Prose> = {
  title: 'Components/Prose',
  component: Prose,
  parameters: {
    layout: 'padded',
  },
  argTypes: {
    size: {
      control: 'select',
      options: proseTextSizes,
      description: 'Base text size (required).',
    },
    responsiveSizes: {
      control: 'multi-select',
      options: proseResponsiveSizeOptions,
      description:
        'Optional breakpoint overrides. Each breakpoint (sm, md, lg, xl, 2xl) may only be used once.',
    },
    appearance: {
      control: 'select',
      options: ['light', 'dark'],
    },
    width: {
      control: 'select',
      options: ['full', 'optimal'],
    },
  },
  args: {
    appearance: 'dark',
    size: 'base',
    width: 'full',
    children: <ProseExampleContent />,
  },
}
export default meta

type Story = StoryObj<typeof Prose>

export const Sm: Story = {
  args: { size: 'sm' },
}

export const Base: Story = {
  args: { size: 'base' },
}

export const Lg: Story = {
  args: { size: 'lg' },
}

export const Xl: Story = {
  args: { size: 'xl' },
}

export const TwoXl: Story = {
  name: '2xl',
  args: { size: '2xl' },
}

export const Responsive: Story = {
  args: {
    size: '2xl',
    responsiveSizes: ['md:sm', 'xl:lg'],
  },
}
