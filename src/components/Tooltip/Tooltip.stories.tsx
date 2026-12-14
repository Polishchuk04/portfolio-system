import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Tooltip } from './Tooltip';

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent';

// The two cases the positions are made for: a small control and a large area.
const smallControl = (
  <span
    role="link"
    aria-disabled="true"
    aria-describedby="tooltip-demo"
    tabIndex={0}
    className={`inline-flex min-h-12 cursor-not-allowed items-center rounded-control px-3 text-body text-ink-muted ${focusRing}`}
  >
    About
  </span>
);

const largeArea = (
  <div
    role="group"
    aria-disabled="true"
    aria-label="Large unavailable area"
    aria-describedby="tooltip-demo"
    tabIndex={0}
    className={`flex aspect-cover w-full cursor-not-allowed items-center justify-center rounded-card border border-line bg-surface p-4 text-center text-body text-ink-muted ${focusRing}`}
  >
    Large unavailable area, such as a project card
  </div>
);

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  argTypes: {
    position: { control: 'select', options: ['fixed', 'cursor'] },
    text: { control: 'text' },
    inset: { control: 'boolean' },
    fill: { control: 'boolean' },
  },
  args: { id: 'tooltip-demo', text: 'Coming soon', position: 'fixed', inset: true, fill: false, children: smallControl },
  parameters: { controls: { include: ['position', 'text', 'inset', 'fill'] } },
  // The padding keeps the centered hint inside the preview.
  render: ({ position, ...args }) => (
    <div className="flex justify-center p-8">
      {/* A column stretches the large area to the full width. */}
      <div className={position === 'cursor' || args.fill ? 'flex w-full flex-col' : ''}>
        <Tooltip key={position} {...args} position={position}>
          {position === 'cursor' ? largeArea : smallControl}
        </Tooltip>
      </div>
    </div>
  ),
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
