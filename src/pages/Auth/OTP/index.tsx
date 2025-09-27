import Button from "@components/UI/button";
import Spinner from "@components/UI/Spinner";
import { useToast } from "@hooks/useToast";
import { forgotPasswordCodeHandler } from "@redux/reducers/login";
import { useAppDispatch, useAppSelector } from "@redux/store";
import { AUTH_ROUTES } from "@routes/auth";
import { AUTH_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { catchAsync, type ErrorResponse } from "@utils/catchAsync";
import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";
import { Link } from "react-router-dom";

function OTP() {
  const dispatch = useAppDispatch();
  const [otp, setOtp] = useState("");
  const [timeLeft, setTimeLeft] = useState(60); // 60 seconds countdown
  const [canResend, setCanResend] = useState(false);
  const { forgotPasswordEmail } = useAppSelector((state) => state.Login);
  const { SuccessToast, ErrorToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    } else {
      setCanResend(true);
    }
  }, [timeLeft]);

  const handleResendOTP = catchAsync(
    async () => {
      const { data } = await axiosDefaultRow.post(AUTH_API.forgotPassword, {
        email: forgotPasswordEmail,
      });
      dispatch(forgotPasswordCodeHandler({ code: otp }));
      setTimeLeft(60);
      setCanResend(false);
      SuccessToast({
        message: data.message,
      });
    },
    (err: ErrorResponse) => {
      console.log(err);
      ErrorToast({
        error: {
          message: err.message,
          errors: err.errors,
        },
      });
    }
  );

  const formatTime = (seconds: number) => {
    const secs = seconds % 60;
    return `${secs.toString().padStart(2, "0")}`;
  };

  const handleSubmit = catchAsync(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      setIsLoading(true);
      const { data } = await axiosDefaultRow.post(AUTH_API.checkOtp, {
        email: forgotPasswordEmail,
        code: otp,
      });
      SuccessToast({
        message: data.message,
        redirect: AUTH_ROUTES.resetPassword,
      });
    },
    (err: ErrorResponse) => {
      console.log(err);
      ErrorToast({
        error: {
          message: err.message,
          errors: err.errors,
        },
      });
    },
    () => {
      setIsLoading(false);
    }
  );
  return (
    <div className="flex flex-col gap-4 mt-5">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <OtpInput
          value={otp}
          onChange={setOtp}
          numInputs={4}
          renderInput={(props) => <input {...props} />}
          containerStyle={
            "flex items-center flex-row-reverse justify-center gap-3 md:gap-5 "
          }
          inputStyle={
            " !w-[70px] !h-[70px] md:!w-[80px] md:!h-[80px] border border-[#386B62] rounded-[18px] font-medium text-[28px] text-[#386B62] select-none"
          }
        />
        <div className="flex flex-col gap-0">
          <div className="flex flex-col items-center gap-2">
            {!canResend ? (
              <p className="text-[#B4B4B4] font-medium text-[16px]">
                يرجى الإنتظار {formatTime(timeLeft)} ثانية لإعادة إرسال الرمز
              </p>
            ) : (
              <Button
                type="button"
                onClick={handleResendOTP}
                className="text-[#AF8C2E] font-medium text-[16px] hover:underline"
              >
                إعادة إرسال الرمز
              </Button>
            )}
          </div>
          <Button
            type="submit"
            className="bg-primaryGreen text-white w-full pb-5 pt-3 mt-5 rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%]"
          >
            {isLoading ? <Spinner color="white" /> : "إرسال"}
          </Button>
        </div>
      </form>
      <div className="flex items-center justify-center mt-3">
        <Link to={AUTH_ROUTES.login}>
          <span className="text-[#AF8C2E] font-medium   mr-2 text-[18px] leading-[100%]">
            العودة الى تسجيل الدخول
          </span>
        </Link>
      </div>
    </div>
  );
}

export default OTP;
