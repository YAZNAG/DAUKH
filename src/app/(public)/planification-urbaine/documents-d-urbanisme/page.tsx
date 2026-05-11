import { cookies } from "next/headers";
import ContentPage from "@/components/ContentPage";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
  title: "Documents d'urbanisme - Agence Urbaine de Dakhla",
  description: "SDAU, Plans d'Aménagement, Plans de Développement des Agglomérations Rurales (PDAR).",
};

export default async function DocumentsUrbanismePage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations['fr'][key] || key;
  };

  const isAr = language === 'ar';

  return (
    <ContentPage
      title={t("plan_documents")}
      subtitle={t("plan_documents_desc")}
      fallbackContent={isAr ? `
        <div class="space-y-24 text-slate-700">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <a href="#sdau" class="p-6 rounded-2xl bg-primary text-white shadow-xl flex flex-col items-center text-center gap-2">
              <span class="font-bold">المخططات الموجهة (SDAU)</span>
            </a>
            <a href="#pa" class="p-6 rounded-2xl bg-primary text-white shadow-xl flex flex-col items-center text-center gap-2">
              <span class="font-bold">تصاميم التهيئة (PA)</span>
            </a>
            <a href="#pdar" class="p-6 rounded-2xl bg-primary text-white shadow-xl flex flex-col items-center text-center gap-2">
              <span class="font-bold">تصاميم التنمية (PDAR)</span>
            </a>
          </div>

          <section id="sdau" class="space-y-12 scroll-mt-20">
            <div class="flex items-center gap-4 border-r-8 border-primary pr-6">
              <h2 class="text-4xl font-black text-slate-900 tracking-tight">المخططات الموجهة للتهيئة العمرانية (S.D.A.U)</h2>
            </div>
            
            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">المخطط الموجه للتهيئة العمرانية لخليج وادي الذهب</h3>
                <p class="text-lg leading-relaxed font-medium">
                  يحدد المخطط الموجه للتهيئة العمرانية لخليج وادي الذهب التوجهات الاستراتيجية للتنمية والتهيئة العمرانية في أفق سنة 2030 على التراب الذي يغطي المدار الحضري لمدينة الداخلة، ومجموع شبه الجزيرة وشواطئ الخليج، كما يدمج أيضاً مركز العركوب (أي بمساحة إجمالية تبلغ حوالي 400 كلم²).
                </p>
              </div>
              <div class="space-y-6">
                <p class="text-xl font-bold text-slate-900">تتمثل عملية تفعيل المخطط الموجه في البحث عن توازن بين عدة ضرورات:</p>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-4">
                    <span class="mt-1.5 w-2.5 h-2.5 rounded-full bg-primary shrink-0"></span>
                    <span class="font-medium text-base">فتح قطاعات جديدة للتعمير للاستجابة لاحتياجات النمو في مجالات السكن والتجهيزات والأنشطة والترفيه</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-4">
                    <span class="mt-1.5 w-2.5 h-2.5 rounded-full bg-primary shrink-0"></span>
                    <span class="font-medium text-base">تسهيل وتوجيه الاستثمار في القطاعات الإنتاجية، لا سيما الصيد البحري والسياحة والفلاحة</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-4">
                    <span class="mt-1.5 w-2.5 h-2.5 rounded-full bg-primary shrink-0"></span>
                    <span class="font-medium text-base">الحفاظ على البيئة لخليج وادي الذهب.</span>
                  </div>
                </div>
              </div>
              <p class="text-base italic font-medium opacity-80 pt-6 border-t border-slate-200">
                تميزت سنة 2015 بالمصادقة على المخطط الموجه للتهيئة العمرانية لخليج وادي الذهب والذي تم نشره في الجريدة الرسمية عدد 6409 بتاريخ 02/11/2015، وذلك بموجب المرسوم رقم 2.15.230 الصادر في 16 أكتوبر 2015.
              </p>
              <div class="relative rounded-3xl overflow-hidden shadow-2xl mt-12">
                <img src="/images/SDAU.jpg" alt="SDAU" class="w-full h-auto object-cover" />
              </div>
            </div>
          </section>

          <section id="pa" class="space-y-12 scroll-mt-20">
            <div class="flex items-center gap-4 border-r-8 border-primary pr-6">
              <h2 class="text-4xl font-black text-primary tracking-tight">تصاميم التهيئة (Plans d'Aménagements)</h2>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">تصميم التهيئة لمدينة الداخلة</h3>
                <p class="text-lg leading-relaxed font-medium">أطلقت الوكالة الحضرية لوادي الذهب أوسرد عملية تحيين وتتبع تصميم التهيئة من خلال تبني رؤية شاملة ومستدامة تتمثل في:</p>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">زيادة جاذبية المدينة</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">تزويد المدينة بعدة مراكز حيوية داخلها</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">خلق تجانس بين مختلف المكونات الجمالية</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">تعزيز الروابط الاجتماعية</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">الجمع بين الكثافة المعمارية وآفاق التهيئة العمرانية</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">إرساء عمران هوياتي يحترم البيئة</span>
                  </div>
                </div>
              </div>
              <p class="text-base font-medium leading-relaxed italic opacity-90 pt-6 border-t border-slate-200">
                تم إعداد تصميم التهيئة بمقياس 1/2000، وتمت دراسته من قبل لجنة تقنية بتاريخ 26/06/2014.
              </p>
              <div class="relative rounded-3xl overflow-hidden shadow-2xl mt-12">
                <img src="/images/pa_dakhla.jpg" alt="PA Dakhla" class="w-full h-auto object-cover" />
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">تصميم التهيئة للمنطقة السياحية بين PK26 و PK36</h3>
                <p class="text-lg leading-relaxed font-medium">
                  توجد منطقة الدراسة على خليج وادي الذهب بمساحة تقريبية تبلغ 6322 هكتاراً، مخصصة للسياحة الرياضية والشاطئية وفق المخطط الموجه.
                </p>
                <p class="text-xl font-bold text-primary">يهدف تصميم التهيئة لهذا الموقع إلى:</p>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">تفعيل وتجسيد خيارات وتوجهات المخطط الموجه للتهيئة العمرانية؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">التحكم في عملية التوسع العمراني على مستوى المنطقة؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">تناسق المشهد الحضري مع الحفاظ على المؤهلات البيئية للمنطقة؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">تحديد قواعد استخدام الأرض والتهيئة المقررة لهذه المنطقة.</span>
                  </div>
                </div>
              </div>
              <p class="text-base font-medium leading-relaxed italic opacity-90 pt-6 border-t border-slate-200">
                تمت دراسة متغيري التهيئة بمقياس 1/5000 خلال اجتماع ترأسه السيد والي جهة وادي الذهب لكويرة في 30 دجنبر 2014.
              </p>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">تصميم التهيئة لمركز أوسرد</h3>
                <p class="text-lg leading-relaxed font-medium">
                  يهدف تحيين تصميم التهيئة لمركز أوسرد إلى تثمين المؤهلات والموارد مع مراعاة خصوصياته المحلية الطبيعية والتاريخية والثقافية.
                </p>
                <p class="text-lg leading-relaxed font-medium">
                  سيتم التحكم في الإكراهات الطبيعية كالفيضانات والعواصف الرملية وندرة المياه من خلال برامج عملياتية على المدى القصير والمتوسط والبعيد.
                </p>
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">تصميم تهيئة الضفة الشرقية وتحيين تصميم تهيئة مركز العركوب</h3>
                <p class="text-lg leading-relaxed font-medium">
                  أطلقت الوكالة الحضرية في سنة 2014 دراسة لإعداد تصميم تهيئة الضفة الشرقية (5500 هكتار) وتحيين تصميم تهيئة العركوب (530 هكتار).
                </p>
                <p class="text-xl font-bold text-primary">الأهداف الرئيسية:</p>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">مواصلة تفعيل التوجهات الكبرى للمخطط الموجه للتهيئة العمرانية؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">وضع منصة مرجعية لتدبير الاستثمارات السياحية على طول الضفة الشرقية؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">الحفاظ على الخصائص البيئية والمناظر الطبيعية للخليج.</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">تصميم التهيئة لمركز بئر كندوز</h3>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">موقعه على الطريق الوطنية رقم 1 وقربه من الحدود مع موريتانيا يوفر إمكانيات لا يمكن إنكارها لتنميته.</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">هذه الوثيقة مصادق عليها بموجب المرسوم رقم 2.10.377 الصادر في 6 سبتمبر 2010.</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">تصميم التهيئة لمركز تاورطة</h3>
                <p class="text-lg leading-relaxed font-medium">
                  تصميم تهيئة المركز الضواحي لتاورطة هو ثمرة الجهود التي بذلتها الوكالة الحضرية بالتعاون مع شركائها المحليين لإرساء إطار قانوني لتأطير التنمية العمرانية.
                </p>
                <p class="text-xl font-bold text-primary">تم إعداد التصميم بناءً على:</p>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">توجهات المخطط الموجه الذي أوصى بوضع تصميم تهيئة قطاعي على مستوى تاورطة؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">إحداث نواة حضرية تخفف الضغط عن مدينة الداخلة وتشكل فضاء للراحة والاستجمام.</span>
                  </div>
                </div>
                <p class="text-base font-medium leading-relaxed italic opacity-90 pt-6 border-t border-slate-200">
                  تمت المصادقة ونشره في الجريدة الرسمية عدد 2663 بتاريخ 20 رجب 1435 (20 ماي 2014).
                </p>
              </div>
              <div class="relative rounded-3xl overflow-hidden shadow-2xl mt-12">
                <img src="/images/pa_tawarta.jpg" alt="PA Tawarta" class="w-full h-auto object-cover" />
              </div>
            </div>
          </section>

          <section id="pdar" class="space-y-12 scroll-mt-20">
            <div class="flex items-center gap-4 border-r-8 border-primary pr-6">
              <h2 class="text-4xl font-black text-primary tracking-tight">تصاميم التنمية (P.D.A.R)</h2>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">مخطط تنمية مركز بئر انزران (P.D.A.R)</h3>
                <p class="text-lg leading-relaxed font-medium">
                  يغطي هذا المخطط مساحة 250 هكتاراً ويهدف إلى:
                </p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">تطوير قدرات المركز لجذب السكان والمستثمرين؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">تزويد المنطقة برصيد عقاري يشجع الاستثمارات العمومية؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">خلق تكامل وظيفي مع قرية الصيد إيموتلان؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">تشجيع استقرار الصيادين بخلق بنيات الاستقبال.</span>
                  </div>
                </div>
                <div class="pt-6 border-t border-slate-200">
                  <p class="text-lg font-bold text-primary mb-4">يخصص مخطط التنمية:</p>
                  <div class="flex flex-wrap gap-6">
                    <div class="flex items-center gap-2">
                      <span class="text-primary font-black">72ha</span>
                      <span class="text-sm font-medium">للسكن</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-primary font-black">09ha</span>
                      <span class="text-sm font-medium">للتجهيزات</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <span class="text-primary font-black">08ha</span>
                      <span class="text-sm font-medium">للأنشطة</span>
                    </div>
                  </div>
                </div>
                <p class="text-base italic font-medium opacity-90 pt-6 border-t border-slate-200">
                  تمت المصادقة ونشره في الجريدة الرسمية عدد 6347 بتاريخ 30 مارس 2015.
                </p>
              </div>
              <div class="relative rounded-3xl overflow-hidden shadow-2xl mt-12">
                <img src="/images/pdar_bir_anzarane.jpg" alt="PDAR Bir Anzarane" class="w-full h-auto object-cover" />
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">مخطط تنمية مركز إمليلي (P.D.A.R)</h3>
                <p class="text-lg leading-relaxed font-medium">يغطي هذا التصميم مساحة 145 هكتاراً ويهدف إلى:</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">إقامة توازن بين المركز وقرية الصيد لبويردة؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">تعزيز الوظيفة المركزية للمركز على صعيد الجماعة؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">توجيه وضبط التوسع العمراني للمركز؛</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">زيادة الطاقة الاستيعابية لمواجهة التيارات الهجرية.</span>
                  </div>
                </div>
                <p class="text-base italic font-medium opacity-90 pt-6 border-t border-slate-200">
                  تمت المصادقة ونشره في الجريدة الرسمية عدد 6347 بتاريخ 30 مارس 2015.
                </p>
              </div>
              <div class="relative rounded-3xl overflow-hidden shadow-2xl mt-12">
                <img src="/images/pdar_imlili.jpg" alt="PDAR Imlili" class="w-full h-auto object-cover" />
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">مخططات تنمية قرى الصيد (نتيرفت، عين بيضا والمهيريز)</h3>
                <p class="text-lg leading-relaxed font-medium">
                  أطلقت الوكالة الحضرية ثلاثة مخططات لتنمية قرى الصيد بهدف ضمان تنمية عادلة ومتناغمة لهذه القرى.
                </p>
                <div class="space-y-6">
                  <div class="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                    <div class="flex items-center gap-3 border-r-4 border-primary pr-4">
                      <h4 class="text-xl font-bold text-primary">مخطط تنمية قرية نتيرفت (N'TIREFT)</h4>
                    </div>
                    <p class="text-sm leading-relaxed font-medium">تم اختيار متغير من اثنين في 30 دجنبر 2014 مع التأكيد على توجيه التوسع نحو الجنوب.</p>
                  </div>
                  <div class="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                    <div class="flex items-center gap-3 border-r-4 border-primary pr-4">
                      <h4 class="text-xl font-bold text-primary">مخطط تنمية قرية عين بيضا (AIN BIDA)</h4>
                    </div>
                    <p class="text-sm leading-relaxed font-medium">لا تزال الدراسة في مرحلتها الأولى بمقياس 1/5000.</p>
                  </div>
                  <div class="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                    <div class="flex items-center gap-3 border-r-4 border-primary pr-4">
                      <h4 class="text-xl font-bold text-primary">مخطط تنمية قرية المهيريز (LAMHIRIZ)</h4>
                    </div>
                    <p class="text-sm leading-relaxed font-medium">تم فسخ العقد مع مكتب الدراسات نظراً لعدم احترام بنود دفتر التحملات.</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">مخطط تنمية قريتي الصيد إيموتلان ولابويردة</h3>
                <p class="text-lg leading-relaxed font-medium">
                  أطلقت الوكالة الحضرية في 2014 دراسة لإعداد مخططي تنمية قريتي إيموتلان ولابويردة لمواصلة تغطية المراكز الصاعدة.
                </p>
                <div class="p-4 rounded-xl bg-white border border-slate-100">
                  <p class="text-sm italic font-medium opacity-90">
                    تم تعيين مكتب الدراسات الفائز بالصفقة في دجنبر 2014 عقب طلب العروض.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      ` : `
        <div class="space-y-24 text-slate-700">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <a href="#sdau" class="p-6 rounded-2xl bg-secondary text-white shadow-xl flex flex-col items-center text-center gap-2">
              <span class="font-bold">Les S.D.A.U</span>
            </a>
            <a href="#pa" class="p-6 rounded-2xl bg-primary text-white shadow-xl flex flex-col items-center text-center gap-2">
              <span class="font-bold">Plans d'Aménagements</span>
            </a>
            <a href="#pdar" class="p-6 rounded-2xl bg-primary text-white shadow-xl flex flex-col items-center text-center gap-2">
              <span class="font-bold">Les P.D.A.R</span>
            </a>
          </div>

          <section id="sdau" class="space-y-12 scroll-mt-20">
            <div class="flex items-center gap-4 border-l-8 border-primary pl-6">
              <h2 class="text-4xl font-black text-primary tracking-tight uppercase">Les S.D.A.U</h2>
            </div>
            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Le Schéma Directeur d'Aménagement Urbain de la Baie d'Oued Eddahab</h3>
                <p class="text-lg leading-relaxed font-medium">
                  Le SDAU de la Baie d'Oued Eddahab fixe les orientations stratégiques de développement et d'aménagement urbain à l'horizon 2030, couvrant le périmètre urbain de Dakhla, l'ensemble de la péninsule et les rivages de la baie (environ 400km²).
                </p>
              </div>
              <div class="space-y-6">
                <p class="text-xl font-bold text-primary">La mise en œuvre du S.D.A.U se traduit par :</p>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-4">
                    <span class="mt-1.5 w-2.5 h-2.5 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-base">Ouvrir à l'urbanisation de nouveaux secteurs pour répondre aux besoins de la croissance</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-4">
                    <span class="mt-1.5 w-2.5 h-2.5 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-base">Faciliter et orienter l'investissement dans les secteurs productifs, notamment la pêche, le tourisme et l'agriculture</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-4">
                    <span class="mt-1.5 w-2.5 h-2.5 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-base">Préserver l'environnement de la Baie d'Oued Eddahab.</span>
                  </div>
                </div>
              </div>
              <p class="text-base italic font-medium opacity-80 pt-6 border-t border-slate-200">
                L'année 2015 a été marquée par l'homologation du SDAU, publiée au BO N° 6409 du 02/11/2015, par le décret N° 2.15.230 du 16 Octobre 2015.
              </p>
              <div class="relative rounded-3xl overflow-hidden shadow-2xl mt-12">
                <img src="/images/SDAU.jpg" alt="SDAU" class="w-full h-auto object-cover" />
              </div>
            </div>
          </section>

          <section id="pa" class="space-y-12 scroll-mt-20">
            <div class="flex items-center gap-4 border-l-8 border-primary pl-6">
              <h2 class="text-4xl font-black text-primary tracking-tight uppercase">Les Plans d'Aménagements</h2>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Le Plan d'Aménagement de la ville de Dakhla</h3>
                <p class="text-lg leading-relaxed font-medium">L'Agence Urbaine Oued Eddahab Aousserd a lancé la mise à jour et le suivi du plan d'aménagement en privilégiant une vision globale et durable :</p>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">Augmenter l'attractivité de la ville</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">Doter la ville de plusieurs centralités</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">Créer l'homogénéité esthétique</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">Renforcer les articulations sociales</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">Allier densité et perspectives</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-center gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0"></span>
                    <span class="font-medium text-sm">Urbanisme identitaire et durable</span>
                  </div>
                </div>
              </div>
              <p class="text-base font-medium leading-relaxed italic opacity-90 pt-6 border-t border-slate-200">
                Le plan d'aménagement a été élaboré à l'échelle 1/2000ème et instruit par une commission technique le 26/06/2014.
              </p>
              <div class="relative rounded-3xl overflow-hidden shadow-2xl mt-12">
                <img src="/images/pa_dakhla.jpg" alt="PA Dakhla" class="w-full h-auto object-cover" />
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Le Plan d'Aménagement de la Zone touristique entre le PK26 et le PK36</h3>
                <p class="text-lg leading-relaxed font-medium">
                  La zone d'étude (6322ha) est dédiée au tourisme sportif et balnéaire selon le S.D.A.U. Le plan veillera à :
                </p>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">La mise en œuvre des options et orientations du S.D.A.U</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">La maitrise du processus d'urbanisation au niveau de la zone</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">La définition des règles d'utilisation du sol et les aménagements à prévoir.</span>
                  </div>
                </div>
              </div>
              <p class="text-base font-medium leading-relaxed italic opacity-90 pt-6 border-t border-slate-200">
                Les variantes ont été examinées lors d'une réunion présidée par Monsieur le Wali le 30 Déc. 2014.
              </p>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Le Plan d'Aménagement du Centre d'Aousserd</h3>
                <p class="text-lg leading-relaxed font-medium">
                  L'actualisation du plan d'aménagement du centre d'Aousserd (homologué en 2001) vise à valoriser les potentialités du centre en prenant en compte ses spécificités locales, naturelles, historiques et culturelles.
                </p>
                <p class="text-lg leading-relaxed font-medium">
                  Les contraintes naturelles (inondations, tempêtes de sable, pénurie d'eau) seront maitrisées à travers des programmes opérationnels sur le court, moyen et long terme.
                </p>
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Le PA de la rive Est de la Baie d'Oued Eddahab et l'actualisation du PA d'AL ARGOUB</h3>
                <p class="text-lg leading-relaxed font-medium">
                  L'Agence Urbaine a lancé en 2014 une étude du PA de la Rive Est (5500 Ha) et l'actualisation du PA d'Al Argoub (530 ha).
                </p>
                <p class="text-xl font-bold text-primary">Principaux objectifs :</p>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Poursuivre la mise en œuvre des orientations majeures du SDAU</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Conforter les potentialités touristiques et paysagères de la côte</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Préserver les qualités environnementales de la baie.</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Plan d'aménagement du centre de Bir Guandouz</h3>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Sa localisation sur la RN1 et sa proximité avec la Mauritanie présentent des potentialités indéniables pour son développement.</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Ce document est homologué par décret n°2.10.377 du 6 septembre 2010.</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Le Plan d'Aménagement du Centre de Tawarta</h3>
                <p class="text-lg leading-relaxed font-medium">
                  Le PA du centre périphérique de TAWARTA est le fruit des efforts de l'Agence Urbaine et ses partenaires locaux pour asseoir un cadre juridique d'encadrement du développement urbanistique.
                </p>
                <p class="text-xl font-bold text-primary">Élaboré en se basant sur :</p>
                <div class="grid grid-cols-1 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Les orientations du S.D.A.U préconisant un plan d'aménagement sectoriel à Tawarta</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">La création d'un noyau urbain pouvant diminuer la pression sur la ville de Dakhla.</span>
                  </div>
                </div>
                <p class="text-base font-medium leading-relaxed italic opacity-90 pt-6 border-t border-slate-200">
                  Homologué et publié au bulletin officiel n°2663 du 20 rejeb 1435 (20 mai 2014).
                </p>
              </div>
              <div class="relative rounded-3xl overflow-hidden shadow-2xl mt-12">
                <img src="/images/pa_tawarta.jpg" alt="PA Tawarta" class="w-full h-auto object-cover" />
              </div>
            </div>
          </section>

          <section id="pdar" class="space-y-12 scroll-mt-20">
            <div class="flex items-center gap-4 border-l-8 border-primary pl-6">
              <h2 class="text-4xl font-black text-primary tracking-tight uppercase">Les P.D.A.R</h2>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Le P.D.A.R du centre de Bir Anzarane</h3>
                <p class="text-lg leading-relaxed font-medium">Ce document couvre environ 250 Ha et vise notamment à :</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Développer les capacités du centre pour attirer population et investisseurs</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Doter la région d'une assiette foncière favorisant les investissements publics</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Créer une complémentarité avec le village de pêche d'Imoutlane</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Encourager la fixation des marins pêcheurs</span>
                  </div>
                </div>
                <div class="pt-6 border-t border-slate-200">
                  <p class="text-lg font-bold text-primary mb-4">Le plan de développement réserve :</p>
                  <div class="flex flex-wrap gap-8">
                    <div class="flex items-center gap-3">
                      <span class="text-2xl font-black text-primary">72ha</span>
                      <span class="text-sm font-bold opacity-70">HABITATIONS</span>
                    </div>
                    <div class="flex items-center gap-3">
                      <span class="text-2xl font-black text-primary">09ha</span>
                      <span class="text-sm font-bold opacity-70">ÉQUIPEMENTS</span>
                    </div>
                    <div class="flex items-center gap-3">
                      <span class="text-2xl font-black text-primary">08ha</span>
                      <span class="text-sm font-bold opacity-70">ACTIVITÉS</span>
                    </div>
                  </div>
                </div>
                <p class="text-base font-medium leading-relaxed italic opacity-90 pt-6 border-t border-slate-200">
                  Homologué et publié au BO N°6347 du 30 Mars 2015.
                </p>
              </div>
              <div class="relative rounded-3xl overflow-hidden shadow-2xl mt-12">
                <img src="/images/pdar_bir_anzarane.jpg" alt="PDAR Bir Anzarane" class="w-full h-auto object-cover" />
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Le P.D.A.R du centre d'IMLILI</h3>
                <p class="text-lg leading-relaxed font-medium">Ce document couvre environ 145 ha et vise notamment à :</p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Établir un équilibre entre le centre et le village de pêcheurs Labouirda</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Renforcer la fonction centrale du centre à l'échelle communale</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Orienter et maîtriser l'extension urbaine du centre</span>
                  </div>
                  <div class="p-4 rounded-xl bg-white border border-slate-100 flex items-start gap-3">
                    <span class="w-2 h-2 rounded-full bg-secondary shrink-0 mt-1.5"></span>
                    <span class="font-medium text-sm">Augmenter la capacité d'accueil pour faire face aux flux migratoires.</span>
                  </div>
                </div>
                <p class="text-base font-medium leading-relaxed italic opacity-90 pt-6 border-t border-slate-200">
                  Homologué et publié au BO N°6347 du 30 Mars 2015.
                </p>
              </div>
              <div class="relative rounded-3xl overflow-hidden shadow-2xl mt-12">
                <img src="/images/pdar_imlili.jpg" alt="PDAR Imlili" class="w-full h-auto object-cover" />
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Les P.D.A.R des villages de Pêche de N'TIREFT, d'Ain Bida et de Lamhiriz</h3>
                <p class="text-lg leading-relaxed font-medium">
                  L'A.U.O.E.A a initié l'élaboration de trois PDAR afin d'assurer un développement équitable et harmonieux de ces villages de pêche.
                </p>
                <div class="space-y-6">
                  <div class="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                    <div class="flex items-center gap-3 border-l-4 border-primary pl-4">
                      <h4 class="text-xl font-bold text-primary">Pour le PDAR de N'TIREFT</h4>
                    </div>
                    <p class="text-sm leading-relaxed font-medium">Une variante a été choisie le 30 Déc. 2014, avec accent sur l'orientation du développement urbain vers le sud.</p>
                  </div>
                  <div class="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                    <div class="flex items-center gap-3 border-l-4 border-primary pl-4">
                      <h4 class="text-xl font-bold text-primary">Pour le PDAR d'AIN BIDA</h4>
                    </div>
                    <p class="text-sm leading-relaxed font-medium">Cette étude reste en sa première phase à l'échelle 1/5000ème.</p>
                  </div>
                  <div class="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
                    <div class="flex items-center gap-3 border-l-4 border-primary pl-4">
                      <h4 class="text-xl font-bold text-primary">Pour le PDAR de LAMHIRIZ</h4>
                    </div>
                    <p class="text-sm leading-relaxed font-medium">Le contrat a été résilié avec le BET vu le non-respect des clauses du CPS.</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="bg-slate-50 p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl space-y-10">
              <div class="space-y-6">
                <h3 class="text-2xl font-bold text-primary">Plan de développement des villages de pêche d'Imoutlane et Labouirda</h3>
                <p class="text-lg leading-relaxed font-medium">
                  L'AUOEA a lancé en 2014 une étude pour les plans de développement d'Imoutlane et Labouirda afin de poursuivre la couverture des centres émergents et diminuer la pression sur la ville de Dakhla.
                </p>
                <div class="p-4 rounded-xl bg-white border border-slate-100">
                  <p class="text-sm italic font-medium opacity-90">
                    Le BET adjudicataire a été désigné en Décembre 2014 suite à l'appel d'offre lancé par l'AUOEA.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      `}
    />
  );
}