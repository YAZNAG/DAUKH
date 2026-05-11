import { supabase } from "@/lib/supabase";
import HomeHero from "@/components/HomeHero";
import HomeServices from "@/components/HomeServices";
import EServicesSection from "@/components/EServicesSection";
import HomeNews from "@/components/HomeNews";
import PartnerSlider from "@/components/PartnerSlider";
import HomeContact from "@/components/HomeContact";
import ScrollSpyMenu from "@/components/ScrollSpyMenu";
import { cookies } from "next/headers";
import { extractFirstImageUrl, cleanTitle } from "@/lib/utils";
import JsonLd, { organizationSchema, websiteSchema } from "@/components/JsonLd";

// Revalidate every 60 seconds (ISR)
export const revalidate = 0;

/**
 * Detect language from text content
 */
function detectLanguage(text: string): 'fr' | 'ar' | 'unknown' {
  if (!text) return 'unknown';
  if (/[\u0600-\u06FF]/.test(text)) return 'ar';
  if (/[àâäéèêëîïôöùûüç]/.test(text) || /\b(le|la|les|de|des|du|un|une|et|ou|mais|pour|avec|sans|dans|sur|sous)\b/i.test(text)) return 'fr';
  return 'unknown';
}

/**
 * Check if article contains problematic content
 */
function isProblematic(article: any): boolean {
  const text = [article.title, article.content_intro, article.content_full].filter(Boolean).join(' ').toLowerCase();
  const patterns = [
    'liste des candidats convoqué',
    'architecte - urbaniste',
    'épreuve orale',
    "','actualites','",
    "','',''",
    "',''"
  ];
  return patterns.some(p => text.includes(p));
}

export default async function Home() {
  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

  // Fetch latest articles from the database
  const { data: allArticles } = await supabase
    .from("articles")
    .select("id, title, slug, content_intro, created_at, image_url, content_full, category_id")
    .eq("is_published", true)
    .order("created_at", { ascending: false })
    .limit(30); // Fetch more to filter down

  const articles = (allArticles || [])
    .filter(article => {
      // Filter out junk
      if (isProblematic(article)) return false;

      const lang = detectLanguage(article.title);
      if (lang === 'unknown' && article.content_intro) {
        return detectLanguage(article.content_intro) === language;
      }
      return lang === language;
    })
    .map(article => {
      // If image_url is missing, try to extract from content
      let imageUrl = article.image_url;
      if (!imageUrl || imageUrl.trim() === '') {
        const extracted = extractFirstImageUrl(article.content_intro) || extractFirstImageUrl(article.content_full);
        if (extracted) {
          imageUrl = extracted;
        }
      }

      return {
        ...article,
        title: cleanTitle(article.title),
        image_url: imageUrl
      };
    })
    .filter(article => article.image_url && article.image_url.trim() !== '')
    .slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen relative">
      <ScrollSpyMenu />
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />
      <HomeHero />
      <EServicesSection />
      <HomeServices />
      <HomeNews articles={articles} />
      <PartnerSlider />
      <HomeContact />
    </div>
  );
}
