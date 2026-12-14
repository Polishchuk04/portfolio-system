import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { TextLink } from './TextLink';

const meta = {
  title: 'Components/TextLink',
  component: TextLink,
  argTypes: {
    size: { control: 'select', options: ['body', 'caption'] },
    disabled: { control: 'boolean' },
    disabledReason: { control: 'text' },
  },
  args: { children: 'Get in touch', href: '#contact', size: 'body', disabled: false, disabledReason: 'Coming soon' },
  parameters: {
    controls: { include: ['size', 'disabled', 'disabledReason'] },
  },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
