import { ACCOUNT_ROUTES, HOME_ROUTES } from "@routes/routes";
import { MegaMenuDropdown } from "flowbite-react";
import { MegaMenu } from "flowbite-react";
import { Link } from "react-router-dom";
import { logout } from "@redux/actions/logout";

function AccountMenu() {
  const handleMenuItemClick = () => {
    setTimeout(() => {
      const escapeEvent = new KeyboardEvent("keydown", {
        key: "Escape",
        code: "Escape",
        keyCode: 27,
        bubbles: true,
        cancelable: true,
      });
      document.dispatchEvent(escapeEvent);
    }, 50);
  };

  return (
    <>
      <MegaMenu className="!bg-transparent text-white font-medium [&_.ml-2.h-4.w-4]:hidden !px-0">
        <MegaMenuDropdown
          toggle={
            <div className="flex items-center gap-2 text-primaryGreenDark text-[20px] font-medium">
              حسابي
            </div>
          }
          className="!bg-white [&_ul]:!py-0 rounded-[16px] "
        >
          <div className="flex flex-col gap-0 bg-white !rounded-[16px] ">
            <div className="py-3 border-b px-2">
              <span className="text-primaryGreenDark font-medium text-[20px]">
                حسابي
              </span>
            </div>
            <ul
              className="grid grid-cols-3 mx-auto max-w-screen-xl w-full px-2 gap-4 sm:grid-cols-2 md:grid-cols-3"
              onClick={handleMenuItemClick}
            >
              <div className="space-y-4 p-4">
                <li>
                  <Link
                    to={ACCOUNT_ROUTES.account}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <span className="text-lg">👤</span>
                    عرض حسابي
                  </Link>
                </li>

                <li>
                  <Link
                    to={ACCOUNT_ROUTES.changePassword}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <span className="text-lg">🔑</span>
                    تغيير كلمة المرور
                  </Link>
                </li>

                <li>
                  <a
                    href="#"
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <span className="text-lg">🏆</span>
                    شهادات الجودة
                  </a>
                </li>
              </div>

              <div className="space-y-4 p-4">
                <li>
                  <Link
                    to={ACCOUNT_ROUTES.chat}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <span className="text-lg">💬</span>
                    الدردشة
                  </Link>
                </li>

                <li>
                  <a
                    href={ACCOUNT_ROUTES.support}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <span className="text-lg">❓</span>
                    الشكاوي
                  </a>
                </li>

                <li>
                  <Link
                    to={ACCOUNT_ROUTES.contactUs}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <span className="text-lg">📧</span>
                    تواصل معنا
                  </Link>
                </li>
              </div>

              <div className="space-y-4 p-4">
                <li>
                  <Link
                    to={HOME_ROUTES.privacy_policy}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <span className="text-lg">🔐</span>
                    سياسة الخصوصية
                  </Link>
                </li>

                <li>
                  <Link
                    to={ACCOUNT_ROUTES.deleteAccount}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <span className="text-lg">🗑️</span>
                    حذف الحساب
                  </Link>
                </li>

                <li>
                  <div
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight cursor-pointer"
                    onClick={logout}
                  >
                    <span className="text-lg">🚪</span>
                    تسجيل الخروج
                  </div>
                </li>
              </div>
            </ul>
          </div>
        </MegaMenuDropdown>
      </MegaMenu>
    </>
  );
}

export default AccountMenu;
