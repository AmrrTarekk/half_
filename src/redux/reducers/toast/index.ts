import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

interface ToastState {
  message: string;
  visible: boolean;
  duration?: number;
  type: "success" | "error";
  redirect?: string;
}

const initialState: ToastState = {
  message: "",
  visible: false,
  duration: 3000,
  type: "success",
};

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    showToast: (state, action: PayloadAction<Partial<ToastState>>) => {
      return { ...state, ...action.payload, visible: true };
    },
    hideToast: (state) => {
      state.visible = false;
    },
  },
});

export const { showToast, hideToast } = toastSlice.actions;
export default toastSlice.reducer;
