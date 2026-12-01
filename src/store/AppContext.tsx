import React, { createContext, useContext, useMemo, useReducer } from "react";
import type { AppAction } from "@/store/reducer";
import { appReducer } from "@/store/reducer";
import { selectCurrentUser } from "@/store/selectors";
import { verifyStockConsistency } from "@/store/stockConsistency";
import type { AppState, User } from "@/types/domain";
import { DEFAULT_SEED } from "@/utils/constants";
import { createSeedState } from "@/utils/seedData";

export interface AppContextValue {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  currentUser: User | null;
  resetDemoData: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, undefined, () =>
    createSeedState(new Date(), DEFAULT_SEED),
  );

  const currentUser = useMemo(() => selectCurrentUser(state), [state]);

  const resetDemoData = () => {
    const nextState = createSeedState(new Date(), DEFAULT_SEED);
    const mismatches = verifyStockConsistency(nextState.items, nextState.movements);
    if (mismatches.length > 0) {
      throw new Error("Stock consistency check failed on RESET_DEMO_DATA");
    }
    dispatch({
      type: "RESET_DEMO_DATA",
      payload: {
        nextState,
        preserveUserId: state.currentUserId,
      },
    });
  };

  const value = useMemo(
    () => ({
      state,
      dispatch,
      currentUser,
      resetDemoData,
    }),
    [state, currentUser],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppStore(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useAppStore must be used within AppProvider");
  }
  return ctx;
}
