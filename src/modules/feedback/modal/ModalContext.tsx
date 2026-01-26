"use client";
import {
  Fragment,
  useState,
  ReactNode,
  useCallback,
  createContext,
  ComponentType,
} from "react";

import Modal from "./components/Modal";
import FullScreenModal from "./components/FullScreenModal";

export interface openModalProps {
  options: {
    size: "lg" | "md";
    children: ComponentType<any>;
    data?: any;
  };
  onClose?: (res: any) => void;
}

export interface ModalType {
  id: string;
  size: "lg" | "md" | "full";
  children: ComponentType<any>;
  open: boolean;
  data?: any;
  onClose?: (data: any) => void;
}

export interface ModalContextProps {
  openModal: (
    children: ComponentType<any>,
    data?: any,
    onClose?: (data: any) => void
  ) => void;
  openFullScreenModal: (
    children: ComponentType<any>,
    data?: any,
    onClose?: (data: any) => void
  ) => void;
}

const defaultModalContext: ModalContextProps = {
  openModal: () => {},
  openFullScreenModal: () => {},
};

export const ModalContext =
  createContext<ModalContextProps>(defaultModalContext);

export const ModalProvider = ({ children }: { children: ReactNode }) => {
  const [modals, setModals] = useState<ModalType[]>([]);

  const openModal = useCallback(
    (
      children: ComponentType<any>,
      data?: any,
      onClose?: (data: any) => void,
      size?: "md"| "lg",
    ) => {
      const newModal: ModalType = {
        size: size ?? "md",
        children,
        open: true,
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        data,
        onClose,
      };
      setModals((prev) => {
        return [...prev, newModal];
      });
    },
    [modals]
  );

  const openFullScreenModal = useCallback(
    (
      children: ComponentType<any>,
      data?: any,
      onClose?: (data: any) => void
    ) => {
      const newModal: ModalType = {
        size: "full",
        children,
        open: true,
        id: `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
        data,
        onClose,
      };
      setModals((prev) => {
        return [...prev, newModal];
      });
    },
    [modals]
  );

  const closeModal = useCallback(
    (id: string, res?: any) => {
      const closedIndex = modals.findIndex((item) => item.id === id);
      if (modals[closedIndex].onClose) modals[closedIndex].onClose(res);
      setModals((prev) => {
        const updatedModal = [...prev];
        updatedModal[closedIndex].open = false;
        return updatedModal;
      });
    },
    [modals]
  );

  return (
    <ModalContext.Provider value={{ openModal, openFullScreenModal }}>
      {children}
      {modals.map((modal, idx) => {
        return (
          <Fragment key={idx}>
            {modal.open && modal.size !== "full" && (
              <Modal size={modal.size} onClose={() => closeModal(modal.id)}>
                <modal.children
                  data={modal.data}
                  onClose={(res: any) => closeModal(modal.id, res)}
                />
              </Modal>
            )}
            {modal.open && modal.size === "full" && (
              <FullScreenModal onClose={() => closeModal(modal.id)}>
                <modal.children
                  data={modal.data}
                  onClose={(res: any) => closeModal(modal.id, res)}
                />
              </FullScreenModal>
            )}
          </Fragment>
        );
      })}
    </ModalContext.Provider>
  );
};
