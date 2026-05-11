import { supabase } from "@/lib/supabase";
import { cleanImageUrl, cleanHtmlContent, cleanTitle } from "@/lib/utils";
import { ArrowLeft, Calendar, FileText, Tag } from "lucide-react";
import JsonLd, { articleSchema } from "@/components/JsonLd";
import { getCategoryById } from "@/lib/categories";
import type { Metadata } from "next";

export const revalidate = 0;

// ─── Dynamic SEO metadata per article ───
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;

  const { data: articles } = await supabase
    .from("articles")
    .select("title, content_intro, image_url, slug")
    .eq("slug", slug)
    .limit(1);

  const article = articles?.[0];
  if (!article) {
    return { title: "Article introuvable" };
  }

  const title = cleanTitle(article.title) || "Article";
  const description = article.content_intro
    ? article.content_intro.replace(/<[^>]*>/g, "").slice(0, 160)
    : `Article de l'Agence Urbaine de Dakhla - Oued Eddahab`;
  const imageUrl = article.image_url
    ? cleanImageUrl(article.image_url)
    : "/images/au_dakhla_logo.png";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: `https://www.audakhla.ma/article/${article.slug}`,
      type: "article",
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}

/** Returns true if the HTML string looks like a legacy migration dump (not real content) */
function isJunkContent(html: string): boolean {
    if (!html) return true;
    
    // Check for the specific problematic candidate/architect content
    if (html.toLowerCase().includes('liste des candidats convoqué pour passer l\'épreuve orale pour le poste de : architecte - urbaniste')) {
        return true;
    }
    
    // Check for shorter versions of the problematic content
    if (html.toLowerCase().includes('liste des candidats convoqué pour passer l\'épreuve orale')) {
        return true;
    }
    
    // Junk pattern: contains specific legacy SQL artifacts
    if (html.includes(",'actualites','")) return true;
    if (html.includes(",'','")) return true;
    
    // Junk pattern: contains raw SQL-like fragments with commas and quotes at the start
    if (html.match(/^[^a-zA-Z0-9<\s]*,?\s*'[^']*',\s*'[^']*',\s*''/)) return true;
    
    // Junk pattern: still has unrendered escaped quotes like \n    if (html.includes('\\"') || html.includes("\\'")) return true;
    
    return false;
}

/** Returns true if the title contains problematic candidate/architect content */
function isProblematicTitle(title: string): boolean {
    if (!title) return true;
    
    const problematicPatterns = [
        'liste des candidats convoqué pour passer l\'épreuve orale pour le poste de : architecte - urbaniste',
        'liste des candidats convoqué pour passer l\'épreuve orale',
        'architecte - urbaniste',
        'épreuve orale',
        'images/image.png',
        'images/image-1.png',
        "','actualites','",
        "','',''",
        "',''"
    ];
    
    const titleLower = title.toLowerCase();
    return problematicPatterns.some(pattern => titleLower.includes(pattern.toLowerCase()));
}

