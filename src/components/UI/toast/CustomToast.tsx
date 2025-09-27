import SuccessToastIcon from "@assets/SVG/success_toast_icon.svg?react";
import ErrorToastIcon from "@assets/SVG/error_toast_icon.svg?react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

type Props = {
  toast: {
    message: string;
    visible: boolean;
    duration?: number;
    type: string;
    redirect?: string;
  };
  onClose: () => void;
};

function CustomToast({ toast, onClose }: Props) {
  const navigate = useNavigate();
  const { message, visible, duration, type, redirect } = toast;
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (visible) {
      setIsAnimating(true);

      let closeTimer: NodeJS.Timeout;

      if (redirect && type === "success") {
        closeTimer = setTimeout(() => {
          setIsAnimating(false);
          setTimeout(() => {
            onClose();
            navigate(redirect);
          }, 300);
        }, duration);
      } else {
        closeTimer = setTimeout(() => {
          setIsAnimating(false);
          setTimeout(() => {
            onClose();
          }, 300);
        }, duration);
      }

      return () => {
        if (closeTimer) clearTimeout(closeTimer);
      };
    }
  }, [visible, onClose, duration, redirect, navigate, type]);

  if (!visible && !isAnimating) return null;

  return (
    <div
      // onClick={handleOverlayClick}
      className={`fixed top-0 right-0 w-full h-full bg-black/50 flex items-start justify-center z-[10000] transition-opacity duration-300 ${
        isAnimating ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`bg-white rounded-[112px] rounded-t-none min-w-[40vw] min-h-[30vh] pb-5 flex items-center justify-center flex-col shadow-lg transition-all duration-300 transform ${
          isAnimating
            ? "translate-y-0 opacity-100"
            : "translate-y-[-20px] opacity-0"
        }`}
      >
        {type === "success" ? (
          <SuccessToastIcon className="w-[25vw] h-[25vh]" />
        ) : (
          <ErrorToastIcon className="w-[25vw] h-[25vh]" />
        )}
        <h3 className="text-[24px] font-medium text-[#3F3F3F] text-center max-w-[80%]">
          {message.split("\n").map((line, index) => (
            <span key={index}>
              {line}
              <br />
            </span>
          ))}
        </h3>
      </div>
    </div>
  );
}

export default CustomToast;
