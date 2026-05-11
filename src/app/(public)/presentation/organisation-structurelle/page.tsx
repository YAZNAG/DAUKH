import ContentPage from "@/components/ContentPage";
import { cookies } from "next/headers";
import { translations } from "@/lib/translations";

export const metadata = {
  title: "Organisation Structurelle - Agence Urbaine de Dakhla",
  description: "Structure et organigramme de l'Agence Urbaine de Dakhla - Oued Eddahab",
};

export default async function OrganisationPage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";
  const t = translations[language];

  return (
    <ContentPage
      title={t.pres_organisation}
      subtitle={t.pres_organisation_desc}
      slug="organisation-structurelle"
      fallbackContent={language === 'ar' ? `
        <div class="space-y-8">
          <div class="space-y-6">
            <h2 class="text-3xl font-bold text-slate-900">الهيكلة التنظيمية</h2>
            <p class="text-lg leading-relaxed text-slate-600">
              تتوفر الوكالة الحضرية لوادي الذهب أوسرد على هيكل تنظيمي يتكون من قسمين: قسم التدبير الحضري والتقنين، وقسم الدراسات والطبوغرافيا، بالإضافة إلى قسم الشؤون الإدارية والمالية ومصلحة الإعلاميات.
            </p>
            <p class="text-lg leading-relaxed text-slate-600">
              لقد دُعيت الوكالة الحضرية لوادي الذهب أوسرد لاتخاذ التموضع المناسب تجاه المعطى العمراني الجديد في دائرة نفوذها الترابي ذو الأبعاد المتعددة: الاجتماعية والاقتصادية والعمرانية. وكانت الجهود التي بذلتها المؤسسة من أجل المساهمة في تجسيد هذه العملية الواسعة النطاق كبيرة رغم حداثة سنها.
            </p>
          </div>

          <div class="relative group">
            <img src="/images/Organigramme.jpg" alt="Organigramme" class="w-full rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]" />
            <div class="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10"></div>
          </div>
        </div>
      ` : `
        <div class="space-y-8">
          <div class="space-y-6">
            <h2 class="text-3xl font-bold text-slate-900 border-l-4 border-primary pl-4">Organisation structurelle</h2>
            <p class="text-lg leading-relaxed text-slate-600">
              L’Agence Urbaine d’Oued Eddahab Aousserd est dotée d’une structure qui se compose de deux départements l’un de la Gestion Urbaine et de la Réglementation et l’autre des Etudes et de la Topographie ainsi qu’une Division des Affaires Administratives et Financières et un Service de l'Informatique.
            </p>
            <p class="text-lg leading-relaxed text-slate-600">
              L’Agence Urbaine d’Oued Eddahab Aousserd a été donc interpellée à prendre le positionnement adéquat vis-à-vis de la nouvelle donne urbanistique de son ressort territorial à portée multiple : sociale, économique et urbanistique. Les efforts consentis par l’établissement afin de contribuer à la concrétisation de cette opération d’envergure ont alors été considérables malgré son jeune âge.
            </p>
          </div>

          <div class="relative group">
            <img src="/images/Organigramme.jpg" alt="Organigramme" class="w-full rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.01]" />
            <div class="absolute inset-0 rounded-2xl ring-1 ring-inset ring-black/10"></div>
          </div>
        </div>
      `}
    />
  );
}
