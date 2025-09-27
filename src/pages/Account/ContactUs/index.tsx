import CustomDisplayBox from "@components/CustomDisplayBox";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import { useContactUs } from "@features/Account/hooks/useContactUs";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import { ACCOUNT_ROUTES } from "@routes/routes";
import { FiPhone, FiMail, FiClock, FiMapPin } from "react-icons/fi";
import { BiSupport } from "react-icons/bi";

function ContactUs() {
  const { data, isLoading, error } = useContactUs();

  return (
    <HelmetContainer title={"تواصل معنا"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col w-full h-full min-h-screen gap-[3dvh]">
          <BreadCrumbUI
            path={[
              { label: "حسابي", href: ACCOUNT_ROUTES.account },
              { label: "تواصل معنا", href: ACCOUNT_ROUTES.contactUs },
            ]}
          />
          <CustomDisplayBox>
            <div className="p-6">
              <h2 className="text-2xl font-bold text-[#1B1B1B] mb-6 text-center">
                تواصل معنا
              </h2>

              {data?.data && data.data.length > 0 ? (
                <div className="space-y-6">
                  {/* Header section */}
                  <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primaryGreen/10 rounded-full mb-4">
                      <BiSupport className="w-8 h-8 text-primaryGreen" />
                    </div>
                    <p className="text-gray-600 text-lg">
                      نحن هنا لمساعدتك. تواصل معنا من خلال القنوات التالية
                    </p>
                  </div>

                  {/* Contact Cards */}
                  <div className="flex flex-col gap-4">
                    {data.data.map((contact, index) => (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div
                          key={index}
                          className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                        >
                          <div className="flex items-start space-x-4 space-x-reverse">
                            <div className="flex-shrink-0">
                              <div className="w-12 h-12 bg-primaryGreen/10 rounded-full flex items-center justify-center">
                                <FiPhone className="w-6 h-6 text-primaryGreen" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                  رقم الهاتف
                                </h3>
                                <div className="flex items-center">
                                  <a
                                    href={`tel:${contact.phone}`}
                                    className="text-primaryGreen font-medium hover:text-primaryGreenLight transition-colors duration-200 text-lg"
                                    dir="ltr"
                                  >
                                    {contact.phone}
                                  </a>
                                </div>
                              </div>

                              {contact.notes && (
                                <div>
                                  <p className="text-gray-600 text-sm leading-relaxed">
                                    {contact.notes}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                        <div
                          key={index}
                          className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                        >
                          <div className="flex items-start space-x-4 space-x-reverse">
                            <div className="flex-shrink-0">
                              <div className="w-12 h-12 bg-primaryGreen/10 rounded-full flex items-center justify-center">
                                <FiMail className="w-6 h-6 text-primaryGreen" />
                              </div>
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="mb-4">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                  البريد الإلكتروني
                                </h3>
                                <div className="flex items-center">
                                  <a
                                    href={`mailto:${contact.email}`}
                                    className="text-primaryGreen font-medium hover:text-primaryGreenLight transition-colors duration-200 text-lg"
                                    dir="ltr"
                                  >
                                    {contact.email}
                                  </a>
                                </div>
                              </div>

                              {contact.notes && (
                                <div>
                                  <p className="text-gray-600 text-sm leading-relaxed">
                                    {contact.notes}
                                  </p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-gray-50 rounded-lg">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                      طرق التواصل الأخرى
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="flex flex-col items-center p-4 bg-white rounded-lg">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                          <FiMail className="w-5 h-5 text-blue-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          البريد الإلكتروني
                        </span>
                        <span className="text-xs text-gray-500 mt-1">
                          للاستفسارات المكتوبة
                        </span>
                      </div>

                      <div className="flex flex-col items-center p-4 bg-white rounded-lg">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mb-3">
                          <FiClock className="w-5 h-5 text-green-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          أوقات العمل
                        </span>
                        <span className="text-xs text-gray-500 mt-1">
                          24/7 متاح
                        </span>
                      </div>

                      <div className="flex flex-col items-center p-4 bg-white rounded-lg">
                        <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                          <FiMapPin className="w-5 h-5 text-purple-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">
                          الموقع
                        </span>
                        <span className="text-xs text-gray-500 mt-1">
                          جميع أنحاء المملكة
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Call to Action */}
                  <div className="text-center mt-8 p-6 bg-primaryGreen/5 rounded-lg border border-primaryGreen/20">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      نقدر تواصلك معنا
                    </h3>
                    <p className="text-gray-600 text-sm">
                      فريق الدعم الفني متاح لمساعدتك في أي وقت. لا تتردد في
                      التواصل معنا
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                    <FiPhone className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    لا توجد معلومات اتصال متاحة
                  </h3>
                  <p className="text-gray-500">
                    نعتذر، لا توجد معلومات اتصال متاحة في الوقت الحالي
                  </p>
                </div>
              )}
            </div>
          </CustomDisplayBox>
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default ContactUs;
