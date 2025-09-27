import Button from "@components/UI/button";
import { registerInfoHandler } from "@redux/reducers/login";
import { useAppDispatch } from "@redux/store";
import { AUTH_ROUTES } from "@routes/auth";
import { Link } from "react-router-dom";

function Register() {
  const dispatch = useAppDispatch();

  const handleSelectType = (type: string) => {
    dispatch(registerInfoHandler(type));
  };

  return (
    <div className="flex flex-col items-center justify-center gap-5 mt-[5vh]">
      <div className="flex items-center justify-center flex-wrap md:flex-nowrap gap-[10vw]">
        <Button
          variant="outline"
          className="px-10 pt-4 pb-6  rounded-[22px] border border-primaryGreen text-[#1B1B1B] font-medium text-[20px] hover:bg-primaryGreen hover:text-white whitespace-nowrap"
          onClick={() => handleSelectType("client")}
        >
          صاحب عقار / مشتري
        </Button>
        <Button
          variant="outline"
          className="px-10 pt-4 pb-6 rounded-[22px] border border-primaryGreen text-[#1B1B1B] font-medium text-[20px] hover:bg-primaryGreen hover:text-white whitespace-nowrap"
          onClick={() => handleSelectType("company")}
        >
          شركة عقارية / عقّاري
        </Button>
      </div>
      <div className="flex items-center justify-center  mt-3">
        <span className="text-[#767676] font-medium  mr-2 text-[18px] leading-[100%]">
          أملك بالفعل حساب ؟
        </span>
        <Link to={AUTH_ROUTES.login}>
          <span className="text-[#AF8C2E] font-medium   mr-2 text-[18px] leading-[100%]">
            تسجيل الدخول
          </span>
        </Link>
      </div>
    </div>
  );
}

export default Register;
