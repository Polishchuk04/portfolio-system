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
    coverAlt: { control: 'text' },
    role: { control: 'text' },
    year: { control: 'number' },
    tags: { control: 'object' },
    variant: { control: 'inline-radio', options: ['default', 'detailed'] },
    headingLevel: { control: 'inline-radio', options: [2, 3] },
    href: { control: 'text' },
    unavailableReason: { control: 'text' },
    disabled: { control: 'boolean' },
  },
  args: {
    cover,
    title: 'FixItMate',
    description: 'A mobile app that simplifies booking home services.',
    coverAlt: 'FixItMate home services application presented on two mobile devices.',
    role: 'UX/UI Designer',
    year: 2026,
    tags: ['Mobile App', 'Home Services', 'UX/UI Design'],
    headingLevel: 3,
    variant: 'default',
    href: '#work',
    unavailableReason: 'Coming soon',
    disabled: false,
  },
  parameters: {
    controls: {
      include: ['disabled', 'title', 'description', 'coverAlt', 'role', 'year', 'tags', 'headingLevel', 'variant', 'href', 'unavailableReason'],
    },
  },
  render: ({ disabled, href, ...args }) => <WorkCard {...args} href={disabled ? undefined : href} />,
} satisfies Meta<React.ComponentProps<typeof WorkCard> & { disabled: boolean }>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
