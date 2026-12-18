import type { Meta, StoryObj } from '@storybook/nextjs-vite';

import { StatusMessage, type StatusMessageProps } from './StatusMessage';

const meta = {
  title: 'Components/StatusMessage',
  component: StatusMessage,
  argTypes: {
    status: { control: 'inline-radio', options: ['success', 'failure'] },
    children: { control: 'text', name: 'message' },
  },
  args: { status: 'success', children: '' },
  parameters: { controls: { include: ['status', 'children'] } },
  // An empty message shows the approved text for the chosen status.
  render: ({ status, children }) => (
    <div className="max-w-lead">
      <StatusMessage status={status}>
        {children ||
          (status === 'success'
            ? 'Thanks — your message is on its way. I aim to respond within two working days.'
            : "Something went wrong and the message didn't send. Try again in a moment.")}
      </StatusMessage>
    </div>
  ),
} satisfies Meta<StatusMessageProps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
