import type { Meta, StoryObj } from "@storybook/react";

import { useToast } from "./useToast";
import FeedbackProvider from "../core/FeedbackProvider";

type ToastType = "error" | "info" | "success";

type ToastArgs = {
  type: ToastType;
  title: string;
  message: string;
};

function TriggerToast({ type, title, message }: ToastArgs) {
  const { showToast } = useToast();

  const handleClick = () => {
    showToast({ type, title, message });
  };

  return (
    <div className="bg-gray-100 p-8">
      <h1 className="text-xl font-semibold">Toast Controls Story</h1>
      <p className="mt-2 text-gray-600">
        Controls에서 type/title/message를 바꾸고 버튼을 누르면 showToast를
        호출합니다.
      </p>

      <div className="mt-6 rounded-lg border border-gray-200 bg-white p-4">
        <div className="text-sm text-gray-700">
          <div>
            <span className="font-medium">type:</span> {type}
          </div>
          <div className="mt-1">
            <span className="font-medium">title:</span> {title}
          </div>
          <div className="mt-1">
            <span className="font-medium">message:</span> {message}
          </div>
        </div>

        <button
          type="button"
          className="mt-4 rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
          onClick={handleClick}
        >
          Trigger Toast
        </button>
      </div>
    </div>
  );
}

const meta = {
  title: "Feedback/Toast",
  parameters: {
    layout: "fullscreen",
    docs: {
      source: {
        code: `
const { showToast } = useToast();

showToast({
  type: "error",
  title: "Title Generating...",
  message: "Your changes have been saved successfully.",
});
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
  argTypes: {
    type: {
      control: { type: "radio" },
      options: ["success", "info", "error"],
    },
    title: { control: "text" },
    message: { control: "text" },
  },
  args: {
    type: "success",
    title: "Saved!",
    message: "Your changes have been saved successfully.",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof TriggerToast>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Controls: Story = {
  render: (args) => <TriggerToast {...args} />,
};
