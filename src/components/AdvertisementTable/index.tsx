import { Link } from "react-router-dom";
import { HOME_ROUTES } from "@routes/routes";
import { FaEye } from "react-icons/fa";

type Props = {
    advertisements: TAdvertisement[];
};

function AdvertisementTable({ advertisements }: Props) {
    const numberFormatter = new Intl.NumberFormat("en-US");

    const formatDate = (dateString: string) => {
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('ar-SA', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            });
        } catch {
            return "غير محدد";
        }
    };

    return (
        <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-lg shadow-lg overflow-hidden">
                <thead className="bg-primaryGreen text-white">
                    <tr>
                        <th className="px-4 py-3 text-right font-semibold">رقم الإعلان</th>
                        <th className="px-4 py-3 text-right font-semibold">الوصف</th>
                        <th className="px-4 py-3 text-right font-semibold">السعر</th>
                        <th className="px-4 py-3 text-right font-semibold">المدينة</th>
                        <th className="px-4 py-3 text-right font-semibold">الحي</th>
                        <th className="px-4 py-3 text-right font-semibold">التصنيف</th>
                        <th className="px-4 py-3 text-right font-semibold">الحالة</th>
                        <th className="px-4 py-3 text-right font-semibold">تاريخ الإنشاء</th>
                        <th className="px-4 py-3 text-center font-semibold">الإجراءات</th>
                    </tr>
                </thead>
                <tbody>
                    {advertisements.map((advertisement) => (
                        <tr
                            key={advertisement.id}
                            className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                        >
                            <td className="px-4 py-3 text-sm font-medium text-gray-900">
                                {advertisement.advertisement_number}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-700 max-w-xs truncate">
                                {advertisement.description}
                            </td>
                            <td className="px-4 py-3 text-sm font-semibold text-primaryGreen">
                                {numberFormatter.format(advertisement.price)} ريال
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-700">
                                {advertisement.city?.name}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-700">
                                {advertisement.neighbourhood?.name}
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-700">
                                {advertisement.category?.name}
                            </td>
                            <td className="px-4 py-3">
                                <span
                                    className={`px-2 py-1 text-xs font-medium rounded-full ${advertisement.status === "متاح"
                                        ? "bg-green-100 text-green-800"
                                        : advertisement.status === "محجوز"
                                            ? "bg-yellow-100 text-yellow-800"
                                            : "bg-red-100 text-red-800"
                                        }`}
                                >
                                    {advertisement.status}
                                </span>
                            </td>
                            <td className="px-4 py-3 text-sm text-gray-700">
                                {formatDate(advertisement.created_at)}
                            </td>
                            <td className="px-4 py-3 text-center">
                                <Link
                                    to={`${HOME_ROUTES.view_advertisement}/${advertisement.id}`}
                                    className="inline-flex items-center justify-center w-8 h-8 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
                                    title="عرض التفاصيل"
                                >
                                    <FaEye className="w-4 h-4" />
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default AdvertisementTable;