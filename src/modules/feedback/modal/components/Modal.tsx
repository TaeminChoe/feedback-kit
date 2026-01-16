import { useEffect, useRef, useState } from "react";

import { CloseIcon } from "@/modules/feedback/ui/icons";

export interface Props {
  children: React.ReactNode;
  size: "md" | "lg";
  onClose: () => void;
}

export default function Modal({ size = "md", children, onClose }: Props) {
  const [visible, setVisible] = useState(false);
  const [align, setAlign] = useState<"start" | "center">("center");
  const contentRef = useRef<HTMLDivElement>(null);

  const sizeClasses =
    size === "md" ? "max-w-[340px]" : size === "lg" ? "max-w-[800px]" : "";

  // 뒤로가기 방지
  useEffect(() => {
    window.history.pushState(null, "", window.location.href);

    const handlePopState = () => {
      window.history.pushState(null, "", window.location.href);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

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
      {/* dimmed & blur background */}
      <div
        className={`
          fixed inset-0
          bg-black/30 backdrop-blur-sm
          transition-opacity duration-200
          ${visible ? "opacity-100" : "opacity-0"}
        `}
      />

      {/* modal wrapper */}
      <div
        className={`
          fixed inset-0 z-[100]
          flex justify-center
          ${align === "start" ? "items-start" : "items-center"}
          overflow-y-auto py-40
        `}
        onClick={handleClose}
        data-testid="modal"
      >
        {/* modal content */}
        <div
          ref={contentRef}
          className={`
            relative w-full ${sizeClasses} mx-4
            rounded-xl bg-white shadow-lg
            transform transition-all duration-200
            ${visible ? "scale-100 opacity-100" : "scale-95 opacity-0"}
          `}
          onClick={(e) => e.stopPropagation()}
        >
          {/* close button */}
          <button
            className="absolute right-5 top-5"
            onClick={handleClose}
            aria-label="Close modal"
          >
            <CloseIcon className="h-6 w-6 cursor-pointer text-zinc-800" />
          </button>

          <div className="p-5 text-zinc-700">{children}</div>
        </div>
      </div>
    </>
  );
}
