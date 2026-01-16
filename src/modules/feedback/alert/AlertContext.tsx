"use client";
import {
  useState,
  Fragment,
  ReactNode,
  useCallback,
  createContext,
} from "react";
import AlertModal from "./AlertModal";

type TYPE_ALERT = "alert";
type TYPE_CONFIRM = "confirm";

export interface OpenAlertType {
  title?: string;
  message: string;
}
interface OpenConfirmType {
  title?: string;
  message: string;
  yes?: string;
  no?: string;
}
export interface AlertType {
  type: TYPE_ALERT | TYPE_CONFIRM;
  title?: string;
  message: string;
  open: boolean;
  onClose?: (response?: any) => void;
  yes?: string;
  no?: string;
}

interface ContextType {
  openAlert: ({ title, message }: OpenAlertType, onClose?: () => void) => void;
  openConfirmAlert: (
    { message, yes, no }: OpenConfirmType,
    onClose?: (response: any) => void
  ) => void;
}

export const AlertContext = createContext<ContextType>({
  openAlert: () => {},
  openConfirmAlert: () => {},
});

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [alerts, setAlerts] = useState<AlertType[]>([]);

  const openAlert = useCallback(
    ({ title, message }: OpenAlertType, onClose?: () => void) => {
      const newAlert: AlertType = {
        type: "alert",
        title,
        message,
        onClose,
        open: true,
      };
      setAlerts((prev) => {
        return [...prev, newAlert];
      });
    },
    []
  );

  const openConfirmAlert = useCallback(
    (
      { title, message, yes, no }: OpenConfirmType,
      onClose?: (response?: any) => void
    ) => {
      const newConfirmAlert: AlertType = {
        type: "confirm",
        title,
        message,
        yes,
        no,
        open: true,
        onClose,
      };
      setAlerts((prev) => {
        return [...prev, newConfirmAlert];
      });
    },
    []
  );

  const close = useCallback(
    (index: number, response?: string) => {
      if (alerts[index].onClose) alerts[index].onClose(response);
      setAlerts((prev) => {
        const updatedAlert = [...prev];
        updatedAlert[index].open = false;
        return updatedAlert;
      });
    },
    [alerts]
  );

  return (
    <AlertContext.Provider value={{ openAlert, openConfirmAlert }}>
      {children}
      {alerts.map((alert, idx) => {
        return (
          <Fragment key={idx}>
            {alert.open && alert.type === "alert" && (
              <AlertModal
                key={idx}
                title={alert.title}
                content={alert.message}
                buttons={[
                  {
                    text: "확인",
                    color: "purple",
                    onClick: () => close(idx),
                  },
                ]}
                onClose={() => close(idx)}
              />
            )}
            {alert.open && alert.type === "confirm" && (
              <AlertModal
                key={idx}
                title={alert.title}
                content={alert.message}
                buttons={[
                  {
                    text: alert.no || "취소",
                    color: "black",
                    onClick: () => close(idx, "NO"),
                  },
                  {
                    text: alert.yes || "확인",
                    color: "purple",
                    onClick: () => close(idx, "YES"),
                  },
                ]}
                onClose={() => close(idx)}
              />
            )}
          </Fragment>
        );
      })}
    </AlertContext.Provider>
  );
};
