import { cookies } from "next/headers";
import ContentPage from "@/components/ContentPage";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
  title: "Arrêtés - Agence Urbaine de Dakhla",
  description: "Arrêtés conjoints et décisions réglementaires locales",
};

export default async function ArretesPage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations['fr'][key] || key;
  };

  const gridStyle = `display:grid; grid-template-columns:repeat(auto-fill, minmax(min(100%, 500px), 1fr)); gap:1.5rem; justify-content:center;`;
  const cardStyle = `background:white; border-radius:1.5rem; border:1px solid #e2e8f0; padding:2rem; display:flex; flex-direction:column; gap:1.5rem; box-shadow:0 1px 3px rgba(0,0,0,0.07); width:100%;`;
  const btnStyle = `display:flex; align-items:center; justify-content:center; gap:0.5rem; background:#B8860B; color:white; font-weight:700; padding:1rem 2rem; border-radius:1rem; text-decoration:none; font-size:0.95rem; transition:all 0.2s;`;
  const pStyleFr = `color:#374151; font-size:1rem; line-height:1.7; font-weight:600; margin:0;`;
  const pStyleAr = `color:#374151; font-size:1.1rem; line-height:1.7; font-weight:600; margin:0; text-align:right; font-family:"Cairo", sans-serif;`;

  return (
    <ContentPage
      title={t("reg_arretes")}
      subtitle={t("reg_arretes_desc")}
      slug={language === 'ar' ? "arretes-ar" : "arretes-fr"}
      fallbackContent={language === 'ar' ? `
          <div style="${gridStyle}">
            <div style="${cardStyle}">
              <p style="${pStyleAr}">قرار مشترك لوزيرة إعداد التراب الوطني والتعمير والإسكان وسياسة المدينة ووزير الداخلية رقم 338.20 يتعلق بتحديد مسطرة التدبير اللامادي لإيداع ودراسة طلبات الرخص ورخص السكن وشواهد المطابقة وتسليمها.</p>
              <a href="/images/pdf/Arretes/ar/338-20.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF المادة 338-20</a>
            </div>
          </div>
      ` : `
          <div style="${gridStyle}">
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Arrêté conjoint du MATUHPV et du Ministre de l'Intérieur n°338-20 du 21 janvier 2020 portant mise en oeuvre des procédures de la gestion dématérialisée relatives au dépôt et à l’instruction des demandes des autorisations, des permis d’habiter et des certificats de conformité et à leur délivrance.</p>
              <a href="/images/pdf/Arretes/Arrete_338-20.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF n° 338-20</a>
            </div>
          </div>
      `}
    />
  );
}
