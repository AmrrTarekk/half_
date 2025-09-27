import CustomDisplayBox from '@components/CustomDisplayBox'
import BreadCrumbUI from '@components/UI/BreadCrumbUI'
import HelmetContainer from '@HOC/HelmetContainer'
import { HOME_ROUTES } from '@routes/routes'

function PrivacyPolicy() {
    return (
        <HelmetContainer title={"عقد استخدام منصة نصف السعي"}>
            <div className="flex flex-col w-full h-full min-h-screen gap-[3dvh]">
                <BreadCrumbUI
                    path={[
                        { label: "سياسة الخصوصية", href: HOME_ROUTES.privacy_policy },
                    ]}
                />
                <CustomDisplayBox>
                    <div className="p-6 md:p-8 max-w-4xl mx-auto">
                        {/* Header */}
                        <div className="text-center mb-8">
                            <h1 className="text-3xl md:text-4xl font-bold text-[#1B1B1B] mb-4">
                                عقد استخدام منصة نصف السعي
                            </h1>
                            <h2 className="text-xl md:text-2xl font-semibold text-[#4A5568]">
                                سياسة الخصوصية و
                                اتفاقية الشروط والأحكام

                            </h2>
                        </div>

                        {/* Introduction */}
                        <section className="mb-8">
                            <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 border-b-2 border-[#E2E8F0] pb-2">
                                مقدمة
                            </h3>
                            <div className="space-y-4 text-[#2D3748] leading-relaxed">
                                <p>
                                    عبر دخولك واستخدام (منصة نصف السعي) التي تشغلها (منصة نصف السعي) فإنك تقر وتوافق، دون أي تعديل أو قيود أو تبديل، على اتفاقية الشروط والأحكام هذه وعلى أية سياسات أخرى تحكم الاستفادة من خدمات (منصة نصف السعي) وتقر وتضمن أهليتك القانونية للدخول في هذه الاتفاقية وفقاً لجميع الشروط والأحكام الواردة فيها.
                                </p>
                                <p>
                                    يجب عليك قراءة الشروط والأحكام في كل مرة تقوم باستخدام (منصة نصف السعي) لضمان أنك على علم بكل الشروط والأحكام السارية حاليًا. وفقًا لذلك، فإن استمرارك باستخدامك لأي من (منصة نصف السعي) يعتبر موافقة منك على أي تغيير في الشروط والأحكام.
                                </p>
                                <p>
                                    إن اتفاقية الشروط والأحكام التي تم نشرها على (منصة نصف السعي) وضعت لحماية وحفظ حقوق كل من (منصة نصف السعي العقارية) والمستخدمين الذين يستفيدون من خدمات (منصة نصف السعي) بتسجيل أو من دون تسجيل.
                                </p>
                            </div>
                        </section>

                        {/* Definitions */}
                        <section className="mb-8">
                            <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 border-b-2 border-[#E2E8F0] pb-2">
                                التعريفات
                            </h3>
                            <div className="space-y-3 text-[#2D3748]">
                                <div className="flex items-start gap-2">
                                    <span className="text-primaryGreen font-bold mt-1">•</span>
                                    <div>
                                        <strong>مؤسسة نصف السعي العقارية:</strong> هي مؤسسة مسجلة في المملكة العربية السعودية ومقرها الرئيس في مدينة الرياض، المملكة العربية السعودية، وتدير وتشغل خدمات (منصة نصف السعي).
                                    </div>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-primaryGreen font-bold mt-1">•</span>
                                    <div>
                                        <strong>(منصة نصف السعي):</strong> المواقع والتطبيقات التي تقدم الخدمات التسويقية العقارية والتجارية من خلالها، وتشمل على سبيل المثال لا الحصر:
                                        <ul className="mr-6 mt-2 space-y-1">
                                            <li>• منصة نصف السعي العقارية</li>
                                        </ul>
                                    </div>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-primaryGreen font-bold mt-1">•</span>
                                    <div>
                                        <strong>المستخدم:</strong> هو الشخص الحقيقي أو الاعتباري الذي يصل أو يستخدم إلى منصة نصف السعي العقارية للاستفادة من الخدمات التي تقدم من خلال المنصة سواء بتسجيل أو بدون تسجيل. ويشار إليهم مجتمعين في هذه الاتفاقية بـ (المستخدمين)
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* Article 1 */}
                        <section className="mb-8">
                            <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 border-b-2 border-[#E2E8F0] pb-2">
                                المادة الأولى: الأحكام العامة
                            </h3>
                            <div className="space-y-3 text-[#2D3748]">
                                <div className="flex items-start gap-2">
                                    <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">1</span>
                                    <p className='w-fit'>تخضع بنود هذه الاتفاقية لكافة الأنظمة والتشريعات والتعليمات سارية المفعول بالمملكة العربية السعودية.</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">2</span>
                                    <p className='w-fit'>إذا أصبح أي حكم من أحكام هذه الاتفاقية غير قانوني أو لاغي أو غير ساري المفعول بموجب أية أنظمة أو قوانين أو أحكام قضائية، فإن باقي الأحكام والشروط الأخرى في هذه الاتفاقية تبقى فاعلة وسارية المفعول وقانونية ومعمول بها في هذه الاتفاقية وقابلة للتطبيق بموجب القوانين.</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5">3</span>
                                    <p className='w-fit'>تسعى (مؤسسة نصف السعي العقارية) قدر الإمكان إلى توفير المعلومات على منصة نصف السعي العقارية بدقة متناهية، إلا أنه قد ترد بعض الأخطاء من حين لآخر، ولا تتحمل مؤسسة نصف السعي العقارية أي مسؤولية عن أي خطأ في المعلومات التي تتضمنها منصة نصف السعي.</p>
                                </div>
                            </div>
                        </section>

                        {/* Article 2 */}
                        <section className="mb-8">
                            <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 border-b-2 border-[#E2E8F0] pb-2">
                                المادة الثانية: الاستخدام المقبول
                            </h3>
                            <p className="text-[#2D3748] mb-4">عند استخدامك منصة نصف السعي العقارية فإنك تقر وتلتزم بالتالي:</p>
                            <div className="space-y-3 text-[#2D3748]">
                                {[
                                    "تقر وتضمن أهليتك القانونية للدخول في هذه الاتفاقية وفقاً لجميع الشروط والأحكام الواردة فيها.",
                                    "استخدام الموقع بصفتك الشخصية أو بالنيابة عن شخص لك الحق في تمثيله على منصة نصف السعي العقارية على سبيل المثال لا الحصر: عن طريق الوكالة أو التوظيف فقط، وعدم استخدام منصة نصف السعي بصفة أي شخص لا يحق لك تمثيله.",
                                    "ضمان صحة كافة المعلومات المدخلة في (منصة نصف السعي) سواء كانت معلومات المستخدم أو مدخلة كمواد أو محتوى للمشاركة أو الإعلان عبر (منصة نصف السعي).",
                                    "عدم مشاركة أي معلومات ليس لديك حق نشرها أو مشاركتها.",
                                    "عدم نسخ أي محتوى من (منصة نصف السعي) وإعادة نشره في مواقع أخرى بدون موافقة مالك المحتوى.",
                                    "تحمل مسؤولية التحقق من تفاصيل أي محتوى منشور على (منصة نصف السعي) وتأكيده والاطمئنان إلى صحتها وتتحمل مسؤولية الاستعانة بأي مختص فني أو الحصول على المشورة القانونية قبل الالتزام بأي عملية، وتتحمل مسؤولية ضمان تصرفك بحسن نية تجاه أي أطراف أخرى.",
                                    "دفع كافة الرسوم المترتبة على خدمات (منصة نصف السعي) عند استحقاقها.",
                                    "انطباق كافة الاشتراطات والالتزامات الحكومية عليك وحصولك على كافة التراخيص المطلوبة للاستفادة من خدمات (منصة نصف السعي).",
                                    "عدم التعدي على أي مستخدم آخر داخل (منصة نصف السعي) أو محاولة الغش أو الكذب أو التدليس لإلحاق الضرر بأي مستخدم آخر.",
                                    "عدم استخدام أي وسيلة (بما في ذلك -على سبيل المثال لا الحصر-محاولة إخفاء الهوية عبر برامج الـ VPN أو البروكسي (Proxy) لانتهاك الشروط والأحكام في (منصة نصف السعي) أو لتجاوز الإجراءات الوقائية التي تطبقها (منصة نصف السعي) عند مخالفة الشروط والأحكام أو للوصول لمحتوى منصة نصف السعي بشكل غير مسموح أو لتجميع وتحصيل معلومات وبيانات تخص (منصة نصف السعي أو مستخدميها والاستفادة منها بأي شكل من الأشكال أو إعادة نشرها بدون إذن.",
                                    "عدم نشر أو توزيع أو تحميل أي مواد تشهيرية أو هجومية أو انتهاكيه أو مضرة أو تهديدية أو مسيئة أو ملتوية أو عنصرية أو غير ملائمة أخلاقياً أو غير ذلك من محتوى أو معلومات غير قانونية.",
                                    "عدم نشر أي محتوى أو مواد وهمية أو تخمينية أو تعليقات كاذبة أو غير دقيقة أو مضللة أو خادعة أو قذف أو تشهير.",
                                    "عدم التعرض للسياسات أو السيادات الدولية أو الشخصيات المعتبرة أو أي مناقشات لا تتعلق بالخدمات المقدمة على (منصة نصف السعي).",
                                    "عدم انتهاك حقوق الطبع والنشر والعلامات التجارية، وبراءات الاختراع والدعاية وقواعد البيانات أو غيرها من حقوق الملكية أو الفكرية التي تملك (منصة نصف السعي) أو مرخصة لـ (مؤسسة نصف السعي العقارية).",
                                    "عدم انتحال صفة (منصة نصف السعي) أو ممثل لها أو موظف فيها أو أي صفة توحي بأنك تابع لـ مؤسسة نصف السعي العقارية ما لم يكن لديك إذن رسمي من مؤسسة نصف السعي العقارية.",
                                    "درء الضرر عن مؤسسة نصف السعي العقارية وتعويضها عن أي وكافة الالتزامات والخسائر والدعاوى والنفقات (بما في ذلك الرسوم القانونية) والأضرار (سواء المباشرة أو غير المباشرة) التي تنشأ عن المطالبات الناتجة عن إساءة استخدامك لـمنصة نصف السعي العقارية، بما في ذلك ودون حصر أي مطالبات تتضمن مزاعم تثبتُ صِحتُها وتُشكل انتهاكاً من جانبك لهذه الاتفاقية.",
                                    "تحمل كافة المسؤولية القانونية والجنائية الناتجة عن أي مخالفة من قبل (المستخدم) لاتفاقية الشروط والأحكام."
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5 min-w-[24px]">
                                            {index + 1}
                                        </span>
                                        <p className="leading-relaxed">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Article 3 */}
                        <section className="mb-8">
                            <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 border-b-2 border-[#E2E8F0] pb-2">
                                المادة الثالثة: أحكام خدمة (الإعلانات العقارية)
                            </h3>
                            <p className="text-[#2D3748] mb-4">عند قيامك بنشر أي إعلان عقاري على (منصة نصف السعي) فانك تقر وتلتزم بالتالي:</p>
                            <div className="space-y-3 text-[#2D3748]">
                                {[
                                    "تطبيق كافة الأنظمة والقوانين والتشريعات ذات العلاقة والحصول على كافة التراخيص والتصاريح النظامية المطلوبة للعقار المعروض وتوفر الأهلية والأحقية القانونية للإعلان العقاري وتحمل تبعات أي مخالفة لذلك.",
                                    "تحري الدقة في جميع معلومات الإعلان المعروض وأنها صحيحة (على سبيل المثال لا الحصر: القسم والتصنيف والصور والسعر والخدمات والوصف والموقع وأي اشتراطات أو قيود على العقار)، والتعهد بإبقاء تلك المعلومات محدثة على الدوام في (منصة نصف السعي) وتحمل تبعات عدم تحديث وفى حال التراجع عن البيع أو بيعها يتم شطبها من المنصة حتى لا يكون هناك تداول بشأنها وتلك دلالة قاطعة على أن المسوق شخصية احترافية.",
                                    "عدم إمكانية تعديل نوع ومكان الإعلان بعد نشره.",
                                    "التفاعل والرد على تواصل المستخدمين بخصوص الإعلان."
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5 min-w-[24px]">
                                            {index + 1}
                                        </span>
                                        <p className="leading-relaxed">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Article 4 */}
                        <section className="mb-8">
                            <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 border-b-2 border-[#E2E8F0] pb-2">
                                المادة الرابعة: أحكام خدمة (الطلبات العقارية)
                            </h3>
                            <p className="text-[#2D3748] mb-4">عند قيامك بنشر أي طلب عقاري على (منصة نصف السعي) فإنك تقر وتلتزم بالتالي:</p>
                            <div className="space-y-3 text-[#2D3748]">
                                {[
                                    "الجدية في الطلب العقاري ودقة البيانات المدخلة فيه.",
                                    "التفاعل مع المستخدمين الذين يريدون التواصل.",
                                    "عدم نشر طلبات وهمية لأي سبب.",
                                    "أن يكون الاشتراك لفرع واحد ولا يشمل باقي فروع المؤسسة.",
                                    "ألا أطالب بأكثر من نصف السعي المحدد ودون منازعة طبقا لأحكام وشروط المنصة وألا يكون من خلال وساطة وأن يكون الطلب المقدم مباشرة مع الشخص المعنى سواء أكان مالك للعقار أو مشترى.",
                                    "للمنصة الحق في تقييم المشترك دون ممانعة من المشترك وكذلك الحق في إيقاف الاشتراك في حال تبين أن التقييم دون المستوى ولا يحقق أهداف المنصة.",
                                    "المدة المسموح بها لرد المشترك بعد جواب المنصة على الطلب المقدم فقط خمسة أيام وفي حال عدم تنفيذ الطلب خلال هذه المدة للمنصة الحق في إلغاء الطلب وسقوط السعي لإعطاء الفرصة لتقديم طلب من خلال مشترك أخر.",
                                    "يجوز عرض العقار على المنصة عبر أكثر من مشترك دون اعتراض أي منهم في حال إتمام الطلب من خلال أحدهم.",
                                    "فقط ينحصر المستفيدين من خدمات المنصة على السعوديين دون الأجانب من مختلف الجنسيات وفى حال المخالفة ليس له الحق في السعي بعد التحقق من هوية المشترك."
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5 min-w-[24px]">
                                            {index + 1}
                                        </span>
                                        <p className="leading-relaxed">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Article 5 */}
                        <section className="mb-8">
                            <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 border-b-2 border-[#E2E8F0] pb-2">
                                المادة الخامسة: أحكام خدمة الاشتراك
                            </h3>
                            <p className="text-[#2D3748] mb-4">عند اشتراكك في خدمة فإنك تقر وتلتزم بالتالي:</p>
                            <div className="space-y-3 text-[#2D3748]">
                                {[
                                    "يتم تجديد الاشتراك دورياً حسب تاريخ بداية التفعيل.",
                                    "مميزات خدمة الاشتراك قابلة للزيادة أو التغيير متى رأت مؤسسة نصف السعي العقارية ذلك مناسباً.",
                                    "إساءة استخدام الخدمة (على سبيل المثال لا الحصر: استهداف الملاك لغرض التسويق) يعرضك لإيقاف الخدمة عنك دون استرجاع مبلغ الاشتراك ودون إشعار مسبق."
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5 min-w-[24px]">
                                            {index + 1}
                                        </span>
                                        <p className="leading-relaxed">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Article 6 */}
                        <section className="mb-8">
                            <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 border-b-2 border-[#E2E8F0] pb-2">
                                المادة السادسة: أحكام خدمة البيع
                            </h3>
                            <p className="text-[#2D3748] mb-4">في هذه المادة، تستخدم التعريفات التالية:</p>
                            <div className="space-y-3 text-[#2D3748]">
                                {[
                                    "بيع المالك: هي خدمة مقدمة على (منصة نصف السعي) تخدم المعلن الراغب في عرض عقاره لطالبي الشراء، وتقوم منصة نصف السعي باستقبال عروض الشراء من طالبي الشراء المحتملين.",
                                    "المعلن للبيع: هو المالك لحق التصرف في العقار (أو من ينوب عنه أو الوسيط العقاري المرخص والمخول في الوساطة لهذا العقار) والراغب في عرضه في خدمة البيع لاستقبال طلبات الشراء.",
                                    "طالب الشراء: هو الشخص الراغب في تقديم عرض شراء لعقار معروض عبر خدمة البيع.",
                                    "مدة الإعلان: المدة التي يتاح فيها تقديم عرض شراء من طالبي الشراء.",
                                    "عرض الشراء: هو عرض مالي مقدم من طالب الشراء لشراء العقار المعلن عنه من قبل المعلن.",
                                    "رسم تقديم العرض: هو رسم يدفعه طالب الشراء مقابل تقديم عرض الشراء للمعلن عبر (منصة نصف السعي) (عربون الشراء)."
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5 min-w-[24px]">
                                            {index + 1}
                                        </span>
                                        <p className="leading-relaxed">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Article 7 */}
                        <section className="mb-8">
                            <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 border-b-2 border-[#E2E8F0] pb-2">
                                المادة السابعة
                            </h3>
                            <p className="text-[#2D3748] mb-4">عند استخدامك لخدمة البيع فإنك تفهم وتوافق على أن:</p>
                            <div className="space-y-3 text-[#2D3748]">
                                <div className="flex items-start gap-2">
                                    <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5 min-w-[24px]">1</span>
                                    <p className="leading-relaxed">مسؤولية (منصة نصف السعي) تقتصر على التوسط في استلام عرض الشراء وإيصاله للمعلن وتوفير وسيلة تواصل بين الطرفين.</p>
                                </div>
                            </div>
                        </section>

                        {/* Article 8 */}
                        <section className="mb-8">
                            <h3 className="text-xl font-bold text-[#1B1B1B] mb-4 border-b-2 border-[#E2E8F0] pb-2">
                                المادة الثامنة
                            </h3>
                            <p className="text-[#2D3748] mb-4">عند عرض أي إعلان عبر خدمة البيع بصفتك معلن، فإنك تفهم وتوافق وتلتزم بالتالي:</p>
                            <div className="space-y-3 text-[#2D3748] mb-6">
                                <div className="flex items-start gap-2">
                                    <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5 min-w-[24px]">1</span>
                                    <p className="leading-relaxed">تحملك كافة المسؤولية عن صحة بيانات العقار المعروضة وتوفيرها لطالبي الشراء بكل دقة ونزاهة، وتحملك المسؤولية القانونية والمالية الكاملة في حال ثبت وجود أي تلاعب أو إخفاء لأي معلومة عن العقار المعروض.</p>
                                </div>
                            </div>

                            <p className="text-[#2D3748] mb-4">عند تقديم عرض شراء لأي عقار معروض في خدمة البيع بصفتك طالب شراء، فإنك تفهم وتقر وتلتزم بالتالي:</p>
                            <div className="space-y-3 text-[#2D3748]">
                                {[
                                    "السعر المقدم في عرض الشراء هو سعر العقار ولا يشمل ضريبة التصرفات العقارية أو أي رسوم أو عمولات أو ضرائب أخرى.",
                                    "يعتبر رسم تقديم العرض عربونًا مقدمًا في حال اتفق المعلن والمشتري على إتمام التصرف العقاري.",
                                    "رسم تقديم العرض مسترد فقط في الحالات التالية:",
                                    "يتم إرجاع مبلغ رسم تقديم العرض خلال ١٥ يوم عمل من تحقق سبب الإرجاع لدى (منصة نصف السعي) إلى الحساب البنكي لطالب الشراء أو بطاقة المدفوعات المستخدمة في عملية الدفع."
                                ].map((item, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <span className="bg-primaryGreen text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold mt-0.5 min-w-[24px]">
                                            {index + 1}
                                        </span>
                                        <p className="leading-relaxed">{item}</p>
                                    </div>
                                ))}
                            </div>

                            {/* Sub-points for point 3 */}
                            <div className="mr-8 mt-4 space-y-2">
                                <div className="flex items-start gap-2">
                                    <span className="text-primaryGreen font-bold mt-1">•</span>
                                    <p className="text-[#2D3748]">رفض المعلن أو عدم قدرته على إتمام البيع لطالب الشراء.</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-primaryGreen font-bold mt-1">•</span>
                                    <p className="text-[#2D3748]">بيع العقار لطرف آخر غير طالب الشراء.</p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <span className="text-primaryGreen font-bold mt-1">•</span>
                                    <p className="text-[#2D3748]">ظهور خلل قادح في بيانات العقار أو إخفاء لبيانات جوهرية.</p>
                                </div>
                            </div>
                        </section>

                        {/* Footer */}
                        <section className="mt-12 pt-8 border-t-2 border-[#E2E8F0]">
                            <div className="flex justify-between items-center text-[#2D3748] font-semibold">
                                <div className="text-center flex-1">
                                    <p>الطرف الأول</p>
                                </div>
                                <div className="text-center flex-1">
                                    <p>الطرف الثاني</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </CustomDisplayBox>
            </div>
        </HelmetContainer>
    )
}

export default PrivacyPolicy