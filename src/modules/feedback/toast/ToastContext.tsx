"use client";
import { useRef, useState, createContext, PropsWithChildren } from "react";

import Toast from "./Toast";

type STATUS_TYPE = "error" | "success" | "info";

interface ToastType {
  id: string;
  type: STATUS_TYPE;
  title: string;
  message: string;
}

interface ContextType {
  showToast: ({
    type,
    title,
    message,
  }: {
    type: STATUS_TYPE;
    title: string;
    message: string;
  }) => void;
}

export const ToastContext = createContext<ContextType>({
  showToast: () => {},
});

export const ToastProvider = ({ children }: PropsWithChildren) => {
  const toastTimer = useRef<NodeJS.Timeout>(null);

  const [toasts, setToasts] = useState<ToastType[]>([]);

  const showToast = ({
    type,
    title,
    message,
  }: {
    type: STATUS_TYPE;
    title: string;
    message: string;
  }) => {
    const id = String(new Date().getTime());
    setToasts((prev) => {
      return [
        ...prev,
        {
          id,
          type,
          title,
          message,
        },
      ];
    });

    const timer = setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
    toastTimer.current = timer;
  };

  const handleClose = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toasts.map((toast) => {
        return (
          <Toast
            key={toast.id}
            type={toast.type}
            title={toast.title}
            message={toast.message}
            onClose={() => handleClose(toast.id)}
          />
        );
      })}
    </ToastContext.Provider>
  );
};
