import { FiPhone, FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { MdBusinessCenter } from "react-icons/md";

interface ContactInformationProps {
  user?: {
    name: string;
    phone?: string;
    email?: string;
  };
}

function ContactInformation({ user }: ContactInformationProps) {
  if (!user) return null;

  return (
    <div className="mt-12 bg-gradient-to-br from-primaryGreen/10 via-white to-blue-50/30 backdrop-blur-sm rounded-[25px] p-8 border border-primaryGreen/20 shadow-2xl">
      <div className="flex items-baseline gap-3">
        <div className="w-10 h-10 bg-gradient-to-r from-primaryGreen to-green-600 rounded-[15px] flex items-center justify-center shadow-lg shadow-green-500/25">
          <FiPhone className="text-white w-5 h-5" />
        </div>
        <h3 className="text-3xl font-bold text-gray-800 mb-5 flex items-center gap-3">
          معلومات التواصل
        </h3>
      </div>

      <div className="space-y-6">
        <div className="bg-white/80 backdrop-blur-sm rounded-[20px] p-6 border border-gray-200/50 shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-600 flex items-center gap-2 text-xl">
              <MdBusinessCenter className="w-5 h-5" />
              المعلن
            </span>
            <span className="font-bold text-xl text-gray-800">
              {user.name || "غير محدد"}
            </span>
          </div>

          {user.phone && (
            <div className="flex items-center justify-between mb-4">
              <span className="text-gray-600 flex items-center gap-2 text-xl">
                <FiPhone className="w-4 h-4" />
                رقم الهاتف
              </span>
              <a
                href={`tel:${user.phone}`}
                className="text-primaryGreen font-bold text-lg hover:underline transition-all duration-300 hover:scale-105"
                dir="ltr"
              >
                {user.phone || "غير محدد"}
              </a>
            </div>
          )}

          {user.email && (
            <div className="flex items-center justify-between">
              <span className="text-gray-600 flex items-center gap-2 text-xl">
                <FiMail className="w-4 h-4" />
                البريد الإلكتروني
              </span>
              <a
                href={`mailto:${user.email}`}
                className="text-primaryGreen font-semibold hover:underline transition-all duration-300 hover:scale-105"
              >
                {user.email || "غير محدد"}
              </a>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {user.phone && (
            <a
              href={`tel:${user.phone}`}
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-primaryGreen to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-[20px] py-4 px-6 transition-all duration-300 hover:scale-105 shadow-xl shadow-green-500/25"
            >
              <FiPhone className="w-5 h-5" />
              اتصل الآن
            </a>
          )}

          <a
            href={`https://wa.me/${user.phone}`}
            className="flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-[20px] py-4 px-6 transition-all duration-300 hover:scale-105 shadow-xl shadow-green-500/25"
          >
            <FaWhatsapp className="w-5 h-5" />
            واتساب
          </a>

          {user.email && (
            <a
              href={`mailto:${user.email}`}
              className="flex items-center justify-center gap-3 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-[20px] py-4 px-6 transition-all duration-300 hover:scale-105 shadow-xl shadow-blue-500/25"
            >
              <FiMail className="w-5 h-5" />
              راسل الآن
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ContactInformation;
