import { useEffect, useState } from "react";

import { CloseIcon } from "@/modules/feedback/ui/icons";

export interface Props {
  children: React.ReactNode;
  onClose: () => void;
}

export default function FullScreenModal({ children, onClose }: Props) {
  const [visible, setVisible] = useState(false);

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
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 200);
  };

  return (
    <div
      data-testid="fullscreen-modal"
      className="fixed inset-0 z-[100] overflow-y-auto"
      onClick={handleClose}
    >
      {/* modal content */}
      <div
        className={`
          relative w-full bg-white
          transform transition-all duration-200
          ${visible ? "scale-100 opacity-100" : "scale-50 opacity-0"}
        `}
        onClick={(e) => e.stopPropagation()}
      >
        {/* close button */}
        <button
          className="absolute right-11 top-11"
          onClick={handleClose}
          aria-label="Close fullscreen modal"
        >
          <CloseIcon className="h-6 w-6 cursor-pointer text-zinc-800" />
        </button>

        <div className="flex min-h-screen w-full items-center justify-center text-zinc-700">
          {children}
        </div>
      </div>
    </div>
  );
}
