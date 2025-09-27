import { useNavigate } from "react-router-dom";
import OverlayLoader from "@components/OverLayLoading";
import Button from "@components/UI/button";
import CustomDisplayBox from "@components/CustomDisplayBox";
type Props = {
  loading: boolean;
  error: {
    code: number;
    message: string;
  } | null;
  children: any;
};

function PlaceholderPages({ loading, error, children }: Props) {
  const navigate = useNavigate();
  return (
    <>
      {loading && <OverlayLoader />}

      {!loading && error?.code === 404 && (
        <CustomDisplayBox className="mt-[20vh]">
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              justifyContent: "center",
              alignItems: "center",
              height: "100%",
              marginInline: "auto",
            }}
          >
            {error?.message}
            <Button
              type="button"
              className="bg-primaryGreen text-white px-[10vw] pb-5 pt-3 rounded-[22px] font-medium text-[18px] md:text-[20px] leading-[100%]"
              disabled={loading}
              onClick={() => navigate("/")}
            >
              الذاهب للصفحة الرئيسية
            </Button>
          </div>
        </CustomDisplayBox>
      )}

      {!loading && error?.code === 500 && (
        <div
          style={{
            marginTop: "20vh",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          {error?.message}
          <Button
            type="submit"
            className="bg-primaryGreen text-white w-full pb-5 pt-3 rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%]"
            disabled={loading}
            onClick={() => navigate("/")}
          >
            الذاهب للصفحة الرئيسية
          </Button>
        </div>
      )}

      {!loading && error?.code && error?.code !== 404 && error?.code !== 500 ? (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            gap: "20px",
          }}
        >
          <span className="text-2xl font-medium">{error?.message}</span>
          <Button
            type="submit"
            className="w-fit bg-primaryGreen text-white p-8 pb-5 pt-3 rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%]"
            disabled={loading}
            onClick={() => navigate("/")}
          >
            الذاهب للصفحة الرئيسية
          </Button>
        </div>
      ) : null}

      {!loading && !error?.code && <> {children}</>}
    </>
  );
}

export default PlaceholderPages;
