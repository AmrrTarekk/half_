import { createContext, useContext } from "react";
import type { HomeResponse } from "../types";

type THomeContext = {
  home: HomeResponse | undefined;
};

export const HomeContext = createContext<THomeContext>({} as THomeContext);

function useHomeContext() {
  const context = useContext(HomeContext);

  if (context === undefined) {
    throw new Error(
      "useHomeContext must be used within a HomeContext.Provider"
    );
  }

  return context;
}

export default useHomeContext;
