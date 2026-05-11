import { cookies } from "next/headers";
import ContentPage from "@/components/ContentPage";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
  title: "Procédures d'autorisation - Agence Urbaine de Dakhla",
  description: "Démarches et procédures pour l'obtention des autorisations d'urbanisme",
};

import ProcedureTabs from "@/components/ProcedureTabs";

export default async function ProceduresPage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations['fr'][key] || key;
  };

  const isAr = language === 'ar';

  return (
    <ContentPage
      title={t("gest_procedures")}
      subtitle={t("gest_procedures_desc")}
    >
      <ProcedureTabs
        language={language}
        tab1Title={isAr ? "الجماعات التي يقل عدد سكانها عن 50,000 نسمة" : "Communes de moins de 50.000 habitants"}
        tab2Title={isAr ? "الجماعات التي يفوق عدد سكانها 50,000 نسمة" : "Communes de plus de 50.000 habitants"}
        img1Src="/images/Proc_autorisation-50000.png"
        img2Src="/images/Proc_autorisation50000.png"
      />
    </ContentPage>
  );
}
