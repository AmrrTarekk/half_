import { TiChartAreaOutline } from "react-icons/ti";
import { LuBed } from "react-icons/lu";
import { FaBath } from "react-icons/fa";
import { MdHomeWork } from "react-icons/md";

interface PropertyFeaturesProps {
  totalArea?: number | string;
  bedroomsNumber?: number | string;
  bathroomsNumber?: number | string;
  receptionAndSittingRoomsNumber?: number | string;
}

function PropertyFeatures({
  totalArea,
  bedroomsNumber,
  bathroomsNumber,
  receptionAndSittingRoomsNumber,
}: PropertyFeaturesProps) {
  return (
    <div className="grid grid-cols-1 gap-4">
      {totalArea && +totalArea > 0 && (
        <div className=" bg-gradient-to-br from-[#4A8E82]/5 to-[#4A8E82]/10  backdrop-blur-sm p-4 rounded-[20px] border border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
          <div className="flex sm:items-center sm:flex-row flex-col gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-[15px] flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-transform duration-300">
              <TiChartAreaOutline className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-gray-600">المساحة</div>
              <div className="font-bold text-lg whitespace-nowrap">
                {totalArea} م²
              </div>
            </div>
          </div>
        </div>
      )}

      {bedroomsNumber && +bedroomsNumber > 0 && (
        <div className="bg-gradient-to-br from-[#BD9833]/5 to-[#BD9833]/10 backdrop-blur-sm p-4 rounded-[20px] border border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
          <div className="flex sm:items-center sm:flex-row flex-col gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-purple-600 rounded-[15px] flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform duration-300">
              <LuBed className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="text-sm text-gray-600">غرف النوم</div>
              <div className="font-bold text-lg">{bedroomsNumber}</div>
            </div>
          </div>
        </div>
      )}

      {receptionAndSittingRoomsNumber &&
        +receptionAndSittingRoomsNumber > 0 && (
          <div className="bg-gradient-to-br from-[#BD9833]/5 to-[#BD9833]/10 backdrop-blur-sm p-4 rounded-[20px] border border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
            <div className="flex sm:items-center sm:flex-row flex-col gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-indigo-600 rounded-[15px] flex items-center justify-center shadow-lg shadow-indigo-500/25 group-hover:scale-110 transition-transform duration-300">
                <MdHomeWork className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-sm text-gray-600">غرف الاستقبال</div>
                <div className="font-bold text-lg">
                  {receptionAndSittingRoomsNumber}
                </div>
              </div>
            </div>
          </div>
        )}

      {bathroomsNumber && +bathroomsNumber > 0 && (
        <div className="bg-gradient-to-br from-[#4A8E82]/5 to-[#4A8E82]/10 backdrop-blur-sm p-4 rounded-[20px] border border-gray-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 group">
          <div className="flex sm:items-center sm:flex-row flex-col gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-[15px] flex items-center justify-center shadow-lg shadow-cyan-500/25 group-hover:scale-110 transition-transform duration-300">
              <FaBath className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-sm text-gray-600">دورات المياه</div>
              <div className="font-bold text-lg">{bathroomsNumber}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PropertyFeatures;
