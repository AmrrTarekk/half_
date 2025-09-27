import { useAppDispatch } from "@redux/store";
import { showToast } from "@redux/reducers/toast";
import { editDispalyedMessage } from "@helpers/toast";

interface ToastOptions {
  message?: string;
  type?: "success" | "error" | "warning" | "info";
  duration?: number;
  redirect?: string;
  error?: {
    message: string;
    errors: { [key: string]: string[] };
  };
}

export const useToast = () => {
  const dispatch = useAppDispatch();

  const SuccessToast = (options: ToastOptions) => {
    dispatch(
      showToast({
        visible: true,
        message: options.message,
        type: "success",
        duration: options.duration || 2500,
        redirect: options.redirect,
      })
    );
  };

  const ErrorToast = (options: ToastOptions) => {
    dispatch(
      showToast({
        visible: true,
        message:
          (options.error &&
            editDispalyedMessage(
              options.error.message || "",
              options.error.errors || {}
            )) ||
          options.message,
        type: "error",
        duration: options.duration || 2500,
        redirect: options.redirect,
      })
    );
  };

  return {
    SuccessToast,
    ErrorToast,
  };
};
