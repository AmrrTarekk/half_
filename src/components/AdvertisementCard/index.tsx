import { Link, useLocation } from "react-router-dom";
import AdInfo from "./AdInfo";
import Images from "./Images";
import { COMPANY_ROUTES, HOME_ROUTES } from "@routes/routes";
import { useAppSelector } from "@redux/store";
import { useState } from "react";
import ConfirmationModal from "../UI/ConfirmationModal";
import { catchAsync } from "@utils/catchAsync";
import { myAdvApi } from "@features/Company/MyAdvertisements/api/myAdvApi";
import { useToast } from "@hooks/useToast";
import { useQueryClient } from "@tanstack/react-query";
import { MY_ADV_QUERY_KEY } from "@features/Company/MyAdvertisements/hooks/useMyAdv";

type Props = {
  advertisement: TAdvertisement;
};

function AdvertisementCard({ advertisement }: Props) {
  const { user_info } = useAppSelector((state) => state.Login);
  const [isReserveModalOpen, setReserveModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const { pathname } = useLocation();
  const { ErrorToast, SuccessToast } = useToast();
  const queryClient = useQueryClient();

  const handleReserveActivate = catchAsync(
    async (e: any) => {
      e?.preventDefault();
      e?.stopPropagation();
      await myAdvApi[advertisement.status === "معلق" ? "activateAdv" : "reserveAdv"](
        advertisement.id.toString()
      );
      queryClient.invalidateQueries({ queryKey: [MY_ADV_QUERY_KEY] });
      SuccessToast({
        message: "تم حجز الإعلان بنجاح",
        duration: 1000,
      });
    },
    (err) => {
      ErrorToast({
        message: err.message || "حدث خطأ أثناء حجز الإعلان",
      });
    },
    () => {
      setReserveModalOpen(false);
    }
  );
  const handleDelete = catchAsync(
    async (e: any) => {
      e?.preventDefault();
      e?.stopPropagation();
      await myAdvApi.deleteAdv(advertisement.id.toString());
      queryClient.invalidateQueries({ queryKey: [MY_ADV_QUERY_KEY] });
      SuccessToast({
        message: "تم حذف الإعلان بنجاح",
        duration: 1000,
      });
    },
    (err) => {
      ErrorToast({
        message: err.message || "حدث خطأ أثناء حذف الإعلان",
      });
    },
    () => {
      setDeleteModalOpen(false);
    }
  );

  const cardContent = (
    <>
      <Images advertisement={advertisement} />

      <AdInfo advertisement={advertisement} />

      {user_info.id === advertisement.user_id &&
        pathname === COMPANY_ROUTES.myAdvertisements && (
          <div className="flex gap-8 justify-center my-4">
            {advertisement.status !== "قيد المراجعة" && <button
              type="button"
              className={`${advertisement.status === "معلق"
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-primaryGreenLight hover:bg-primaryGreen"
                } text-white rounded-xl px-5 py-2 pb-3  text-lg font-medium focus:outline-none transition-colors duration-200`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setReserveModalOpen(true);
              }}
            >
              {advertisement.status === "معلق"
                ? "تنشيط الإعلان"
                : "حجز الإعلان"}
            </button>}
            <button
              type="button"
              className="bg-[#A30707] hover:bg-[#A30707]/80 text-white rounded-xl px-5 py-2 pb-3 text-lg font-medium focus:outline-none transition-colors duration-200"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setDeleteModalOpen(true);
              }}
            >
              حذف الإعلان
            </button>
          </div>
        )}
      <ConfirmationModal
        isOpen={isReserveModalOpen}
        onClose={(e) => {
          e?.preventDefault();
          e?.stopPropagation();
          setReserveModalOpen(false);
        }}
        onConfirm={handleReserveActivate}
        title={
          advertisement.status === "معلق"
            ? "تأكيد التنشيط"
            : "تأكيد الحجز"
        }
        message={
          advertisement.status === "معلق"
            ? "هل أنت متأكد أنك تريد تنشيط هذا الإعلان؟"
            : "هل أنت متأكد أنك تريد حجز هذا الإعلان؟"
        }
        confirmText="تأكيد"
        cancelText="إلغاء"
      />
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={(e) => {
          e?.preventDefault();
          e?.stopPropagation();
          setDeleteModalOpen(false);
        }}
        onConfirm={handleDelete}
        title="تأكيد الحذف"
        message="هل أنت متأكد أنك تريد حذف هذا الإعلان؟"
        confirmText="حذف"
        cancelText="إلغاء"
      />
    </>
  );

  const sharedClassName = `bg-white rounded-[40px] shadow-[0px_8px_30px_0px_#02352C30] overflow-hidden flex flex-col relative border hover:shadow-[0px_8px_30px_0px_#4A8E8280] transition-all duration-200 cursor-pointer`;

  if (advertisement.status === "قيد المراجعة") {
    return (
      <div key={advertisement.id} className={sharedClassName}>
        {cardContent}
      </div>
    );
  }

  return (
    <Link
      to={`${HOME_ROUTES.view_advertisement}/${advertisement.id}`}
      key={advertisement.id}
      className={sharedClassName}
    >
      {cardContent}
    </Link>
  );
}

export default AdvertisementCard;
