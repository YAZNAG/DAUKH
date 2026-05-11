import { cookies } from "next/headers";
import ContentPage from "@/components/ContentPage";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
  title: "Contrôle de chantier - Agence Urbaine de Dakhla",
  description: "Suivi et contrôle des chantiers de construction",
};

export default async function ControlePage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations['fr'][key] || key;
  };

  const isAr = language === 'ar';

  return (
    <ContentPage
      title={t("gest_controle")}
      subtitle={t("gest_controle_desc")}
      fallbackContent={isAr ? `
        <div class="space-y-12 text-slate-700">
          <!-- Main Context Card -->
          <div class="bg-white/60 p-8 rounded-3xl border border-primary/20 shadow-lg backdrop-blur-sm space-y-8">
            <div class="space-y-4">
              <h2 class="text-2xl font-bold text-slate-900 border-r-4 border-primary pr-5">مراقبة أوراش البناء المفتوحة</h2>
              <p class="text-lg leading-relaxed font-medium">
                تلعب الوكالة الحضرية لوادي الذهب-أوسرد، بالتعاون مع شركائها المحليين، دوراً هاماً في مراقبة أوراش البناء المفتوحة في دائرة اختصاصها الترابي، وذلك وفقاً للنصوص القانونية المنظمة لهذا المجال، وهي:
              </p>
            </div>

            <div class="space-y-4">
              <div class="p-4 rounded-xl bg-white/40 border border-slate-100 flex items-start gap-4 hover:shadow-md transition-all group">
                <span class="mt-1 w-2.5 h-2.5 rounded-full bg-primary shrink-0 group-hover:scale-125 transition-transform"></span>
                <span class="font-medium text-base">القانون رقم 12-90 المتعلق بالتعمير؛</span>
              </div>
              <div class="p-4 rounded-xl bg-white/40 border border-slate-100 flex items-start gap-4 hover:shadow-md transition-all group">
                <span class="mt-1 w-2.5 h-2.5 rounded-full bg-primary shrink-0 group-hover:scale-125 transition-transform"></span>
                <span class="font-medium text-base">القانون رقم 25-90 المتعلق بالتجزئات العقارية والمجموعات السكنية وتقسيم العقارات؛</span>
              </div>
              <div class="p-4 rounded-xl bg-white/40 border border-slate-100 flex items-start gap-4 hover:shadow-md transition-all group">
                <span class="mt-1 w-2.5 h-2.5 rounded-full bg-primary shrink-0 group-hover:scale-125 transition-transform"></span>
                <span class="font-medium text-base">الدورية رقم 2259-1257 المتعلقة بتفعيل أدوات المراقبة وزجر المخالفات في مجال التعمير؛</span>
              </div>
              <div class="p-4 rounded-xl bg-white/40 border border-slate-100 flex items-start gap-4 hover:shadow-md transition-all group">
                <span class="mt-1 w-2.5 h-2.5 rounded-full bg-primary shrink-0 group-hover:scale-125 transition-transform"></span>
                <span class="font-medium text-base">الدورية المشتركة رقم 2911 من أجل تفعيل المقتضيات القانونية المتعلقة بمراقبة التعمير والبناء.</span>
              </div>
            </div>

            <div class="pt-6 border-t border-slate-100">
              <p class="text-lg leading-relaxed font-medium">
                أسفرت زيارات مراقبة أوراش البناء عن تسجيل 408 مخالفة خلال سنة 2015.
              </p>
            </div>
          </div>

          <!-- Statistics Section -->
          <div class="space-y-8">
            <h3 class="text-xl font-bold text-slate-800 flex items-center gap-3">
              إحصائيات المخالفات حسب الشهور (2015)
            </h3>
            
            <div class="overflow-hidden rounded-3xl border border-slate-200 shadow-2xl bg-white/80 backdrop-blur-md">
              <div class="overflow-x-auto">
                <table class="w-full text-right border-collapse">
                  <thead>
                    <tr class="bg-primary text-white">
                      <th class="p-5 font-bold border-l border-white/10 text-center bg-primary/95">الشهر</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">يناير</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">فبراير</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">مارس</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">أبريل</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">ماي</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">يونيو</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">يوليوز</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">غشت</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">شتنبر</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">أكتوبر</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">نونبر</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">دجنبر</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    <tr class="hover:bg-primary/10 transition-colors">
                      <td class="p-5 font-bold text-slate-900 bg-slate-50 border-l border-slate-200 text-center">عدد المخالفات</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">63</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">27</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">33</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">18</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">32</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">34</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">25</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">41</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">43</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">19</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">43</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">30</td>
                    </tr>
                    <tr class="bg-primary/5 border-t-2 border-primary/10">
                      <td class="p-6 font-bold text-slate-900 bg-primary/10 border-l border-slate-200 text-center text-lg">المجموع كلي</td>
                      <td colspan="12" class="p-6 text-center text-4xl font-black text-primary tracking-widest drop-shadow-sm">408</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      ` : `
        <div class="space-y-12 text-slate-700">
          <!-- Main Context Card -->
          <div class="bg-white/60 p-8 rounded-3xl border border-primary/20 shadow-lg backdrop-blur-sm space-y-8">
            <div class="space-y-4">
              <h2 class="text-2xl font-bold text-slate-900 border-l-4 border-primary pl-5">Le contrôle des chantiers de construction ouverts</h2>
              <p class="text-lg leading-relaxed font-medium">
                L’Agence Urbaine d’Oued Eddahab Aousserd en collaboration with ses partenaires locaux, joue un rôle important dans le contrôle des chantiers de construction ouverts dans son ressort territorial et ce, conformément aux textes juridiques régissant ce domaine à savoir :
              </p>
            </div>

            <div class="space-y-4">
              <div class="p-4 rounded-xl bg-white/40 border border-slate-100 flex items-start gap-4 hover:shadow-md transition-all group">
                <span class="mt-1 w-2.5 h-2.5 rounded-full bg-primary shrink-0 group-hover:scale-125 transition-transform"></span>
                <span class="font-medium text-base">La loi 12-90 relative à l’urbanisme;</span>
              </div>
              <div class="p-4 rounded-xl bg-white/40 border border-slate-100 flex items-start gap-4 hover:shadow-md transition-all group">
                <span class="mt-1 w-2.5 h-2.5 rounded-full bg-primary shrink-0 group-hover:scale-125 transition-transform"></span>
                <span class="font-medium text-base">La loi 25-90 relative aux lotissements, groupes d’habitations et morcellements;</span>
              </div>
              <div class="p-4 rounded-xl bg-white/40 border border-slate-100 flex items-start gap-4 hover:shadow-md transition-all group">
                <span class="mt-1 w-2.5 h-2.5 rounded-full bg-primary shrink-0 group-hover:scale-125 transition-transform"></span>
                <span class="font-medium text-base">La circulaire N° 2259-1257 relative à la mise en œuvre des outils du contrôle et la sanction des infractions dans le domaine d’urbanisme;</span>
              </div>
              <div class="p-4 rounded-xl bg-white/40 border border-slate-100 flex items-start gap-4 hover:shadow-md transition-all group">
                <span class="mt-1 w-2.5 h-2.5 rounded-full bg-primary shrink-0 group-hover:scale-125 transition-transform"></span>
                <span class="font-medium text-base">La circulaire conjointe N° 2911 pour la mise en œuvre des dispositions juridiques relatives au contrôle d’urbanisme et de la construction.</span>
              </div>
            </div>

            <div class="pt-6 border-t border-slate-100">
              <p class="text-lg leading-relaxed font-medium">
                Les visites de contrôle des chantiers de construction ont soulevé 408 infractions durant l’année 2015.
              </p>
            </div>
          </div>

          <!-- Statistics Section -->
          <div class="space-y-8">
            <h3 class="text-xl font-bold text-slate-800 flex items-center gap-3">
              Statistiques des infractions par mois (2015)
            </h3>
            
            <div class="overflow-hidden rounded-3xl border border-slate-200 shadow-2xl bg-white/80 backdrop-blur-md">
              <div class="overflow-x-auto">
                <table class="w-full text-left border-collapse">
                  <thead>
                    <tr class="bg-primary text-white">
                      <th class="p-5 font-bold border-r border-white/10 text-center bg-primary/95">Mois</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Janvier</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Février</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Mars</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Avril</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Mai</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Juin</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Juillet</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Août</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Septembre</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Octobre</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Novembre</th>
                      <th class="p-4 text-center font-bold text-xs uppercase tracking-wider">Décembre</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    <tr class="hover:bg-primary/10 transition-colors">
                      <td class="p-5 font-bold text-slate-900 bg-slate-50 border-r border-slate-200 text-center">Nb des infractions</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">63</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">27</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">33</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">18</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">32</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">34</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">25</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">41</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">43</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">19</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">43</td>
                      <td class="p-4 text-center font-bold text-primary text-lg">30</td>
                    </tr>
                    <tr class="bg-primary/5 border-t-2 border-primary/10">
                      <td class="p-6 font-bold text-slate-900 bg-primary/10 border-r border-slate-200 text-center text-lg">Total</td>
                      <td colspan="12" class="p-6 text-center text-4xl font-black text-primary tracking-widest drop-shadow-sm">408</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      `}
    />
  );
}
