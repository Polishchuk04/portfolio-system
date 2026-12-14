import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Tooltip } from './Tooltip';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  argTypes: {
    position: { control: 'select', options: ['fixed', 'cursor'] },
    text: { control: 'text' },
  },
  args: {
    id: 'tooltip-demo',
    text: 'Coming soon',
    position: 'fixed',
    children: (
      <span
        role="link"
        aria-disabled="true"
        aria-describedby="tooltip-demo"
        tabIndex={0}
        className="inline-flex min-h-12 cursor-not-allowed items-center rounded-control text-body text-ink-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        About
      </span>
    ),
  },
  parameters: { controls: { include: ['position', 'text'] } },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
