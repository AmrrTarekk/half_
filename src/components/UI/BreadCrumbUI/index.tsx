import { ChevronRight } from "lucide-react";
import styles from "./styles.module.scss";
import { Link, useNavigate } from "react-router-dom";
type Props = {
  path: {
    label: string;
    href: string;
  }[];
};

function BreadCrumbUI({ path }: Props) {
  const navigate = useNavigate();

  return (
    <div
      className={`${styles.bg}  py-3 dark:bg-gray-800 w-full h-full flex justify-start items-center shadow-xl px-5 lg:px-[12vw]`}
    >
      {path.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          {index === 0 && (
            <>
              <ChevronRight
                className="text-[#ffffff] w-[30px] h-[30px] cursor-pointer"
                onClick={() => navigate("/")}
              />

              <Link to={item.href}>
                <p className="text-[#ffffff] text-[26px] pb-2 font-medium hover:text-primaryGreenLight cursor-pointer">
                  {item.label}
                </p>
              </Link>
            </>
          )}

          {index !== 0 && (
            <>
              <span className="text-[#ffffff] text-[26px] ps-3 pe-1">/</span>
              <Link to={item.href}>
                <p className="text-[#ffffff] text-[26px] pb-2 font-medium hover:text-primaryGreenLight cursor-pointer">
                  {item.label}
                </p>
              </Link>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default BreadCrumbUI;
