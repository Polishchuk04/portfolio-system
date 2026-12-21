import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import cover from '@/assets/fixitmate-cover.png';

import { ImageLightbox } from './ImageLightbox';

const meta = {
  title: 'Components/ImageLightbox',
  component: ImageLightbox,
  argTypes: {
    alt: { control: 'text' },
    sizes: { control: 'text' },
  },
  args: {
    image: cover,
    alt: 'FixItMate home services application presented on two mobile devices.',
    sizes: '100vw',
  },
  parameters: {
    controls: { include: ['alt', 'sizes'] },
  },
} satisfies Meta<typeof ImageLightbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
