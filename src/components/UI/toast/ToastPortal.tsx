import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useAppDispatch, useAppSelector } from "@redux/store";
import CustomToast from "./CustomToast";
import { hideToast } from "@redux/reducers/toast";

const ToastPortal = () => {
  const dispatch = useAppDispatch();
  const toast = useAppSelector((state) => state.Toast);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  const handleClose = () => {
    dispatch(hideToast());
  };

  if (!mounted) return null;

  return createPortal(
    <CustomToast toast={toast} onClose={handleClose} />,
    document.body
  );
};

export default ToastPortal;
