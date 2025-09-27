import { BiCategory } from "react-icons/bi";

interface PropertyDetailsProps {
  type?: string;
  categoryName?: string;
  realEstateProperty?: string;
  streetWidth?: string;
  surroundingStreetsNumber?: number | string;
  realEstateFront?: string;
}

function PropertyDetails({
  type,
  categoryName,
  realEstateProperty,
  streetWidth,
  surroundingStreetsNumber,
  realEstateFront,
}: PropertyDetailsProps) {
  return (
    <div className="h-full  bg-gradient-to-br from-white via-red-50/50 to-white backdrop-blur-sm rounded-[25px] p-6 border border-gray-200/50 shadow-xl">
      <h3 className="text-3xl font-bold text-gray-800 mb-4 flex items-end gap-2">
        <BiCategory className="text-primaryGreen" />
        تفاصيل العقار
      </h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600 text-lg">نوع العقار</span>
          <span className="font-semibold text-gray-800 text-lg">
            {type || "غير محدد"}
          </span>
        </div>

        <div className="flex items-center justify-between py-2 border-b border-gray-100">
          <span className="text-gray-600 text-lg">التصنيف</span>
          <span className="font-semibold text-gray-800 text-lg">
            {categoryName || "غير محدد"}
          </span>
        </div>

        {realEstateProperty && (
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600 text-lg">نوع الملكية</span>
            <span className="font-semibold text-gray-800 text-lg">
              {realEstateProperty || "غير محدد"}
            </span>
          </div>
        )}

        {streetWidth && (
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600 text-lg">عرض الشارع</span>
            <span className="font-semibold text-gray-800 text-lg">
              {streetWidth || "غير محدد"}
            </span>
          </div>
        )}

        {surroundingStreetsNumber && +surroundingStreetsNumber > 0 && (
          <div className="flex items-center justify-between py-2 border-b border-gray-100">
            <span className="text-gray-600 text-lg">عدد الشوارع المحيطة</span>
            <span className="font-semibold text-gray-800 text-lg">
              {surroundingStreetsNumber || "غير محدد"}
            </span>
          </div>
        )}

        {realEstateFront && (
          <div className="flex items-center justify-between py-2">
            <span className="text-gray-600 text-lg">واجهة العقار</span>
            <span className="font-semibold text-gray-800 text-lg">
              {realEstateFront || "غير محدد"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export default PropertyDetails;
