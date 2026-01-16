import { useEffect, useRef, useState } from "react";

import {
  CloseIcon,
  CheckIcon,
  CircleBangIcon,
} from "@/modules/feedback/ui/icons";

const TYPE = {
  error: "border-l-red-500",
  success: "border-l-emerald-600",
  info: "border-l-zinc-500",
};

type Type = keyof typeof TYPE;

interface Props {
  type: Type;
  title: string;
  message: string;
  onClose: () => void;
  autoCloseMs?: number; // default 3000
  enterMs?: number; // default 420
  exitMs?: number; // default 320
}

export default function Toast({
  type,
  title,
  message,
  onClose,
  autoCloseMs = 3000,
  enterMs = 420,
  exitMs = 320,
}: Props) {
  const [closing, setClosing] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = window.setTimeout(
      () => setClosing(true),
      Math.max(0, autoCloseMs - exitMs)
    );
    timers.current.push(t);
    return () => timers.current.forEach(clearTimeout);
  }, [autoCloseMs, exitMs]);

  return (
    <div className="fixed left-1/2 bottom-[60px] z-[120] w-[500px] -translate-x-1/2 bg-white">
      <div
        className={`
          toast-box
          shadow-lg bg-white border-l-[3px]
          ${TYPE[type]}
          ${closing ? "toast-exit" : "toast-enter"}
        `}
        style={{
          ["--enter-ms" as any]: `${enterMs}ms`,
          ["--exit-ms" as any]: `${exitMs}ms`,
        }}
      >
        <div className="flex items-center justify-between px-4 py-2">
          <div className="mr-2 flex items-center">
            {type === "error" && (
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-red-50">
                <CloseIcon className="h-4 w-4 text-red-500" />
              </div>
            )}

            {type === "info" && (
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-100">
                <CircleBangIcon className="h-4 w-4 text-zinc-500" />
              </div>
            )}

            {type === "success" && (
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
                <CheckIcon className="h-4 w-4 text-emerald-600" />
              </div>
            )}

            <p className="ml-3 text-sm font-semibold leading-[21px] text-zinc-700">
              {title}
              <span className="block whitespace-pre-line text-xs font-medium leading-[18px] text-zinc-500">
                {message}
              </span>
            </p>
          </div>

          <CloseIcon
            className="h-4 w-4 cursor-pointer text-zinc-500"
            onClick={() => {
              if (closing) return;
              setClosing(true);

              const t = window.setTimeout(onClose, exitMs);
              timers.current.push(t);
            }}
          />
        </div>
      </div>
    </div>
  );
}
