import { HOME_ROUTES } from "@routes/routes";
import { memo } from "react";
import { Link } from "react-router-dom";

const NotFound: React.FC = memo(() => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-6xl font-bold text-gray-800 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-600 mb-6">
        لم يتم العثور على الصفحة التي تبحث عنها
      </h2>

      <Link
        to={HOME_ROUTES.home}
        className="px-6 py-3 bg-primaryGreen text-white rounded-lg hover:bg-primaryGreen/80 transition-colors"
      >
        العودة للصفحة الرئيسية
      </Link>
    </div>
  );
});

NotFound.displayName = "NotFound";

export default NotFound;
