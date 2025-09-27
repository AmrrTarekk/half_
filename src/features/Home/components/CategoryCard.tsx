import type { ReactNode } from "react";

type props = {
  title: string;
  icon: ReactNode;
};

function CategoryCard({ title, icon }: props) {
  return (
    <div className="flex justify-center items-center flex-col gap-4">
      <div className="border border-[#ECBE40] rounded-[20px]  px-7 pb-8 pt-6 bg-[#F8F8F8]  flex justify-center items-center flex-col gap-4">
        {icon}
      </div>
      <span className="text-[#4A4A4A] text-[25px] font-medium">{title}</span>
    </div>
  );
}

export default CategoryCard;
