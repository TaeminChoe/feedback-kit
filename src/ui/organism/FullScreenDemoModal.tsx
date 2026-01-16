import { useFeedback } from "@/modules/feedback";
import DemoButton from "../primitive/DemoButton";

interface Props {
  data: any;
}

export default function FullScreenDemoModal({ data }: Props) {
  const { toast, alert, loading } = useFeedback();

  const handleOpenSuccessToast = () => {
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

  return (
    <div className="mx-auto w-full max-w-[720px] space-y-4 p-4">
      <div className="w-full max-w-[520px] space-y-4">
        <div className="space-y-1">
          <h3 className="text-base font-semibold">풀스크린 모달 컨텐츠</h3>
          <p className="text-sm text-zinc-600">
            아래 버튼으로 overlay들이 모달 내부에서도 잘 동작하는지
            확인해보세요.
          </p>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-3 text-xs text-zinc-700">
          <div className="font-semibold text-zinc-900">data</div>
          <pre className="mt-2 overflow-auto whitespace-pre-wrap">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>

        <div className="flex flex-wrap gap-2">
          <DemoButton onClick={handleOpenSuccessToast}>
            Toast success
          </DemoButton>
          <DemoButton onClick={openErrorToast}>Toast error</DemoButton>
          <DemoButton onClick={handleOpenAlert}>Alert</DemoButton>
          <DemoButton onClick={handleOpenConfirmAlert}>
            Confirm alert
          </DemoButton>
          <DemoButton onClick={handleLoading}>Loading 2s</DemoButton>
        </div>

        <p className="text-xs text-zinc-500">
          * 모달 닫기는 모달 UI의 닫기 버튼/배경 클릭 등 기존 동작을 사용합니다.
        </p>
      </div>

      <div className="rounded-xl border border-zinc-200 p-4">
        <p className="text-sm text-zinc-700">
          풀스크린 모달은 긴 컨텐츠/폼도 테스트하기에 좋습니다.
        </p>
        <div className="mt-3 flex gap-2">
          <DemoButton onClick={openInfoToast}>Toast info</DemoButton>
        </div>
      </div>
    </div>
  );
}
