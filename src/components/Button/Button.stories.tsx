import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { Button, type ButtonProps } from './Button';

const meta = {
  title: 'Components/Button',
  component: Button,
  argTypes: {
    variant: { control: 'select', options: ['primary', 'secondary'] },
    size: { control: 'select', options: ['md', 'lg'] },
    disabled: { control: 'boolean' },
    disabledReason: { control: 'text' },
    loading: { control: 'boolean' },
    loadingLabel: { control: 'text' },
    fullWidth: { control: 'boolean', description: 'Full width below `md`, the width of its content from `md`.' },
    asLink: { control: 'boolean', description: 'Story only: passes `href`, so the Button renders as a link.' },
  },
  args: { children: 'Contact me', variant: 'primary', size: 'md', disabled: false, disabledReason: 'This action is not available right now.', loading: false, loadingLabel: 'Sending…', fullWidth: false, asLink: false },
  parameters: {
    controls: { include: ['variant', 'size', 'disabled', 'disabledReason', 'loading', 'loadingLabel', 'fullWidth', 'asLink'] },
  },
  render: ({ asLink, ...args }) => {
    const props = args as ButtonProps;
    return asLink ? <Button {...(props as Extract<ButtonProps, { href: unknown }>)} href="#contact" /> : <Button {...props} />;
  },
} satisfies Meta<ButtonProps & { asLink: boolean }>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
