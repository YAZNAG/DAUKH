import { cookies } from "next/headers";
import ContentPage from "@/components/ContentPage";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
  title: "Études urbanistiques - Agence Urbaine de Dakhla",
  description: "Études générales, sectorielles et plans de restructuration.",
};

export default async function EtudesUrbanistiquesPage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations['fr'][key] || key;
  };

  return (
    <ContentPage
      title={t("plan_etudes")}
      subtitle={t("plan_etudes_desc")}
      slug="etudes-generales"
      fallbackContent={language === 'ar' ? `
                <h2>الدراسات والاستشراف</h2>
                <p>بالإضافة إلى الوثائق التنظيمية، تطلق الوكالة الحضرية العديد من الدراسات لفهم وتوقع الديناميات الحضرية بشكل أفضل:</p>
                <ul>
                  <li><strong>تصاميم إعادة الهيكلة:</strong> للتأهيل الحضري للأحياء ناقصة التجهيز وإدماجها في النسيج الحضري القانوني.</li>
                  <li><strong>المواثيق المعمارية والمناظر الطبيعية:</strong> للحفاظ على الهوية المحلية وتنسيق جمالية إطار العيش.</li>
                  <li><strong>الدراسات القطاعية:</strong> تحليلات موضوعاتية تتعلق بالتنقل الحضري، البيئة، أو تثمين التراث.</li>
                </ul>
            ` : `
                <h2>Études et prospectives</h2>
                <p>Outre les documents réglementaires, l'Agence Urbaine initie de nombreuses études pour mieux comprendre et anticiper les dynamiques urbaines :</p>
                <ul>
                  <li><strong>Plans de restructuration :</strong> pour la mise à niveau urbaine des quartiers sous-équipés et leur intégration dans le tissu urbain formel.</li>
                  <li><strong>Chartes architecturales et paysagères :</strong> pour préserver l'identité locale et harmoniser l'esthétique du cadre de vie.</li>
                  <li><strong>Études sectorielles :</strong> analyses thématiques portant sur la mobilité urbaine, l'environnement, ou la valorisation du patrimoine.</li>
                </ul>
            `}
    />
  );
}
