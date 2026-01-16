"use client";
import { useMemo } from "react";

import { useFeedback } from "@/modules/feedback/core/useFeedback";

import Section from "@/ui/molecule/Section";
import DemoModal from "@/ui/organism/DemoModal";
import DemoButton from "@/ui/primitive/DemoButton";
import FullScreenDemoModal from "@/ui/organism/FullScreenDemoModal";

type ModalData = {
  from: "demo";
  createdAt: string;
  note?: string;
};

export default function FeedbackDemoPage() {
  const { toast, alert, loading, modal } = useFeedback();

  const nowISO = useMemo(() => new Date().toISOString(), []);

  const openSuccessToast = () => {
    toast.showToast({
      type: "success",
      title: "Success",
      message: "성공 토스트입니다.",
    });
  };

  const openInfoToast = () => {
    toast.showToast({
      type: "info",
      title: "Info",
      message: "정보 토스트입니다.",
    });
  };

  const openErrorToast = () => {
    toast.showToast({
      type: "error",
      title: "Error",
      message: "에러 토스트입니다.",
    });
  };

  const handleOpenAlert = () => {
    alert.openAlert({
      title: "알림",
      message: "openAlert 동작 확인!",
    });
  };

  const handleOpenConfirmAlert = () => {
    alert.openConfirmAlert({
      message: "정말 진행할까요?",
      yes: "확인",
      no: "취소",
    });
  };

  const handleLoading = () => {
    loading.showLoading();
    window.setTimeout(() => {
      loading.hideLoading();
    }, 2000);
  };

  const openNormalModal = () => {
    const data: ModalData = {
      from: "demo",
      createdAt: nowISO,
    };

    modal.openModal(DemoModal, data, () => {
      // onClose callback
      toast.showToast({
        type: "info",
        title: "Modal closed",
        message: "기본 모달이 닫혔습니다.",
      });
    });
  };

  const openFullScreenDemoModal = () => {
    const data: ModalData = {
      from: "demo",
      createdAt: nowISO,
      note: "full screen",
    };

    modal.openFullScreenModal(FullScreenDemoModal, data, () => {
      toast.showToast({
        type: "info",
        title: "FullScreen closed",
        message: "풀스크린 모달이 닫혔습니다.",
      });
    });
  };

  return (
    <main className="mx-auto max-w-4xl space-y-6 p-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">Feedback UI Demo</h1>
        <p className="text-sm text-zinc-600">
          버튼 클릭으로 toast / alert / loading / modal 동작을 확인합니다.
        </p>
      </header>

      <Section
        title="Toast"
        description="toast.toast.showToast({ type, title, message })"
      >
        <DemoButton onClick={openSuccessToast}>Success</DemoButton>
        <DemoButton onClick={openInfoToast}>Info</DemoButton>
        <DemoButton onClick={openErrorToast}>Error</DemoButton>
        <DemoButton
          onClick={() =>
            toast.showToast({
              type: "info",
              title: "Long text",
              message:
                "긴 메시지 테스트: 줄바꿈/최대폭/레이아웃이 깨지지 않는지 확인합니다. 아주 길게 넣어도 괜찮아야 합니다.",
            })
          }
        >
          Long message
        </DemoButton>
      </Section>

      <Section
        title="Alert"
        description="alert.openAlert({ title, message }), alert.openConfirmAlert({ message, yes, no })"
      >
        <DemoButton onClick={handleOpenAlert}>Open alert</DemoButton>
        <DemoButton onClick={handleOpenConfirmAlert}>
          Open confirm alert
        </DemoButton>
      </Section>

      <Section
        title="Loading"
        description="loading.showLoading() → 2초 후 loading.hideLoading()"
      >
        <DemoButton onClick={handleLoading}>Auto hide (2s)</DemoButton>
      </Section>

      <Section
        title="Modal"
        description="modal.openModal(children, data, onClose), modal.openFullScreenModal(children, data, onClose)"
      >
        <DemoButton onClick={openNormalModal}>Open modal</DemoButton>
        <DemoButton onClick={openFullScreenDemoModal}>
          Open full screen
        </DemoButton>
      </Section>
    </main>
  );
}
