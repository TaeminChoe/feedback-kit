# feedback-kit

feedback-kit은 Toast · Alert · Modal · Loading 과 같은
사용자 피드백 UI를 일관된 API와 Provider 구조로 제공하는 React/Next.js용 모듈입니다.

> 버튼 트리거 기반 UX를 전제로 설계되었으며,
> Context 기반 상태 관리 + Tailwind CSS 스타일링을 사용합니다.

---

## ✨ Features

- ✅ 통합 Feedback Provider
  - 하나의 FeedbackProvider로 모든 피드백 UI 관리
- ✅ 명확한 Hook API
  - useToast, useAlert, useModal, useLoading
- ✅ Overlay 계층 분리
  - Modal 위 Alert / Toast / Loading 처리 가능
- ✅ Next.js App Router 호환
- ✅ Portal 없이 동작
  - Context + DOM 레이어(z-index) 기반 구조
- ✅ Demo Page 제공
  - 실제 UX 시나리오 기반 테스트 가능

---

## 📦 포함된 UI

### UI

- Toast: 성공 / 정보 / 에러 메시지 표시
- Alert: 단순 알림 / 확인·취소 다이얼로그
- Modal: 일반 모달 / Fullscreen 모달
- Loading: 전역 로딩 오버레이

---

## 🧱 Project Structure

```bash
src/modules/feedback
├── alert
├── loading
├── modal
├── toast
├── ui
│   └── icons
├── core
│   ├── FeedbackProvider.tsx
│   └── useFeedback.ts
└── index.ts
```

- 각 기능은 독립적인 Context + Hook 구조
- core/FeedbackProvider가 모든 Provider를 통합
- 외부에서는 feedback/index.ts만 import

---

## 🚀 Getting Started

### 1. Provider 설정

App Router 기준으로 루트 레이아웃에서 감싸주세요.

```typescript
// src/app/layout.tsx
import { FeedbackProvider } from "@/modules/feedback";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>
        <FeedbackProvider>{children}</FeedbackProvider>
      </body>
    </html>
  );
}
```

---

## 🔌 Hooks API

### Toast

```typescript
const toast = useToast();

toast.show({
  type: "success" | "info" | "error",
  title: string;
  message: string;
});
```

### Alert

```typescript
const alert = useAlert();

alert.openAlert({
  title: string;
  message: string;
});

alert.openConfirmAlert({
  message: string;
  yes: string; // 확인 버튼 문구
  no: string;  // 취소 버튼 문구
});
```

### Loading

```typescript
const loading = useLoading();

loading.showLoading();
loading.hideLoading();
```

예시 (자동 종료):

```typescript
loading.showLoading();
setTimeout(() => loading.hideLoading(), 2000);
```

### Modal

```typescript
const modal = useModal();

modal.openModal(
  <ModalContent />,
  data,
  onClose
);

modal.openFullScreenModal(
  <ModalContent />,
  data,
  onClose
);
```

- `children`: 렌더될 React 컴포넌트
- `data`: 모달과 함께 전달할 임의 데이터
- `onClose`: 모달 닫힘 콜백

---

## 🧩 useFeedback (Optional)

모든 피드백 기능을 한 번에 사용하는 경우:

```typescript
const { toast, alert, modal, loading } = useFeedback();

toast.show(...);
modal.openModal(...);
```

> ⚠️ 내부에서는 각 Hook을 그대로 반환하며, API 충돌을 방지하기 위해 spread 방식은 사용하지 않습니다.

---

## 🧪 Demo Page

feedback-kit에는 실제 UX 흐름을 검증할 수 있는 버튼 트리거 기반 데모 페이지가 포함되어 있습니다.

- Toast / Alert / Modal / Loading 시나리오별 버튼 제공
- 모달 내부에서 다른 feedback 호출 테스트 가능

---

## 🛠 Tech Stack

- React
- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- Context API (No external state library)

```json
// package.json
{
  "name": "feedback-kit",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint"
  },
  "dependencies": {
    "next": "16.1.1",
    "react": "19.2.3",
    "react-dom": "19.2.3"
  },
  "devDependencies": {
    "@tailwindcss/postcss": "^4",
    "@types/node": "^20",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "babel-plugin-react-compiler": "1.0.0",
    "eslint": "^9",
    "eslint-config-next": "16.1.2",
    "prettier": "^3.8.0",
    "tailwindcss": "^4",
    "typescript": "^5"
  }
}
```
