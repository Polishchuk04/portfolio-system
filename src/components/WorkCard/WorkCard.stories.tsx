import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import type React from 'react';

import cover from '@/assets/fixitmate-cover.png';

import { WorkCard } from './WorkCard';

const meta = {
  title: 'Components/WorkCard',
  component: WorkCard,
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    href: { control: 'text' },
    unavailableReason: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    cover,
    title: 'FixItMate',
    description: 'A mobile app that simplifies booking home services.',
    href: '#work',
    unavailableReason: 'Coming soon',
    disabled: false,
  },
  parameters: {
    controls: { include: ['disabled', 'title', 'description', 'href', 'unavailableReason'] },
  },
  render: ({ disabled, href, ...args }) => <WorkCard {...args} href={disabled ? undefined : href} />,
} satisfies Meta<React.ComponentProps<typeof WorkCard> & { disabled: boolean }>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
