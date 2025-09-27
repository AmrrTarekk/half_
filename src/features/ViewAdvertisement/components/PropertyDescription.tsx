import { HiSparkles } from "react-icons/hi";

interface PropertyDescriptionProps {
  description?: string;
}

function PropertyDescription({ description }: PropertyDescriptionProps) {
  if (!description) return null;

  return (
    <div className="h-full  bg-gradient-to-r from-gray-50/80  to-gray-50/80 backdrop-blur-sm rounded-[25px] p-6 border border-gray-200/50 shadow-xl">
      <div className="flex items-baseline gap-3">
        <div className="w-8 h-8 bg-gradient-to-r from-primaryGreen to-green-600 rounded-lg flex items-center justify-center">
          <HiSparkles className="text-white w-5 h-5" />
        </div>
        <h3 className="text-3xl font-bold text-gray-800 pb-1.5 mb-3 flex items-center gap-3">
          وصف العقار
        </h3>
      </div>
      <div className="text-gray-700 leading-relaxed  text-lg">
        {description}
      </div>
    </div>
  );
}

export default PropertyDescription;
