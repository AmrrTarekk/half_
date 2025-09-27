import { useRef, useEffect } from "react";
import Button from "@components/UI/button";
import { FaClipboardList, FaCheckCircle, FaExternalLinkAlt, FaInfoCircle } from "react-icons/fa";

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

function LicenseInfoModal({ isOpen, onClose }: Props) {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (event.target === modalRef.current) {
            onClose();
        }
    };

    if (!isOpen) return null;

    return (
        <div
            ref={modalRef}
            className="fixed inset-0 bg-black bg-opacity-50 z-[60] flex items-center justify-center p-4"
            onClick={handleBackdropClick}
        >
            <div className="bg-white rounded-[22px] p-6 w-full max-w-4xl mx-auto max-h-[90vh] overflow-y-auto">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <FaClipboardList className="text-primaryGreen text-2xl" />
                        <h3 className="text-xl font-bold text-[#1B1B1B]">
                            ما هي متطلبات نشر الإعلان العقاري؟
                        </h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl"
                    >
                        ×
                    </button>
                </div>

                <div className="space-y-6">
                    <div className="bg-blue-50 border border-blue-200 rounded-[22px] p-4">
                        <h4 className="font-semibold text-[#1B1B1B] mb-2 flex items-center gap-2">
                            <FaInfoCircle className="text-blue-600" />
                            خطوات إصدار ترخيص الإعلان العقاري
                        </h4>
                        <p className="text-[#767676] leading-relaxed">
                            إذا كنت وسيط عقاري وتبي تنشر إعلان عقاري، تأكد من تطبيق هذه الخطوات:
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-4">المتطلبات الأساسية:</h4>
                        <div className="space-y-3">
                            <div className="flex items-start gap-3">
                                <FaCheckCircle className="text-primaryGreen mt-1 flex-shrink-0" />
                                <div>
                                    <p className="font-medium text-[#1B1B1B]">يكون عندك رخصة فال للوساطة والتسويق سارية</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <FaCheckCircle className="text-primaryGreen mt-1 flex-shrink-0" />
                                <div>
                                    <p className="font-medium text-[#1B1B1B]">تسجيل عقد الوساطة مع مالك العقار</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <FaCheckCircle className="text-primaryGreen mt-1 flex-shrink-0" />
                                <div>
                                    <p className="font-medium text-[#1B1B1B]">تصدر ترخيص إعلان شامل على بيانات الإعلان ودفع رسوم ترخيص الإعلان من الهيئة العامة للعقار</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-3">
                                <FaCheckCircle className="text-primaryGreen mt-1 flex-shrink-0" />
                                <div>
                                    <p className="font-medium text-[#1B1B1B]">إذا كنت مالك للعقار تقدر ترخص إعلانك من خلال منصة عقار</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-yellow-50 border border-yellow-200 rounded-[22px] p-4">
                        <h4 className="font-semibold text-[#1B1B1B] mb-2">هل رخصة فال كافية لنشر إعلان عقاري؟</h4>
                        <p className="text-[#767676] text-sm leading-relaxed">
                            رخصة فال ما تكفي لنشر إعلانك، يلزمك ترخيص لكل إعلان تنشره من الهيئة العامة للعقار
                        </p>
                    </div>


                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-4">أنا وسيط عقاري كيف أصدر عقد وساطة عقارية بيني وبين مالك العقار؟</h4>
                        <div className="space-y-2 text-sm">
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">1.</span>
                                <p className="text-[#767676]">سجل دخولك إلى "الخدمات الإلكترونية للهيئة العامة للعقار"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">2.</span>
                                <p className="text-[#767676]">اختر دور "وسيط فرد" أو "وسيط منشأة"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">3.</span>
                                <p className="text-[#767676]">ادخل صفحة "عقود الوساطة"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">4.</span>
                                <p className="text-[#767676]">اضغط على "إنشاء عقد جديد"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">5.</span>
                                <p className="text-[#767676]">اضغط على "إبدأ الخدمة"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">6.</span>
                                <div className="text-[#767676]">
                                    <p className="mb-2">سجل بيانات العقار اللي تبي تعلن عنه:</p>
                                    <ul className="list-disc list-inside space-y-1 mr-4">
                                        <li>رقم وثيقة الملكية الإلكترونية (الصك)</li>
                                        <li>رقم هوية المالك (الهوية الوطنية/ السجل التجاري / الرقم الموحد 700)</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">7.</span>
                                <p className="text-[#767676]">بيتم التحقق من بيانات الصك</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">8.</span>
                                <div className="text-[#767676]">
                                    <p className="mb-2">سجل البيانات التالية:</p>
                                    <ul className="list-disc list-inside space-y-1 mr-4">
                                        <li>رقم جوال المالك</li>
                                        <li>تاريخ بداية ونهاية عقد الوساطة</li>
                                        <li>اختر نطاق "التسويق" لإصدار ترخيص الإعلان</li>
                                        <li>أدخل رسوم التسويق</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">9.</span>
                                <p className="text-[#767676]">وافق على الشروط والأحكام</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">10.</span>
                                <p className="text-[#767676]">أدخل رمز التحقق المرسل على الجوال</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">11.</span>
                                <p className="text-[#767676]">اضغط على "متابعة"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">12.</span>
                                <p className="text-[#767676]">بيتم إرسال العقد للمالك للموافقة عليه</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-4">أنا مالك عقار وأبي أقبل عقد وساطة من وسيط:</h4>
                        <div className="space-y-2 text-sm">
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">1.</span>
                                <p className="text-[#767676]">سجل دخولك إلى "الخدمات الإلكترونية للهيئة العامة للعقار"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">2.</span>
                                <p className="text-[#767676]">اختر دور "مالك عقارات"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">3.</span>
                                <p className="text-[#767676]">ادخل صفحة "عقود الوساطة"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">4.</span>
                                <p className="text-[#767676]">اختر عقد الوساطة المراد الموافقة عليه</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">5.</span>
                                <p className="text-[#767676]">راجع بيانات عقد الوساطة</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">6.</span>
                                <p className="text-[#767676]">اضغط على "الموافقة على عقد الوساطة"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">7.</span>
                                <p className="text-[#767676]">أدخل رمز التحقق المرسل على الجوال</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">8.</span>
                                <p className="text-[#767676]">اضغط على "متابعة"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">9.</span>
                                <p className="text-[#767676]">تم اعتماد عقد الوساطة</p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-4">كيف أصدر ترخيص لإعلاني من خلال موقع الهيئة العامة للعقار؟</h4>
                        <div className="space-y-2 text-sm">
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">1.</span>
                                <p className="text-[#767676]">سجل دخولك إلى "الخدمات الإلكترونية للهيئة العامة للعقار"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">2.</span>
                                <p className="text-[#767676]">اختر دور "وسيط فرد" أو "وسيط منشأة"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">3.</span>
                                <p className="text-[#767676]">ادخل صفحة "الإعلانات العقارية"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">4.</span>
                                <p className="text-[#767676]">اضغط على "إنشاء ترخيص إعلان عقاري"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">5.</span>
                                <p className="text-[#767676]">اضغط على "إبدأ الخدمة"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">6.</span>
                                <p className="text-[#767676]">اختر عقد الوساطة المصدر في الخطوة السابقة</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">7.</span>
                                <p className="text-[#767676]">إذا ما ظهر العقد، تأكد من اختيار نطاق "التسويق" أثناء إصدار العقد</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">8.</span>
                                <p className="text-[#767676]">اضغط على "المتابعة للخطوة التالية"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">9.</span>
                                <div className="text-[#767676]">
                                    <p className="mb-2">ادخل كل المعلومات المطلوبة في الإعلان:</p>
                                    <ul className="list-disc list-inside space-y-1 mr-4">
                                        <li>معلومات العقار</li>
                                        <li>معلومات ترخيص الإعلان</li>
                                        <li>عنوان العقار</li>
                                    </ul>
                                </div>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">10.</span>
                                <p className="text-[#767676]">اضغط على "المتابعة للخطوة التالية"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">11.</span>
                                <p className="text-[#767676]">راجع بيانات ترخيص الإعلان العقاري</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">12.</span>
                                <p className="text-[#767676]">وافق على إقرار صحة المعلومات</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">13.</span>
                                <p className="text-[#767676]">ادفع رسوم ترخيص الإعلان العقاري</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">14.</span>
                                <p className="text-[#767676]">اضغط على "إصدار ترخيص الإعلان العقاري"</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">15.</span>
                                <p className="text-[#767676]">تم إصدار ترخيص الإعلان العقاري</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <span className="text-primaryGreen font-medium">16.</span>
                                <p className="text-[#767676]">انسخ رقم الإعلان لاستخدامه في نشر الإعلان</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between bg-gray-50 rounded-[22px] p-4">
                        <div>
                            <p className="font-medium text-[#1B1B1B]">للمزيد من المعلومات</p>
                            <p className="text-sm text-[#767676]">زيارة موقع الهيئة العامة للعقار</p>
                        </div>
                        <Button
                            className="bg-primaryGreen text-white px-4 py-2 rounded-[22px] font-medium text-sm flex items-center gap-2"
                            onClick={() => window.open('https://rega.gov.sa/', '_blank')}
                        >
                            <FaExternalLinkAlt />
                            زيارة الموقع
                        </Button>
                    </div>
                </div>

                <div className="flex justify-center mt-6">
                    <Button
                        onClick={onClose}
                        className="bg-gray-200 text-[#1B1B1B] px-8 py-2 rounded-[22px] font-medium"
                    >
                        إغلاق
                    </Button>
                </div>
            </div>
        </div>
    );
}

export default LicenseInfoModal; 