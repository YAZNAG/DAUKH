import { cookies } from "next/headers";
import ContentPage from "@/components/ContentPage";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
  title: "Dahirs et Lois - Agence Urbaine de Dakhla",
  description: "Textes législatifs fondateurs de l'urbanisme",
};

export default async function DahirsPage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations['fr'][key] || key;
  };

  const gridStyle = `display:grid; grid-template-columns:repeat(auto-fill, minmax(min(100%, 350px), 1fr)); gap:1.5rem;`;
  const cardStyle = `background:white; border-radius:1rem; border:1px solid #e2e8f0; padding:1.5rem; display:flex; flex-direction:column; justify-content:space-between; gap:1.25rem; box-shadow:0 1px 3px rgba(0,0,0,0.07); height:100%;`;
  const btnStyle = `display:flex; align-items:center; justify-content:center; gap:0.5rem; background:#B8860B; color:white; font-weight:700; padding:0.75rem 1.25rem; border-radius:0.75rem; text-decoration:none; font-size:0.85rem; transition:all 0.2s;`;
  const pStyleFr = `color:#374151; font-size:0.9rem; line-height:1.6; font-weight:600; margin:0;`;
  const pStyleAr = `color:#374151; font-size:0.9rem; line-height:1.6; font-weight:600; margin:0; text-align:right; font-family:"Cairo", sans-serif;`;

  return (
    <ContentPage
      title={t("reg_dahirs")}
      subtitle={t("reg_dahirs_desc")}
      slug={language === 'ar' ? "dahirs-ar" : "dahirs-fr"}
      fallbackContent={language === 'ar' ? `
          <div style="${gridStyle}">
            <div style="${cardStyle}">
              <p style="${pStyleAr}">القانون رقم 12.90 المتعلق بالتعمير - ظهير شريف رقم 1.92.31 صادر في 15 من ذي الحجة 1412 (17 يونيو 1992).</p>
              <a href="/images/pdf/Dahirs/Dahir_1.92.31.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">القانون رقم 25.90 المتعلق بالتجزئات العقارية والمجموعات السكنية وتقسيم العقارات - ظهير شريف رقم 1.92.7.</p>
              <a href="/images/pdf/Dahirs/Dahir_portant_loi_1-84-150.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">ظهير شريف بمثابة قانون رقم 1.93.51 صادر في 22 من ربيع الأول 1414 (10 سبتمبر 1993) بإحداث الوكالات الحضرية.</p>
              <a href="/images/pdf/Dahirs/Dahir_portant_loi_1-93-51.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
          </div>
      ` : `
          <div style="${gridStyle}">
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Loi n° 12.90 relative à l'urbanisme - Dahir n° 1.92.31 du 15 khija 1412 (17 juin 1992).</p>
              <a href="/images/pdf/Dahirs/Dahir_1.92.31.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Loi n° 25.90 relative aux lotissements, groupes d'habitations et morcellements - Dahir n° 1.92.7.</p>
              <a href="/images/pdf/Dahirs/Dahir_1-92-7.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Dahir portant loi n° 1.93.51 du 22 rebia I 1414 (10 septembre 1993) instituant les agences urbaines.</p>
              <a href="/images/pdf/Dahirs/Dahir_portant_loi_1-93-51.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
          </div>
      `}
    />
  );
}
