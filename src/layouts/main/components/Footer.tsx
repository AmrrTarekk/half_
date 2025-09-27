import { memo } from "react";
import NesfSa3yLogo from "@assets/SVG/nesf_sa3y_logo_white.svg?react";
import { ACCOUNT_ROUTES, HOME_ROUTES } from "@routes/routes";
import { Link } from "react-router-dom";

const Footer: React.FC = memo(() => {
  return (
    <footer className="bg-primaryGreenDark  text-white mt-[10vh] px-[0vw] py-[10vh] relative">
      <div className="flex flex-row md:justify-around justify-center  flex-wrap gap-[8vh] md:gap-0">
        <div className="flex flex-col items-center justify-center md:items gap-10">

          <NesfSa3yLogo className="w-full h-[10rem]" />
        </div>

        {/* <div className="flex flex-col text-start gap-5">
          <h3 className="font-bold text-lg md:text-2xl">التواصل</h3>
          <div className="flex items-center gap-2">
            <FaEnvelope />
            <a
              href="mailto:Jalal-7777@hotmail.com"
              className="hover:underline text-lg md:text-xl"
              aria-label="Send email to Jalal-7777@hotmail.com"
            >
              Jalal-7777@hotmail.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <FaPhoneAlt />
            <span dir="ltr" className="text-lg md:text-xl">+966 59 502 2187</span>
          </div>
        </div> */}

        {/* Important Links */}
        <div className="flex flex-col text-start gap-5">
          <h3 className="font-bold text-lg md:text-3xl">روابط هامة</h3>
          <ul className="space-y-5">
            <li>
              <Link to={ACCOUNT_ROUTES.contactUs} className="hover:underline text-lg md:text-2xl">
                تواصل معنا
              </Link>
            </li>
            <li>
              <Link to={HOME_ROUTES.privacy_policy} className="hover:underline text-lg md:text-2xl">
                سياسة الخصوصية
              </Link>
            </li>
            <li>
              <Link to={ACCOUNT_ROUTES.support} className="hover:underline text-lg md:text-2xl">
                الشكاوي
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="absolute bottom-4 md:bottom-5 left-0 w-full text-center text-white text-sm md:text-lg">
        <p>كافة الحقوق محفوظة لدي منصة نصف السعي © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