/** Remove problematic candidate/architect content from HTML */
function removeProblematicContent(html: string): string {
    if (!html) return '';
    
    let cleaned = html;
    
    // Remove the specific problematic candidate/architect content
    cleaned = cleaned.replace(/Liste des candidats convoqué pour passer l\'épreuve orale pour le poste de : Architecte - Urbaniste[\s\S]*?(?=<|$)/gi, '');
    cleaned = cleaned.replace(/Liste des candidats convoqué pour passer l\'épreuve orale[\s\S]*?(?=<|$)/gi, '');
    
    // Remove legacy migration artifacts
    cleaned = cleaned.replace(/,\'[^']*\',\'[^']*\',\'\'/g, '');
    
    // Remove the specific image references that are part of the problematic content
    cleaned = cleaned.replace(/<p><img src="images\/image\.png" alt="" \/><\/p>/gi, '');
    cleaned = cleaned.replace(/<p><img src="images\/image-1\.png" alt="" \/><\/p>/gi, '');
    
    // Clean up any remaining SQL artifacts
    cleaned = cleaned.replace(/^[^a-zA-Z0-9<\s]*,?\s*/, '');
    cleaned = cleaned.replace(/[,']+$/, '');
    
    return cleaned.trim();
}

// Helper to map articles to real photos based on content/title
const getRealImageForArticle = (title: string, defaultImage: string | null | undefined) => {
    if (!title) return '/images/actu/media_1.jpg';
    const t = title.toLowerCase();
    
    if (t.includes('conseil') || t.includes('administration') || t.includes('المجلس')) return '/images/actu/conseil_admin.png';
    if (t.includes('caravane') || t.includes('proximité') || t.includes('قافلة')) return '/images/actu/caravane_proximite.png';
    if (t.includes('mre') || t.includes('marocains') || t.includes('مغاربة')) return '/images/actu/mre_accueil.png';
    if (t.includes('mois') || t.includes('urbain') || t.includes('شهر')) return '/images/actu/mois_urbain.png';
    if (t.includes('bir') || t.includes('gandouz') || t.includes('بئر')) return '/images/actu/bir_gandouz.png';
    if (t.includes('offre') || t.includes('marché') || t.includes('طلب')) return '/images/bandeau-marches-publics-appel-offre.jpg';
    if (t.includes('décision') || t.includes('concours') || t.includes('قرار')) return '/images/decision.jpg';
    
    if (defaultImage && defaultImage.startsWith('/images/')) {
        return defaultImage;
    }
    
    const num = (title.length % 10) + 1;
    return `/images/actu/media_${num}.jpg`;
};

import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { translations, TranslationKey } from "@/lib/translations";

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    // Redirection for duplicate content to static pages
    const redirections: Record<string, string> = {
        // Presentation
        'creation': '/presentation/creation',
        'creation-de-l-agence': '/presentation/creation',
        'creation-fr': '/presentation/creation',
        'creation-ar': '/presentation/creation',
        'missions': '/presentation/missions-et-attributions',
        'missions-et-attributions': '/presentation/missions-et-attributions',
        'missions-fr': '/presentation/missions-et-attributions',
        'missions-ar': '/presentation/missions-et-attributions',
        'champs-daction-territoriale': '/presentation/champs-d-action-territoriale',
        'champs-d-action-territoriale': '/presentation/champs-d-action-territoriale',
        'zone-d-action': '/presentation/champs-d-action-territoriale',
        'organisation-structurelle': '/presentation/organisation-structurelle',
        'organigramme': '/presentation/organisation-structurelle',
        'responsables-de-laudoe': '/presentation/responsables-auoea',
        'responsables-auoea': '/presentation/responsables-auoea',
        'mot-du-directeur': '/presentation/responsables-auoea',

        // Gestion Urbaine
        'procedures-d-autorisation': '/gestion-urbaine/procedures-d-autorisation',
        'autorisation': '/gestion-urbaine/procedures-d-autorisation',
        'assistance-technique': '/gestion-urbaine/assistance-technique-et-architecturale',
        'assistance-technique-et-architecturale': '/gestion-urbaine/assistance-technique-et-architecturale',
        'controle-de-chantier': '/gestion-urbaine/controle-de-chantier',

        // Planification
        'documents-d-urbanisme': '/planification-urbaine/documents-d-urbanisme',
        'planification-urbaine': '/planification-urbaine/documents-d-urbanisme',

        // Réglementation
        'decrets': '/reglementation/decrets',
        'decrets-fr': '/reglementation/decrets',
        'decrets-ar': '/reglementation/decrets',
        'dahirs': '/reglementation/dahirs',
        'dahirs-fr': '/reglementation/dahirs',
        'dahirs-ar': '/reglementation/dahirs',
        'arretes': '/reglementation/arretes',
        'arretes-fr': '/reglementation/arretes',
        'arretes-ar': '/reglementation/arretes',
        'circulaires': '/reglementation/circulaires',
        'circulaires-fr': '/reglementation/circulaires',
        'circulaires-ar': '/reglementation/circulaires'
    };

    if (redirections[slug]) {
        redirect(redirections[slug]);
    }
    const cookieStore = await cookies();
    const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

    const t = (key: TranslationKey) => {
        return translations[language]?.[key] || translations['fr'][key] || key;
    };

    const isAr = language === 'ar';

    const { data: articles } = await supabase
        .from("articles")
        .select("*")
        .eq("slug", slug)
        .limit(1);

    const article = articles?.[0];

    if (!article) {
        return (
            <div className={`container mx-auto px-4 py-24 text-center bg-white min-h-screen ${isAr ? 'font-cairo' : ''}`}>
                <h1 className="text-4xl font-extrabold mb-6 text-slate-900">{isAr ? 'المقال غير موجود' : 'Article introuvable'}</h1>
                <a href="/" className="text-primary font-bold flex items-center justify-center gap-2 hover:gap-3 transition-all">
                    {!isAr && <ArrowLeft size={20} />} {isAr ? 'العودة إلى الصفحة الرئيسية' : "Retour à l'accueil"} {isAr && <ArrowLeft size={20} className="rotate-180" />}
                </a>
            </div>
        );
    }

    let dateStr = '';
    if (article.created_at) {
        try {
            const parsedDate = new Date(article.created_at);
            if (!isNaN(parsedDate.getTime())) {
                dateStr = parsedDate.toLocaleDateString(isAr ? 'ar-MA' : "fr-FR", { day: 'numeric', month: 'long', year: 'numeric' });
            }
        } catch (e) {
            console.error("Invalid date:", article.created_at);
        }
    }
    let category = null;
    if (article.category_id) {
        const { data: categoryData } = await supabase.from('categories').select('*').eq('id', article.category_id).single();
        if (categoryData) {
            category = categoryData;
        }
    }

    // Enhanced content cleaning to remove problematic candidate/architect content
    const contentIntroRaw = cleanHtmlContent(article.content_intro);
    const cleanedContentIntro = removeProblematicContent(contentIntroRaw);
    const contentIntro = isJunkContent(cleanedContentIntro) ? '' : cleanedContentIntro;
    
    const contentFullRaw = cleanHtmlContent(article.content_full || '');
    const cleanedContentFull = removeProblematicContent(contentFullRaw);
    const contentFull = cleanedContentFull;

    // Clean the title and filter out problematic content
    const cleanedTitle = cleanTitle(article.title);
    const finalTitle = isProblematicTitle(cleanedTitle) ? (isAr ? 'مقال' : 'Article') : cleanedTitle;

    // Build article structured data for JSON-LD
    const jsonLdData = articleSchema({
        title: finalTitle,
        description: contentIntro ? contentIntro.replace(/<[^>]*>/g, '').slice(0, 200) : `Article - Agence Urbaine de Dakhla`,
        slug: slug,
        imageUrl: cleanImageUrl(getRealImageForArticle(finalTitle, article.image_url)),
        datePublished: article.created_at || new Date().toISOString(),
        dateModified: article.updated_at || article.created_at,
    });

    return (
        <article className={`pb-24 bg-white min-h-screen ${isAr ? 'font-cairo' : ''}`} dir={isAr ? 'rtl' : 'ltr'}>
            <JsonLd data={jsonLdData} />
            {/* Header wrapper */}
            <header className="bg-gradient-to-br from-primary via-primary to-primary/80 text-white pt-12 pb-24 md:pt-16 md:pb-32 lg:pt-24 lg:pb-48 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grain.png')] opacity-20 mix-blend-overlay"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>


                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <a href="/" className="inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors mb-10 text-base font-bold bg-white/10 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/20">
                        <ArrowLeft size={18} className={isAr ? 'rotate-180' : ''} /> {isAr ? 'العودة' : 'Retour'}
                    </a>

                    <div className="max-w-4xl">
                        <div className={`flex flex-wrap items-center gap-6 mb-8 text-sm md:text-base ${isAr ? 'flex-row-reverse' : ''}`}>
                            {dateStr && (
                                <span className="flex items-center gap-2 text-white/80 font-medium">
                                    <Calendar size={16} /> {dateStr}
                                </span>
                            )}
                            {category && (
                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm border border-white/30 text-white`}>
                                    <Tag size={14} />
                                    {isAr && category.description ? category.description : category.title}
                                </span>
                            )}
                        </div>

                        <h1 className={`text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight mb-8 ${isAr ? 'text-right' : 'font-outfit'}`}>
                            {finalTitle}
                        </h1>
                    </div>
                </div>
            </header>

            {/* Main content */}
            <div className="container mx-auto px-4 lg:px-8 relative z-20 -mt-16 md:-mt-20 lg:-mt-32">
                <div className="max-w-5xl mx-auto bg-white rounded-2xl md:rounded-[3rem] shadow-2xl shadow-slate-200/60 border border-slate-100 p-6 md:p-10 lg:p-20">

                    {contentIntro && (
                        <div className="text-2xl text-slate-900 font-bold leading-relaxed mb-12 pb-12 border-b-2 border-slate-50 italic" dangerouslySetInnerHTML={{ __html: contentIntro }} />
                    )}

                    {article.image_url !== false && (
                        <div className="mb-12 w-full rounded-[2.5rem] overflow-hidden bg-slate-100 shadow-xl border-4 border-white">
                            <img src={cleanImageUrl(getRealImageForArticle(finalTitle, article.image_url))} alt={finalTitle} className="w-full h-auto object-cover max-h-[600px] hover:scale-105 transition-transform duration-700" />
                        </div>
                    )}

                    {contentFull && (
                        <div className="prose prose-xl prose-slate max-w-none font-medium leading-loose text-slate-700" dangerouslySetInnerHTML={{ __html: contentFull }} />
                    )}

                </div>
            </div>
        </article>
    );
}