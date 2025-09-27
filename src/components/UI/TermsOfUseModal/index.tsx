import { useRef, useEffect } from "react";
import { IoClose } from "react-icons/io5";

type Props = {
    isOpen: boolean;
    onClose: () => void;
};

function TermsOfUseModal({ isOpen, onClose }: Props) {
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
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={handleBackdropClick}
        >
            <div className="bg-white rounded-[22px] p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-[#1B1B1B]">
                        شروط الاستخدام
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 p-2"
                    >
                        <IoClose size={24} />
                    </button>
                </div>

                <div className="text-[#767676] leading-relaxed space-y-4">
                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-2">1. قبول الشروط</h4>
                        <p>
                            باستخدامك لهذه الخدمة، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، فلا يجوز لك استخدام الخدمة.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-2">2. الاستخدام المسموح</h4>
                        <p>
                            يُسمح لك بالوصول إلى هذه الخدمة واستخدامها للأغراض المشروعة فقط. يُحظر استخدام الخدمة لأي أغراض غير قانونية أو محظورة أو لتحقيق أي أهداف ضارة.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-2">3. حساب المستخدم</h4>
                        <p>
                            أنت مسؤول عن الحفاظ على سرية معلومات حسابك وكلمة المرور الخاصة بك. كما أنك مسؤول عن جميع الأنشطة التي تتم تحت حسابك.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-2">4. المحتوى والمسؤولية</h4>
                        <p>
                            أنت مسؤول عن جميع المحتويات التي تنشرها أو تشاركها من خلال الخدمة. يجب أن يكون المحتوى قانونياً ولا يشتمل على أي مواد مسيئة أو مضللة.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-2">5. الملكية الفكرية</h4>
                        <p>
                            جميع المحتويات والمواد المتاحة على الخدمة محمية بموجب قوانين الملكية الفكرية. لا يحق لك نسخ أو توزيع أو تعديل أي محتوى دون إذن مسبق.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-2">6. إنهاء الحساب</h4>
                        <p>
                            يحق لنا إيقاف أو إنهاء حسابك في أي وقت إذا انتهكت هذه الشروط أو لأي سبب آخر نراه مناسباً وفقاً لتقديرنا المطلق.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-2">7. تحديث الشروط</h4>
                        <p>
                            نحتفظ بالحق في تحديث هذه الشروط في أي وقت. سيتم إشعارك بأي تغييرات جوهرية، وسيُعتبر استمرارك في استخدام الخدمة بمثابة موافقة على الشروط المحدثة.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-[#1B1B1B] mb-2">8. القانون الحاكم</h4>
                        <p>
                            تخضع هذه الشروط لقوانين المملكة العربية السعودية، وأي نزاعات ستكون في إطار اختصاص المحاكم السعودية.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TermsOfUseModal; 