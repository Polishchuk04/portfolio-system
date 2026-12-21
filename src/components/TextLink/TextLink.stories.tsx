import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { TextLink } from './TextLink';

const meta = {
  title: 'Components/TextLink',
  component: TextLink,
  argTypes: {
    size: { control: 'select', options: ['body', 'caption'] },
    tone: { control: 'select', options: ['default', 'light'] },
    arrow: { control: 'select', options: ['up-right', 'right', 'left', 'none'] },
    compact: { control: 'boolean' },
    layout: { control: 'select', options: ['inline', 'row'] },
    disabled: { control: 'boolean' },
    disabledReason: { control: 'text' },
    current: { control: 'boolean' },
  },
  args: { children: 'Get in touch', href: '#contact', size: 'body', tone: 'default', arrow: 'up-right', compact: false, layout: 'inline', disabled: false, disabledReason: 'Coming soon', current: false },
  parameters: {
    controls: { include: ['size', 'tone', 'arrow', 'compact', 'layout', 'disabled', 'disabledReason', 'current'] },
  },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  // The light tone is for an `accent` background, so the canvas follows the control.
  decorators: [
    (Story, { args }) => (
      <div className={args.tone === 'light' ? 'bg-accent p-6' : ''}>
        <Story />
      </div>
    ),
  ],
};
