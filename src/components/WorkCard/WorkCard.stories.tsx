import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import cover from '@/assets/fixitmate-cover.png';

import { WorkCard } from './WorkCard';

const meta = {
  title: 'Components/WorkCard',
  component: WorkCard,
  argTypes: {
    title: { control: 'text' },
    description: { control: 'text' },
    href: { control: 'text' },
  },
  args: {
    cover,
    title: 'FixItMate',
    description: 'A mobile app that simplifies booking home services.',
    href: '#work',
  },
  parameters: {
    controls: { include: ['title', 'description', 'href'] },
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
