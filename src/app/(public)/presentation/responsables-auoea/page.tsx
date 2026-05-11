import ContentPage from "@/components/ContentPage";
import { cookies } from "next/headers";
import { translations } from "@/lib/translations";

export const metadata = {
  title: "Responsables - Agence Urbaine de Dakhla",
  description: "Les responsables de l'Agence Urbaine de Dakhla - Oued Eddahab",
};

export default async function ResponsablesPage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";
  const t = translations[language];

  return (
    <ContentPage
      title={t.pres_responsables}
      subtitle={t.pres_responsables_desc}
      fallbackContent={language === 'ar' ? `
        <div class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${[
              { name: "السيد عمر عبد الحي", role: "مدير الوكالة الحضرية للداخلة - وادي الذهب", gender: "male" },
              { name: "السيد نصري مبارك", role: "رئيس قسم الدراسات العقارية والطبوغرافيا", gender: "male" },
              { name: "السيد رميتي علي", role: "رئيس قسم الشؤون القانونية والتقنين", gender: "male" },
              { name: "السيد كريمي رشيد", role: "رئيس قسم التدبير الحضري", gender: "male" },
              { name: "السيد نجم منير", role: "رئيس قسم الدراسات", gender: "male" },
              { name: "السيد العروسي مصطفى", role: "رئيس مصلحة الميزانية والصفقات والتجهيز", gender: "male" },
              { name: "السيد أزواوي حمو", role: "رئيس مصلحة المراقبة", gender: "male" },
              { name: "السيدة الشرقاوي ربيعة", role: "رئيسة مصلحة التقنين والتوجيه", gender: "female" },
              { name: "السيدة حمدي غزلان", role: "رئيسة مصلحة الدراسات العقارية", gender: "female" },
              { name: "السيد شكري فيصل", role: "رئيس مصلحة الطبوغرافيا", gender: "male" },
              { name: "السيد السرغيني لكليلي نوفل", role: "رئيس مصلحة الموظفين والتكوين والتوثيق", gender: "male" },
              { name: "السيد الكودري الحسن", role: "رئيس مصلحة التعمير والهندسة المعمارية", gender: "male" },
              { name: "السيد أرهاربي جلال", role: "رئيس مصلحة الإعلاميات", gender: "male" },
              { name: "السيد أهل عبد القادر محمد", role: "رئيس مصلحة الشؤون القانونية", gender: "male" },
              { name: "السيد الفتواكي مراد", role: "رئيس مصلحة الدراسات العامة", gender: "male" }
            ].map(person => `
                <div class="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white shadow-sm border border-primary/10 transition-all hover:shadow-lg hover:border-primary/30 h-full">
                  <div class="relative w-24 h-24 flex-shrink-0 mb-2">
                    <img src="/images/photo_profil_${person.gender}_ar.png" alt="${person.name}" class="w-full h-full rounded-full object-cover border-4 border-primary/5 shadow-md" />
                    <div class="absolute inset-0 rounded-full ring-1 ring-black/5"></div>
                  </div>
                  
                  <div class="flex-1 space-y-3 text-center w-full">
                  <div class="flex flex-col items-center gap-1">
                    <h3 class="text-lg font-extrabold text-slate-900 leading-tight">${person.name}</h3>
                  </div>
                  
                  <div class="flex flex-col items-center">
                    <p class="text-primary font-bold text-xs uppercase tracking-wider mb-2">${person.role}</p>
                  </div>
                  
                  <div class="pt-2 border-t border-slate-50 space-y-2">
                    <div class="flex items-center justify-center gap-2">
                      <a href="mailto:agencedakhla@gmail.com" class="text-slate-500 hover:text-primary text-sm transition-colors">agencedakhla@gmail.com</a>
                    </div>
                  
                    <div class="flex items-center justify-center gap-2">
                      <span class="text-slate-400 text-sm font-medium" dir="ltr">0528-89-78-01</span>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : `
        <div class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${[
              { name: "M. AMOR Abdelhay", role: "Directeur de l'Agence Urbaine de Dakhla - Oued Eddahab", gender: "male" },
              { name: "M. NASRI Mbarek", role: "Chef de la Division des Etudes Foncières et de la Topographie", gender: "male" },
              { name: "M. REMITI Ali", role: "Chef de la Division des Affaires Juridiques et de la Réglementation", gender: "male" },
              { name: "M. KARIMI Rachid", role: "Chef de la Division de la Gestion Urbaine", gender: "male" },
              { name: "M. NAJEM Mounir", role: "Chef de la Division des Etudes", gender: "male" },
              { name: "M. EL ARROUSSI Mustapha", role: "Chef de Service du Budget, des Marchés et de l’Equipement", gender: "male" },
              { name: "M. AZOUAOUI Hammou", role: "Chef de Service du Contrôle", gender: "male" },
              { name: "Mme ECHARGAOUI Rabia", role: "Chef de Service de la Réglementation et de l’Orientation", gender: "female" },
              { name: "Mme HAMDI Rhizlane", role: "Chef de Service des Etudes Foncières", gender: "female" },
              { name: "M. CHOUKRI Faycal", role: "Chef de Service de la Topographie", gender: "male" },
              { name: "M. SARGHINI LAKLILI Nawfal", role: "Chef de Service du Personnel, de la Formation et de la Documentation", gender: "male" },
              { name: "M. EL KOUDRI EL Hassan", role: "Chef de Service de l’Urbanisme et de l’Architecture", gender: "male" },
              { name: "M. ARHARBI Jalal", role: "Chef de Service de l’Informatique", gender: "male" },
              { name: "M. AHL ABDELKADER Mohamed", role: "Chef de Service des Affaires Juridiques", gender: "male" },
              { name: "M. EL FETOUAKI Morad", role: "Chef de Service des Etudes Générales", gender: "male" }
            ].map(person => `
              <div class="flex flex-col items-center gap-4 p-6 rounded-2xl bg-white shadow-sm border border-primary/10 transition-all hover:shadow-lg hover:border-primary/30 h-full">
                <div class="relative w-24 h-24 flex-shrink-0 mb-2">
                  <img src="/images/photo_profil_${person.gender}.png" alt="${person.name}" class="w-full h-full rounded-full object-cover border-4 border-primary/5 shadow-md" />
                  <div class="absolute inset-0 rounded-full ring-1 ring-black/5"></div>
                </div>
                
                <div class="flex-1 space-y-3 text-center w-full">
                  <div class="flex flex-col items-center gap-1">
                    <h3 class="text-lg font-extrabold text-slate-900 leading-tight">${person.name}</h3>
                  </div>
                  
                  <div class="flex flex-col items-center">
                    <p class="text-primary font-bold text-xs uppercase tracking-wider mb-2">${person.role}</p>
                  </div>
                  
                  <div class="pt-2 border-t border-slate-50 space-y-2">
                    <div class="flex items-center justify-center gap-2">
                      <a href="mailto:agencedakhla@gmail.com" class="text-slate-500 hover:text-primary text-sm transition-colors">agencedakhla@gmail.com</a>
                    </div>
                  
                    <div class="flex items-center justify-center gap-2">
                      <span class="text-slate-400 text-sm font-medium">0528-89-78-01</span>
                    </div>
                  </div>
                </div>
              </div>
            `).join('')}
        </div>
      `}
    />
  );
}
