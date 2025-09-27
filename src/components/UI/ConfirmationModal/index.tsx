import Button from "@components/UI/button";
import Spinner from "@components/UI/Spinner";
import { useRef, useEffect } from "react";

type Props = {
  isOpen: boolean;
  onClose: (e?: any) => void;
  onConfirm: (req: any) => void;
  title: string;
  message: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  isLoading?: boolean;
};

function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "نعم",
  cancelText = "إلغاء",
  isLoading = false,
}: Props) {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLoading) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, isLoading]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === modalRef.current && !isLoading) {
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-[22px] p-6 w-full max-w-md mx-auto">
        <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 text-center">
          {title}
        </h3>
        <p className="text-[#767676] text-center mb-6 leading-relaxed">
          {message}
        </p>
        <div className="flex gap-3 justify-center">
          <Button
            onClick={onClose}
            className="bg-gray-200 text-[#1B1B1B] px-6 py-2 rounded-[22px] font-medium"
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          <Button
            onClick={onConfirm}
            className="bg-red-500 text-white px-6 py-2 rounded-[22px] font-medium"
            disabled={isLoading}
          >
            {isLoading ? <Spinner color="white" /> : confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;
