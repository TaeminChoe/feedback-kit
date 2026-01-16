import { useEffect, useRef, useState } from "react";

export interface Props {
  title?: string;
  content: string;
  buttons: {
    text: string;
    color: "black" | "purple";
    onClick(): void;
    className?: string;
  }[];
  onClose(): void;
}

const BUTTON_COLOR_CLASS: Record<Props["buttons"][number]["color"], string> = {
  black: "bg-zinc-800 text-white hover:bg-zinc-800/80",
  purple: "bg-indigo-600 text-white hover:bg-indigo-600/80",
};

export default function AlertModal({
  title,
  content,
  buttons,
  onClose,
}: Props) {
  const [visible, setVisible] = useState(false);
  const [align, setAlign] = useState<"start" | "center">("center");
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));

    const updateAlign = () => {
      const contentHeight = contentRef.current?.offsetHeight ?? 0;
      const viewportHeight = window.innerHeight;
      setAlign(contentHeight >= viewportHeight ? "start" : "center");
    };

    const observer = new ResizeObserver(updateAlign);
    if (contentRef.current) observer.observe(contentRef.current);
    updateAlign();

    return () => observer.disconnect();
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 200);
  };

  return (
    <>
      {/* dimmed background */}
      <div
        className={`
          fixed inset-0 z-[100]
          bg-black/50
          transition-opacity duration-200
          ${visible ? "opacity-100" : "opacity-0"}
        `}
        onClick={(e) => {
          e.stopPropagation();
          handleClose();
        }}
      />

      {/* wrapper */}
      <div
        className={`
          fixed inset-0 z-[110]
          flex justify-center
          ${align === "start" ? "items-start" : "items-center"}
          overflow-y-auto py-20
        `}
        role="dialog"
        aria-modal="true"
      >
        {/* modal */}
        <div
          ref={contentRef}
          className={`
            w-[330px] mx-4
            rounded-xl bg-white shadow-lg ring-1 ring-zinc-200
            p-7 text-center
            transform transition-all duration-200
            ${visible ? "scale-100 opacity-100" : "scale-95 opacity-0"}
          `}
          onClick={(e) => e.stopPropagation()}
        >
          {title && (
            <p className="text-base font-semibold leading-6 text-zinc-800">
              {title}
            </p>
          )}

          <p
            className="pt-2 pb-6 text-sm font-medium leading-[21px] text-zinc-700"
            dangerouslySetInnerHTML={{ __html: content }}
          />

          <ul className="flex w-full items-center justify-center gap-2">
            {buttons.map((btn, idx) => (
              <button
                key={idx}
                className={`
                  inline-flex w-full items-center justify-center
                  rounded px-4 py-2 whitespace-nowrap
                  text-sm font-semibold leading-[21px]
                  transition-colors
                  disabled:cursor-not-allowed
                  ${BUTTON_COLOR_CLASS[btn.color]}
                  ${btn.className ?? ""}
                `}
                onClick={() => {
                  setVisible(false);
                  setTimeout(() => btn.onClick(), 200);
                }}
              >
                {btn.text}
              </button>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
