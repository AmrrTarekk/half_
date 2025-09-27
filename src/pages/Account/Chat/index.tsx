import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import CustomDisplayBox from "@components/CustomDisplayBox";
import HelmetContainer from "@HOC/HelmetContainer";
import { ACCOUNT_ROUTES } from "@routes/routes";
import { FiDownload, FiSmartphone, FiMessageCircle } from "react-icons/fi";
import { QRCodeSVG } from "qrcode.react";
import { Link } from "react-router-dom";

function Chat() {
    return (
        <HelmetContainer title={"الدردشة"}>
            <div className="flex flex-col w-full h-full min-h-screen gap-[3dvh]">
                <BreadCrumbUI
                    path={[
                        { label: "حسابي", href: ACCOUNT_ROUTES.account },
                        { label: "الدردشة", href: ACCOUNT_ROUTES.chat },
                    ]}
                />
                <CustomDisplayBox className="p-8">
                    <div className="flex flex-col items-center justify-center text-center space-y-6">
                        {/* Icon */}
                        <div className="w-20 h-20 bg-primaryGreen/10 rounded-full flex items-center justify-center">
                            <FiMessageCircle className="w-10 h-10 text-primaryGreen" />
                        </div>
                        {/* Main Message */}
                        <div className="space-y-4">
                            <h2 className="text-2xl font-bold text-primaryGreen">
                                الدردشة متاحة في التطبيق
                            </h2>
                            <p className="text-subTextColor text-lg max-w-md">
                                لاستخدام ميزة الدردشة، يرجى تحميل التطبيق على هاتفك الجوال
                            </p>
                        </div>
                        {/* QR Code Section */}
                        <div className="bg-bgColor rounded-lg p-6 border-2 border-dashed border-primaryYellow/30">
                            <div className="space-y-4">
                                <div className="flex items-center justify-center space-x-2 text-primaryGreen">
                                    <FiSmartphone className="w-5 h-5" />
                                    <span className="font-semibold">مسح رمز QR لتحميل التطبيق</span>
                                </div>
                                {/* Real QR Code */}
                                <div className="flex justify-center">
                                    <div style={{ background: '#fff', padding: 8, borderRadius: 12, border: '2px solid #ECBE40' }}>
                                        <QRCodeSVG
                                            value="https://play.google.com/store/apps/details?id=sa.half.app&pli=1"
                                            size={192}
                                            bgColor="#ffffff"
                                            fgColor="#386B62"
                                        />
                                    </div>
                                </div>
                                {/* Download Button */}
                                <Link
                                    to={"https://play.google.com/store/apps/details?id=sa.half.app&pli=1"}
                                    className="flex items-center justify-center space-x-2 bg-primaryGreen text-primaryWhite px-6 py-3 rounded-lg hover:bg-primaryGreenLight transition-colors w-full max-w-xs mx-auto shadow-md"
                                >
                                    <FiDownload className="w-5 h-5" />
                                    <span>تحميل التطبيق</span>
                                </Link>
                            </div>
                        </div>
                        {/* Additional Info */}
                        <div className="text-sm text-subTextColor max-w-md">
                            <p>
                                التطبيق متاح على متجر Google Play و App Store
                            </p>
                        </div>
                    </div>
                </CustomDisplayBox>
            </div>
        </HelmetContainer>
    )
}

export default Chat