import { Link } from "react-router-dom";
import CategoryCard from "./components/CategoryCard";
import { TbBuildings } from "react-icons/tb";
import { HOME_ROUTES } from "@routes/routes";

function Categories() {
  return (
    <div className="flex flex-col justify-center items-center w-full h-full gap-8">
      <h3 className="text-3xl md:text-4xl font-bold text-center bg-gradient-to-r from-primaryGreen via-emerald-600 to-teal-500 bg-clip-text text-transparent drop-shadow-sm">
        عما تبحث ؟
      </h3>

      <Link to={HOME_ROUTES.companies_offices}>
        <CategoryCard
          title="المكاتب العقارية"
          icon={<TbBuildings className="text-primaryGreen text-[100px]" />}
        />
      </Link>
    </div>
  );
}

export default Categories;
