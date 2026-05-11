import { cookies } from "next/headers";
import ContentPage from "@/components/ContentPage";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
  title: "Assistance technique - Agence Urbaine de Dakhla",
  description: "Assistance technique et structurale de l'Agence Urbaine de Dakhla",
};

export default async function AssistancePage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations['fr'][key] || key;
  };

  return (
    <ContentPage
      title={t("gest_assistance")}
      subtitle={t("gest_assistance_desc")}
      fallbackContent={language === 'ar' ? `
        <div class="space-y-8 text-slate-700">
          <div class="space-y-6">
            <h2 class="text-2xl font-bold text-slate-900 border-r-4 border-primary pr-4">المساعدة التقنية والمعمارية</h2>
            <p class="text-base leading-relaxed font-medium">
              تلعب الوكالة الحضرية لوادي الذهب-أوسرد دوراً أساسياً في تحسين المشهد الحضري والمعماري للمنطقة، وذلك من خلال الخدمات المقدمة لمختلف شركائها المحليين، في إطار المواكبة التقنية والمعمارية.
            </p>
            <p class="text-base leading-relaxed font-medium">
              وفي هذا الصدد، وبناءً على طلب السيد والي جهة الداخلة-وادي الذهب، اقترحت الوكالة الحضرية عدة تهيئات تهدف إلى تحسين المشهد الحضري لمدينة الداخلة.
            </p>

            <div class="bg-white/60 p-6 rounded-2xl border border-primary/20 shadow-sm">
              <h3 class="text-xl font-bold text-slate-900 mb-3">1- مقترح التهيئة الطبيعية لساحة الحسن الثاني:</h3>
              <p class="text-base leading-relaxed font-medium">
                بجوار المحورين الهيكليين للمدينة (شارع الحسن الثاني وشارع الولاء) والمعالم الكبرى لمدينة الداخلة (الكنيسة الكاثوليكية، ولاية وادي الذهب وطوارة، وفندق صحراء ريجنسي الكبير)، تلعب ساحة الحسن الثاني دور الساحة المركزية للمدينة.
              </p>
              <p class="text-sm leading-relaxed mt-3 italic font-medium text-slate-500">
                وهذا ما يبرر تماماً اقتراح إعادة تهيئة هذه الساحة للمساهمة في تحسين المشهد الحضري للمدينة.
              </p>
            </div>
          </div>

          <div class="flex flex-col gap-6 mt-8 max-w-2xl mx-auto">
            <div class="relative group w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
              <img src="/images/pl_hassan2_vue1.jpg" alt="Aménagement Place Hassan II" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            </div>
            <div class="relative group w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
              <img src="/images/pl_hassan2_vue2.jpg" alt="Aménagement Place Hassan II" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            </div>
            <div class="flex flex-col items-center max-w-md mx-auto w-full">
              <div class="relative group w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                <img src="/images/pl_hassan2_masse.jpg" alt="Plan de masse Place Hassan II" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <p class="text-xs text-center italic text-slate-500 mt-2 font-medium">مقترح تهيئة ساحة الحسن الثاني</p>
            </div>
          </div>

          <!-- Section 2 -->
          <div class="space-y-6 mt-12">
            <div class="bg-white/60 p-6 rounded-2xl border border-primary/20 shadow-sm">
              <h3 class="text-xl font-bold text-slate-900 mb-3">2- مقترح التهيئة الطبيعية للحديقة المقابلة لفندق صحراء ريجنسي:</h3>
              <p class="text-base leading-relaxed font-medium">
                وبالمثل، كانت الساحة المقابلة لفندق صحراء ريجنسي موضوع مقترح للتهيئة الطبيعية من طرف الوكالة الحضرية لضمان استمرارية تثمين التهيئة المذكورة أعلاه لساحة الحسن الثاني. علاوة على ذلك، اعتمد تصور التهيئة على إحداث فضاء جديد للترفيه والاستجمام لمواكبة الانتعاش العمراني الذي تعرفه مدينة الداخلة في السنوات الأخيرة.
              </p>
            </div>
            
            <div class="flex flex-col items-center max-w-md mx-auto w-full">
              <div class="relative group w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                <img src="/images/jardin_regency.jpg" alt="Aménagement Jardin Regency" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <p class="text-xs text-center italic text-slate-500 mt-2 font-medium">مقترح التهيئة الطبيعية للحديقة المقابلة لفندق صحراء ريجنسي</p>
            </div>
          </div>

          <!-- Section 3 -->
          <div class="space-y-6 mt-12">
            <div class="bg-white/60 p-6 rounded-2xl border border-primary/20 shadow-sm">
              <h3 class="text-xl font-bold text-slate-900 mb-3">3- مقترح إعادة تأهيل ومعالجة سور المطار على طول شارع الحسن الثاني:</h3>
              <p class="text-base leading-relaxed font-medium">
                الغرض من هذا المقترح هو دمج سور المطار في المشهد الحضري للمدينة، مع إضافة لمسة جمالية للمحاور الرئيسية للمدينة مستوحاة من العمارة الأندلسية التي لا تزال تميز الأحياء المركزية لمدينة الداخلة المقابلة لهذا السور. بالإضافة إلى الجانب الجمالي لهذه التهيئة، فإن غرس الغطاء النباتي ووضع أعمدة الإنارة على طول السور سيخلق فضاءً للنزهة للأحياء المجاورة.
              </p>
            </div>
            
            <div class="flex flex-col items-center max-w-2xl mx-auto w-full">
              <div class="relative group w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                <img src="/images/mure_cloture.jpg" alt="Mur de l'aéroport" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <p class="text-xs text-center italic text-slate-500 mt-2 font-medium">مقترح إعادة تأهيل ومعالجة سور المطار على طول شارع الحسن الثاني</p>
            </div>
          </div>

          <!-- Section 4 -->
          <div class="space-y-6 mt-12">
            <div class="bg-white/60 p-6 rounded-2xl border border-primary/20 shadow-sm">
              <h3 class="text-xl font-bold text-slate-900 mb-3">4- مقترح التهيئة الطبيعية للمدخل الرئيسي لمقر إقامة السيد الوالي:</h3>
              <p class="text-base leading-relaxed font-medium">
                لكونه رمزاً إدارياً وجمالياً في آن واحد، كان مقر إقامة السيد الوالي موضوعاً لمقترح يهدف إلى إعادة تأهيل مدخله الرئيسي. وتكتسي هذه الساحة أيضاً أهمية كبيرة نظراً لموقعها الاستراتيجي على طول المحور الكبير "الولاء"، وقربها من مطار الداخلة الدولي.
              </p>
            </div>
            
            <div class="flex flex-col gap-6 mt-8 max-w-2xl mx-auto">
              <div class="relative group w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                <img src="/images/entree_wali-1.jpg" alt="Entrée Résidence Wali 1" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <div class="relative group w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                <img src="/images/entree_wali-2.jpg" alt="Entrée Résidence Wali 2" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <div class="flex flex-col items-center max-w-md mx-auto w-full">
                <div class="relative group w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                  <img src="/images/residence_wal1i.jpg" alt="Résidence Wali" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                </div>
                <p class="text-xs text-center italic text-slate-500 mt-2 font-medium">مقترح التهيئة الطبيعية للمدخل الرئيسي لمقر إقامة السيد والي جهة الداخلة-وادي الذهب</p>
              </div>
            </div>
          </div>
        </div>
      ` : `
        <div class="space-y-8 text-slate-700">
          <div class="space-y-6">
            <h2 class="text-2xl font-bold text-slate-900 border-l-4 border-primary pl-4">Assistance technique et architecturale</h2>
            <p class="text-base leading-relaxed font-medium">
              L'Agence Urbaine d’Oued Eddahab-Aousserd joue un rôle primordial dans l'amélioration du paysage urbain et architectural de la région, et ce à travers les services fournis à ses différents partenaires locaux, dans le cadre de l'accompagnement technique et architectural.
            </p>
            <p class="text-base leading-relaxed font-medium">
              A ce sujet, et suite à la demande de Monsieur le Wali de la région de Dakhla-Oued Eddahab, l’Agence Urbaine a proposé plusieurs aménagements visant l’amélioration du paysage urbain de la ville de DAKHLA.
            </p>

            <div class="bg-white/60 p-6 rounded-2xl border border-primary/20 shadow-sm">
              <h3 class="text-xl font-bold text-slate-900 mb-3">1- La proposition de l’aménagement paysager de la place Hassan-II :</h3>
              <p class="text-base leading-relaxed font-medium">
                Adjacente aux deux axes structurants de la ville (Avenue Hassan II et Avenue Al Walae) et des grands lieux emblématiques de Dakhla (l’Eglise Catholique, la Wilaya d’Oued Eddahab Lagouira, et le grand hôtel Sahara Regency), la place Hassan II joue le rôle de la place centrale de la ville.
              </p>
              <p class="text-sm leading-relaxed mt-3 italic font-medium text-slate-500">
                C’est ce qui justifie amplement la proposition d’un réaménagement de cette place pour contribuer à l’amélioration du paysage urbain de la ville.
              </p>
            </div>
          </div>

          <div class="flex flex-col gap-6 mt-8 max-w-2xl mx-auto">
            <div class="group relative w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
              <img src="/images/pl_hassan2_vue1.jpg" alt="Aménagement Place Hassan II" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            </div>
            <div class="group relative w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
              <img src="/images/pl_hassan2_vue2.jpg" alt="Aménagement Place Hassan II" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
            </div>
            <div class="flex flex-col items-center max-w-md mx-auto w-full">
              <div class="group relative w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                <img src="/images/pl_hassan2_masse.jpg" alt="Plan de masse Place Hassan II" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <p class="text-xs text-center italic text-slate-500 mt-2 font-medium">Proposition de l’aménagement de la place Hassan II</p>
            </div>
          </div>

          <!-- Section 2 -->
          <div class="space-y-6 mt-12">
            <div class="bg-white/60 p-6 rounded-2xl border border-primary/20 shadow-sm">
              <h3 class="text-xl font-bold text-slate-900 mb-3">2- La proposition de l’aménagement paysager du jardin devant l’hôtel Sahara Regency :</h3>
              <p class="text-base leading-relaxed font-medium">
                De même, la place de l’hôtel Sahara Regency a fait l’objet d’une proposition d’aménagement paysager par l'Agence Urbaine pour assurer la continuité de la mise en valeur de l’aménagement précité de la place Hassan II. Par ailleurs, la conception d’aménagement s’est basée sur la création d’un nouvel espace de loisirs et de détente pour accompagner la relance urbanistique que connait la ville de Dakhla ces dernières années.
              </p>
            </div>
            
            <div class="flex flex-col items-center max-w-md mx-auto w-full">
              <div class="group relative w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                <img src="/images/jardin_regency.jpg" alt="Aménagement Jardin Regency" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <p class="text-xs text-center italic text-slate-500 mt-2 font-medium">La proposition de l’aménagement paysager du jardin devant l’hôtel Sahara Regency</p>
            </div>
          </div>

          <!-- Section 3 -->
          <div class="space-y-6 mt-12">
            <div class="bg-white/60 p-6 rounded-2xl border border-primary/20 shadow-sm">
              <h3 class="text-xl font-bold text-slate-900 mb-3">3- La Proposition de requalification et de traitement du mur de l’aéroport longeant l'avenue Hassan II :</h3>
              <p class="text-base leading-relaxed font-medium">
                Le but de cette proposition est d’intégrer le mur de clôture de l’aéroport dans le paysage urbain de la ville, tout en ajoutant une touche esthétique aux axes principaux de la ville en s’inspirant de l’architecture andalouse marquant encore les quartiers centraux de la ville de Dakhla faisant face à ce mur. Au delà de l’aspect esthétique de cet aménagement, l’implantation de la végétation et des lampadaires le long du mur créera un espace de flânerie pour les quartiers riverains.
              </p>
            </div>
            
            <div class="flex flex-col items-center max-w-2xl mx-auto w-full">
              <div class="group relative w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                <img src="/images/mure_cloture.jpg" alt="Mur de l'aéroport" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <p class="text-xs text-center italic text-slate-500 mt-2 font-medium">Proposition de requalification et de traitement du mur de l’Aéroport longeant l'avenue Hassan-II</p>
            </div>
          </div>

          <!-- Section 4 -->
          <div class="space-y-6 mt-12">
            <div class="bg-white/60 p-6 rounded-2xl border border-primary/20 shadow-sm">
              <h3 class="text-xl font-bold text-slate-900 mb-3">4- La proposition de l’aménagement paysager de l'entrée principale de la résidence de Monsieur le wali :</h3>
              <p class="text-base leading-relaxed font-medium">
                Étant un emblème à la fois administratif et esthétique, la résidence de Monsieur le Wali a fait l’objet d’une proposition visant la requalification de son entrée principale. Cette place a aussi une grande importance vu sa position stratégique le long du grand axe al Walae, et sa proximité de l’aéroport international de Dakhla.
              </p>
            </div>
            
            <div class="flex flex-col gap-6 mt-8 max-w-2xl mx-auto">
              <div class="group relative w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                <img src="/images/entree_wali-1.jpg" alt="Entrée Résidence Wali 1" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <div class="group relative w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                <img src="/images/entree_wali-2.jpg" alt="Entrée Résidence Wali 2" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
              </div>
              <div class="flex flex-col items-center max-w-md mx-auto w-full">
                <div class="group relative w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-500">
                  <img src="/images/residence_wal1i.jpg" alt="Résidence Wali" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" />
                </div>
                <p class="text-xs text-center italic text-slate-500 mt-2 font-medium">La proposition de l’aménagement paysager de l'entrée principale de la résidence de Monsieur le Wali de la région de Dakhla-Oued Eddahab</p>
              </div>
            </div>
          </div>
        </div>
      `}
    />
  );
}
