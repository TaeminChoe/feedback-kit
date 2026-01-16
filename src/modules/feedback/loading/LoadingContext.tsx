"use client";
import { createContext, ReactNode, useState } from "react";

import Loading from "./Loading";

export const LoadingContext = createContext({
  loadingCount: 0,
  showLoading: () => {},
  hideLoading: () => {},
});

export const LoadingProvider = ({ children }: { children: ReactNode }) => {
  const [loadingCount, setLoadingCount] = useState(0);

  const showLoading = () => setLoadingCount((prev) => prev + 1);
  const hideLoading = () => setLoadingCount((prev) => prev - 1);

  return (
    <LoadingContext.Provider value={{ loadingCount, showLoading, hideLoading }}>
      {children}
      {loadingCount > 0 && <Loading />}
    </LoadingContext.Provider>
  );
};
