import { FiEye, FiCalendar } from "react-icons/fi";
import { BiCategory } from "react-icons/bi";

interface PropertyStatsProps {
  createdAt: string;
  advertisementNumber: string;
  viewsCount?: number;
}

function PropertyStats({
  createdAt,
  advertisementNumber,
  viewsCount = Math.floor(Math.random() * 1000),
}: PropertyStatsProps) {
  return (
    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-gradient-to-br from-blue-50 to-blue-100/50 backdrop-blur-sm rounded-[20px] p-6 border border-blue-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-[20px] flex items-center justify-center shadow-lg shadow-blue-500/25 mb-4 group-hover:scale-110 transition-transform duration-300">
            <FiEye className="w-8 h-8 text-white" />
          </div>
          <div className="text-sm text-gray-600 mb-1">مشاهدات</div>
          <div className="font-bold text-2xl text-gray-800">{viewsCount}</div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-purple-50 to-purple-100/50 backdrop-blur-sm rounded-[20px] p-6 border border-purple-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-[20px] flex items-center justify-center shadow-lg shadow-purple-500/25 mb-4 group-hover:scale-110 transition-transform duration-300">
            <FiCalendar className="w-8 h-8 text-white" />
          </div>
          <div className="text-sm text-gray-600 mb-1">تاريخ النشر</div>
          <div className="font-bold text-lg text-gray-800">
            {new Date(createdAt).toLocaleDateString("ar-EG")}
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-green-50 to-green-100/50 backdrop-blur-sm rounded-[20px] p-6 border border-green-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
        <div className="flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-[20px] flex items-center justify-center shadow-lg shadow-green-500/25 mb-4 group-hover:scale-110 transition-transform duration-300">
            <BiCategory className="w-8 h-8 text-white" />
          </div>
          <div className="text-sm text-gray-600 mb-1">رقم الإعلان</div>
          <div className="font-bold text-lg text-gray-800">
            {advertisementNumber}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyStats;
