import { Link } from "react-router-dom";
import { HOME_ROUTES } from "@routes/routes";

interface Props {
    advertisements: TAdvertisement[];
}

const numberFormatter = new Intl.NumberFormat("en-US");

const getValue = (value: any, fallback = "-") => (value !== undefined && value !== null && value !== "") ? value : fallback;


function AdvertisementBoxTable({ advertisements }: Props) {
    return (
        <div className="flex flex-col gap-6">
            {advertisements.map((ad) => (
                <div
                    key={ad.id}
                    className="grid grid-cols-[1fr_160px] bg-white rounded-2xl border border-gray-200 shadow-sm p-6 gap-6 relative hover:shadow-lg"
                >
                    {/* Details */}
                    <div className="flex-1 flex flex-col gap-2">
                        {/* First Row */}
                        <div className="grid grid-cols-4 gap-2 border-b border-dashed border-yellow-400 pb-5 mb-2">
                            <div className="flex flex-col text-right">
                                <span className="font-semibold text-gray-800">المدينة</span>
                                <span className=" text-md text-gray-500">{getValue(ad.city?.name)}</span>
                            </div>
                            <div className="flex flex-col text-right">
                                <span className="font-semibold text-gray-800">الحي</span>
                                <span className=" text-md text-gray-500">{getValue(ad.neighbourhood?.name)}</span>
                            </div>
                            <div className="flex flex-col text-right">
                                <span className="font-semibold text-gray-800">نوع العقار</span>
                                <span className=" text-md text-gray-500">{getValue(ad.type)}</span>
                            </div>
                            <div className="flex flex-col text-right">
                                <span className="font-semibold text-gray-800">التصنيف</span>
                                <span className=" text-md text-gray-500">{getValue(ad.category?.name)}</span>
                            </div>
                        </div>
                        {/* Second Row */}
                        <div className="grid grid-cols-4 gap-2">
                            <div className="flex flex-col text-right">
                                <span className="font-semibold text-gray-800">نوع الملكية</span>
                                <span className=" text-md text-gray-500">{getValue(ad.real_estate_property)}</span>
                            </div>
                            <div className="flex flex-col text-right">
                                <span className="font-semibold text-gray-800">المساحة</span>
                                <span className=" text-md text-gray-500">{getValue(ad.total_area)} م²</span>
                            </div>
                            <div className="flex flex-col text-right">
                                <span className="font-semibold text-gray-800">عرض الشارع</span>
                                <span className=" text-md text-gray-500">{getValue(ad.street_width)}</span>
                            </div>
                            <div className="flex flex-col text-right">
                                <span className="font-semibold text-gray-800">عدد الشوارع المحيطة</span>
                                <span className=" text-md text-gray-500">{getValue(ad.surrounding_streets_number)}</span>
                            </div>
                        </div>
                    </div>
                    {/* Price */}
                    <div className="flex flex-col justify-center items-end min-w-[160px] pr-4 border-r border-dashed border-yellow-400">
                        <span className="text-lg font-bold text-yellow-600 mb-2">
                            {numberFormatter.format(ad.price)} ريال سعودي
                        </span>
                        <Link
                            to={`${HOME_ROUTES.view_advertisement}/${ad.id}`}
                            className="text-primaryGreenLight hover:underline text-sm"
                        >
                            عرض التفاصيل
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default AdvertisementBoxTable;
