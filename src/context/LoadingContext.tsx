import { createContext, useContext, type ReactNode } from "react";

const LoadingContext = createContext(false);

export function LoadingProvider({
  isLoaded,
  children,
}: {
  isLoaded: boolean;
  children: ReactNode;
}) {
  return (
    <LoadingContext.Provider value={isLoaded}>{children}</LoadingContext.Provider>
  );
}

export function useIsLoaded() {
  return useContext(LoadingContext);
}
