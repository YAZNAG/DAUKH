import { cookies } from "next/headers";
import ContentPage from "@/components/ContentPage";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
  title: "Décrets - Agence Urbaine de Dakhla",
  description: "Décrets d'application en matière d'urbanisme",
};

export default async function DecretsPage() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

  const t = (key: TranslationKey) => {
    return translations[language][key] || translations['fr'][key] || key;
  };

  const gridStyle = `display:grid; grid-template-columns:repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap:1.5rem;`;
  const cardStyle = `background:white; border-radius:1rem; border:1px solid #e2e8f0; padding:1.25rem; display:flex; flex-direction:column; justify-content:space-between; gap:1rem; box-shadow:0 1px 3px rgba(0,0,0,0.07);`;

const btnStyle = `display:flex; align-items:center; justify-content:center; gap:0.5rem; background:#B8860B; color:white; font-weight:700; padding:0.65rem 1.25rem; border-radius:0.75rem; text-decoration:none; font-size:0.85rem;`;

const pStyleFr = `color:#374151; font-size:0.875rem; line-height:1.6; font-weight:500; margin:0;`;

const pStyleAr = `color:#374151; font-size:0.875rem; line-height:1.6; font-weight:500; margin:0; text-align:right;`;

  return (
    <ContentPage
      title={t("reg_decrets")}
      subtitle={t("reg_decrets_desc")}
      fallbackContent={language === 'ar' ? `
        <div style="${gridStyle}">

          <div style="${cardStyle}">
            <p style="${pStyleAr}">مرسوم رقم 2-17-634 بتاريخ 11 جمادى الثانية 1439 (28 فبراير 2018) يتعلق بالاختصاص الترابي للوكالات الحضرية.</p>
            <a href="/images/pdf/Decrets/Decret_2-17-634.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleAr}">مرسوم رقم 2-13-874 بتاريخ 20 ذي الحجة 1435 (15 أكتوبر 2014) بالموافقة على ضابط البناء العام المحدد لقواعد الأداء الطاقي للمباني وإحداث اللجنة الوطنية للنجاعة الطاقية في المباني.</p>
            <a href="/images/pdf/Decrets/Decret_2-13-874.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleAr}">مرسوم رقم 2-18-577 بتاريخ 08 شوال 1440 (12 يونيو 2019) بالموافقة على ضابط البناء العام المحدد لشكل وشروط تسليم الرخص والوثائق المطلوبة بتطبيق النصوص التشريعية المتعلقة بالتعمير والتجزئات العقارية والمجموعات السكنية وتقسيم العقارات.</p>
            <a href="/images/pdf/Decrets/Decret_2-18-577.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleAr}">مرسوم رقم 2-92-832 بتاريخ 27 ربيع الثاني 1414 (14 أكتوبر 1993) لتطبيق القانون رقم 12-90 المتعلق بالتعمير.</p>
            <a href="/images/pdf/Decrets/Decret_2-92-832.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleAr}">مرسوم رقم 2-92-833 بتاريخ 25 ربيع الثاني 1414 (12 أكتوبر 1993) لتطبيق القانون رقم 25.90 المتعلق بالتجزئات العقارية والمجموعات السكنية وتقسيم العقارات.</p>
            <a href="/images/pdf/Decrets/Decret_2-92-833.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleAr}">مرسوم رقم 2-03-221 بتاريخ 14 ربيع الأول 1425 (4 ماي 2004) يتعلق بالوكالات الحضرية لكل من الناظور والحسيمة وورزازات-زاكورة ووادي الذهب-أوسرد والرشيدية وكلميم-السمارة.</p>
            <a href="/images/pdf/Decrets/Decret_2-03-221.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleAr}">مرسوم رقم 2-93-67 بتاريخ 4 ربيع الثاني 1414 (21 سبتمبر 1993) لتطبيق الظهير الشريف بمثابة قانون رقم 1-93-51 بإحداث الوكالات الحضرية.</p>
            <a href="/images/pdf/Decrets/Decret_2-93-67.pdf" target="_blank" style="${btnStyle}">⬇ تحميل PDF</a>
          </div>

        </div>
      ` : `
        <div style="${gridStyle}">

          <div style="${cardStyle}">
            <p style="${pStyleFr}">Décret n° 2-17-634 du 11 Joumada II 1439 (28 Février 2018) relatif au ressort territorial des agences urbaines.</p>
            <a href="/images/pdf/Decrets/Decret_2-17-634.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF
</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleFr}">Décret n° 2-13-874 du 20 Hija 1435 (15 Octobre 2014) approuvant le règlement général de construction fixant les règles de performance énergétique des constructions et instituant le comité national de l'efficacité énergétique dans le bâtiment.</p>
            <a href="/images/pdf/Decrets/Decret_2-13-874.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleFr}">Décret n° 2-18-577 du 08 Chaoual 1440 (12 Juin 2019) approuvant le règlement général de construction fixant la forme et les conditions de délivrance des autorisations et des pièces exigibles en application de la législation relative à l'urbanisme et aux lotissements, groupes d'habitations et morcellements ainsi que des textes pris pour leur application.</p>
            <a href="/images/pdf/Decrets/Decret_2-18-577.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleFr}">Décret n° 2-92-832 du 27 Rebia II 1414 (14 Octobre 1993) pris pour l'application de la loi n°12-90 relative à l'urbanisme.</p>
            <a href="/images/pdf/Decrets/Decret_2-92-832.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleFr}">Décret n° 2-92-833 du 25 Rebia II 1414 (12 Octobre 1993) pris pour l'application de la loi n° 25.90 relative aux lotissements, groupes d'habitations et morcellements.</p>
            <a href="/images/pdf/Decrets/Decret_2-92-833.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleFr}">Décret n° 2-03-221 du 14 Rebia I 1425 (4 Mai 2004) relatif aux agences urbaines de Nador, Al Hoceima, Ouarzazat-Zagora, Oued-ed-Dahab-Ousserd, Errachidia et Guelmim-Essemara.</p>
            <a href="/images/pdf/Decrets/Decret_2-03-221.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
          </div>

          <div style="${cardStyle}">
            <p style="${pStyleFr}">Décret n° 2-93-67 du 4 Rebia II 1414 (21 Septembre 1993) pris pour l'application du dahir portant loi n°1-93-51 instituant les agences urbaines.</p>
            <a href="/images/pdf/Decrets/Decret_2-93-67.pdf" target="_blank" style="${btnStyle}">↓ Télécharger PDF</a>
          </div>

        </div>
      `}
    />
  );
}