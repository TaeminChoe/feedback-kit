import type { Meta, StoryObj } from "@storybook/react";

import { useLoading } from "./useLoading";
import FeedbackProvider from "../core/FeedbackProvider";

function TriggerOnce() {
  const { showLoading, hideLoading } = useLoading();

  const handleClick = () => {
    showLoading();

    setTimeout(() => {
      hideLoading();
    }, 2000);
  };

  return (
    <div className="bg-gray-100 p-8">
      <h1 className="text-xl font-semibold">Loading Trigger Story</h1>
      <p className="mt-2 text-gray-600">
        버튼 클릭 시 showLoading → 2초 후 hideLoading
      </p>

      <button
        type="button"
        className="mt-6 rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
        onClick={handleClick}
      >
        Trigger Loading
      </button>
    </div>
  );
}

const meta = {
  title: "Feedback/Loading",
  parameters: {
    layout: "fullscreen",
    docs: {
      source: {
        code: `
const { showLoading, hideLoading } = useLoading();

const handleClick = () => {
  showLoading();

  setTimeout(() => {
    hideLoading();
  }, 2000);
};
        `.trim(),
      },
    },
  },
  decorators: [
    (Story) => (
      <FeedbackProvider>
        <Story />
      </FeedbackProvider>
    ),
  ],
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const ClickTrigger: Story = {
  render: () => <TriggerOnce />,
};
