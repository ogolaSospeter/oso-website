"use client";

import { createContext, useContext, useTransition, useState } from "react";
import LoadingSpinner from "./LoadingSpinner";

const LoadingContext = createContext({
  isPending: false,
  startLoading: (callback: () => void) => {},
});

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [isPending, startTransition] = useTransition();

  const startLoading = (callback: () => void) => {
    startTransition(callback);
  };

  return (
    <LoadingContext.Provider value={{ isPending, startLoading }}>
      {children}
      {isPending && <LoadingSpinner />}
    </LoadingContext.Provider>
  );
}

export function useLoading() {
  return useContext(LoadingContext);
}

