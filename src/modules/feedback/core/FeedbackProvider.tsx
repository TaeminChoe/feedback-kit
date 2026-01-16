"use client";
import { AlertProvider } from "../alert";
import { ModalProvider } from "../modal";
import { ToastProvider } from "../toast";
import { LoadingProvider } from "../loading";

const Providers = [
  LoadingProvider,
  ToastProvider,
  AlertProvider,
  ModalProvider,
] as const;

export default function FeedbackProvider({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return Providers.reduceRight(
    (acc, Provider) => <Provider>{acc}</Provider>,
    children
  );
}
