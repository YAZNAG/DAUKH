import { cookies } from "next/headers";
import ContentPage from "@/components/ContentPage";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
  title: "Circulaires - Agence Urbaine de Dakhla",
  description: "Circulaires ministérielles en matière d'urbanisme",
};

export default async function CirculairesPage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations['fr'][key] || key;
  };

  const gridStyle = `display:grid; grid-template-columns:repeat(auto-fill, minmax(min(100%, 350px), 1fr)); gap:1.5rem;`;
  const cardStyle = `background:white; border-radius:1rem; border:1px solid #e2e8f0; padding:1.5rem; display:flex; flex-direction:column; justify-content:space-between; gap:1.25rem; box-shadow:0 1px 3px rgba(0,0,0,0.07); height:100%;`;
  const btnStyle = `display:flex; align-items:center; justify-content:center; gap:0.5rem; background:#B8860B; color:white; font-weight:700; padding:0.75rem 1.25rem; border-radius:0.75rem; text-decoration:none; font-size:0.85rem; transition:all 0.2s;`;
  const pStyleFr = `color:#374151; font-size:0.9rem; line-height:1.6; font-weight:600; margin:0;`;
  const pStyleAr = `color:#374151; font-size:0.95rem; line-height:1.8; font-weight:600; margin:0; text-align:right; font-family:"Cairo", sans-serif;`;

  return (
    <ContentPage
      title={t("reg_circulaires")}
      subtitle={t("reg_circulaires_desc")}
      slug={language === 'ar' ? "circulaires-ar" : "circulaires-fr"}
      fallbackContent={language === 'ar' ? `
          <div style="${gridStyle}">
            <div style="${cardStyle}">
              <p style="${pStyleAr}">الدورية المشتركة رقم 07-17 المتعلقة بتفعيل القانون 66-12 بشأن المراقبة وزجر المخالفات في مجال التعمير والبناء.</p>
              <a href="/images/pdf/circulaires/Circulaire_10098.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">الدورية المشتركة حول الوسط القروي : المتعلقة بتبسيط مساطر الترخيص بالبناء في الوسط القروي لمواكبة الساكنة.</p>
              <a href="/images/pdf/circulaires/Circulaire_derogation.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">دورية رقم 005 بتاريخ 17 يناير 1994 تتعلق بتتبع تنفيذ مقتضيات تصاميم التهيئة.</p>
              <a href="/images/pdf/circulaires/Circulaire_005.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">دورية رقم 4210/2842 تتعلق بإعادة دراسة المشاريع المعروضة على الوكالات الحضرية لإبداء الرأي المطابق.</p>
              <a href="/images/pdf/circulaires/Circulaire_4210-2842.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">دورية رقم 12/96 بتاريخ 29/10/1996 صادرة عن الوزير الأول تتعلق بتطبيق وثائق التعمير.</p>
              <a href="/images/pdf/circulaires/Circulaire_12-96.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">دورية السيد الوزير الأول رقم 14/2000 بتاريخ 02/10/2000 (حول العلاقة بين الإدارة والمرتفقين).</p>
              <a href="/images/pdf/circulaires/Circulaire_14-2000.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">دورية رقم 254 بتاريخ 12/02/1999 تتعلق بمسطرة دراسة مشاريع الاستثمار.</p>
              <a href="/images/pdf/circulaires/Circulaire_254.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">دورية رقم 1500/2000 بتاريخ 06/10/2000 تتعلق بتبسيط مسالك ومساطر دراسة الملفات.</p>
              <a href="/images/pdf/circulaires/Circulaire_1500-2000.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">دورية رقم 222/DGUAAT بتاريخ 15/06/1995 تتعلق بإعادة هيكلة التجزئات غير القانونية.</p>
              <a href="/images/pdf/circulaires/Circulaire_222.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">دورية رقم 65/DGUAAT/DUA/SJ بتاريخ 30/03/1994 تتعلق بتنظيم البناء في الوسط القروي.</p>
              <a href="/images/pdf/circulaires/Circulaire_65.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleAr}">الدورية المشتركة المتعلقة بشروط استفادة مشاريع الاستثمار من الاستثناء في مجال التعمير.</p>
              <a href="/images/pdf/circulaires/Circulaire_derogation.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
            </div>
          </div>
      ` : `
          <div style="${gridStyle}">
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire conjointe n° 07-17 relative à la mise en œuvre de la loi 66-12 sur le contrôle et la répression des infractions.</p>
              <a href="/images/pdf/circulaires/Circulaire_10098.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire conjointe sur le milieu rural : relative à la simplification des procédures d'autorisation de construire.</p>
              <a href="/images/pdf/circulaires/Circulaire_derogation.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire n° 005 du 17 janvier 1994 relative au suivi de l’exécution des dispositions des Plans d’aménagement.</p>
              <a href="/images/pdf/circulaires/Circulaire_005.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire n°4210/2842 relative au réexamen des projets soumis pour avis conforme aux Agences Urbaines.</p>
              <a href="/images/pdf/circulaires/Circulaire_4210-2842.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire n°12/96 du 29/10/1996 du Premier Ministre relative à la mise en œuvre des documents d'urbanisme.</p>
              <a href="/images/pdf/circulaires/Circulaire_12-96.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire de Monsieur le Premier Ministre n° 14/2000 du 02/10/2000 (Rapport entre l’administration et les usagers).</p>
              <a href="/images/pdf/circulaires/Circulaire_14-2000.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire n°254 du 12/02/1999 relative aux procédures d'instruction des projets d'investissement.</p>
              <a href="/images/pdf/circulaires/Circulaire_254.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire n° 1500/2000 du 06/10/2000 relative à la simplification des circuits et procédures d’instruction.</p>
              <a href="/images/pdf/circulaires/Circulaire_1500-2000.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire n° 222/DGUAAT du 15/06/1995 relative à la restructuration des lotissements non réglementaires.</p>
              <a href="/images/pdf/circulaires/Circulaire_222.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire n°65/DGUAAT/DUA/SJ du 30/03/1994 relative à la réglementation de la construction dans le milieu rural.</p>
              <a href="/images/pdf/circulaires/Circulaire_65.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
            <div style="${cardStyle}">
              <p style="${pStyleFr}">Circulaire conjointe relative aux conditions permettant aux projets d'investissement de bénéficier de dérogation.</p>
              <a href="/images/pdf/circulaires/Circulaire_derogation.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
            </div>
          </div>
      `}
    />
  );
}
