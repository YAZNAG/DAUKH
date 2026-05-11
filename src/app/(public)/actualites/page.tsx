import { supabase } from "@/lib/supabase";
import { cleanImageUrl } from "@/lib/utils";
import Link from "next/link";
import { Calendar, ArrowRight, Tag } from "lucide-react";
import { cookies } from "next/headers";

export const revalidate = 0;

export const metadata = {
    title: "Actualités - Agence Urbaine de Dakhla",
    description: "Dernières actualités de l'Agence Urbaine de Dakhla - Oued Eddahab",
};

/**
 * Detect language from text content
 */
function detectLanguage(text: string): 'fr' | 'ar' | 'unknown' {
    if (!text) return 'unknown';
    
    if (/[\u0600-\u06FF]/.test(text)) {
        return 'ar';
    }
    
    if (/[àâäéèêëîïôöùûüç]/.test(text) || 
        /\b(le|la|les|de|des|du|un|une|et|ou|mais|pour|avec|sans|dans|sur|sous)\b/i.test(text)) {
        return 'fr';
    }
    
    return 'unknown';
}

/**
 * Check if article contains problematic content
 */
function isProblematicContent(title: string, content_intro: string | null, content_full: string | null): boolean {
    const textToCheck = [title, content_intro, content_full].filter(Boolean).join(' ').toLowerCase();
    
    const problematicPatterns = [
        'liste des candidats convoqué',
        'architecte - urbaniste',
        'épreuve orale',
        'images/image.png',
        'images/image-1.png',
        "','actualites','",
        "','',''",
        "',''"
    ];
    
    return problematicPatterns.some(pattern => textToCheck.includes(pattern.toLowerCase()));
}

/**
 * Filter articles by language and content quality
 */
function filterArticlesByLanguage(articles: any[], targetLang: 'fr' | 'ar'): any[] {
    return articles.filter(article => {
        if (isProblematicContent(article.title, article.content_intro, article.content_full)) {
            return false;
        }
        
        let lang = detectLanguage(article.title);
        
        if (lang === 'unknown' && article.content_intro) {
            lang = detectLanguage(article.content_intro);
        }
        
        if (lang === 'unknown') {
            lang = 'fr';
        }
        return lang === targetLang;
    });
}

// Helper to map articles to real photos based on content/title
const getRealImageForArticle = (title: string, defaultImage: string | null | undefined) => {
    if (!title) return '/images/actu/media_1.jpg';
    const t = title.toLowerCase();
    
    // Smart keyword mapping
    if (t.includes('conseil') || t.includes('administration') || t.includes('المجلس')) return '/images/actu/conseil_admin.png';
    if (t.includes('caravane') || t.includes('proximité') || t.includes('قافلة')) return '/images/actu/caravane_proximite.png';
    if (t.includes('mre') || t.includes('marocains') || t.includes('مغاربة')) return '/images/actu/mre_accueil.png';
    if (t.includes('mois') || t.includes('urbain') || t.includes('شهر')) return '/images/actu/mois_urbain.png';
    if (t.includes('bir') || t.includes('gandouz') || t.includes('بئر')) return '/images/actu/bir_gandouz.png';
    if (t.includes('offre') || t.includes('marché') || t.includes('طلب')) return '/images/bandeau-marches-publics-appel-offre.jpg';
    if (t.includes('décision') || t.includes('concours') || t.includes('قرار')) return '/images/decision.jpg';
    
    // If it's already a local real image, keep it
    if (defaultImage && defaultImage.startsWith('/images/')) {
        return defaultImage;
    }
    
    // Force fallback to real media images for any generated/missing images
    const num = (title.length % 10) + 1; // Pick consistently based on title length
    return `/images/actu/media_${num}.jpg`;
};

export default async function ActualitesPage({
    searchParams
}: {
    searchParams: Promise<{ page?: string; category?: string }>
}) {
    const resolvedParams = await searchParams;
    const currentPage = parseInt(resolvedParams.page || "1");
    const categoryFilter = resolvedParams.category || null;
    const pageSize = 12;

    const cookieStore = await cookies();
    const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

    let query = supabase
        .from("articles")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

    if (categoryFilter) {
        query = query.eq("category_id", parseInt(categoryFilter));
    }

    const { data: articles } = await query;

    const allFilteredArticles = articles ? filterArticlesByLanguage(articles, language) : [];
    
    const totalArticles = allFilteredArticles.length;
    const totalPages = Math.ceil(totalArticles / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const paginatedArticles = allFilteredArticles.slice(startIndex, startIndex + pageSize);

    const { data: dbCategories } = await supabase.from("categories").select("*").in("title", ["Actualités", "Annonces"]);
    const selectedCategory = categoryFilter ? dbCategories?.find(c => c.id === parseInt(categoryFilter)) : null;

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Banner */}
            <div className="bg-gradient-to-br from-primary via-primary to-primary/80 text-white py-16 md:py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grain.png')] opacity-20 mix-blend-overlay"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <h1 className={`text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 ${language === 'ar' ? 'font-cairo' : 'font-outfit'}`}>
                        {selectedCategory 
                            ? selectedCategory.title
                            : language === 'ar' ? 'أخبار' : 'Actualités'
                        }
                    </h1>
                    <p className={`text-white/90 text-lg md:text-xl max-w-2xl leading-relaxed font-medium ${language === 'ar' ? 'font-cairo' : ''}`}>
                        {language === 'ar' 
                            ? 'تجدون هنا جميع الأخبار والإعلانات الجديدة للوكالة الحضرية للداخلة - وادي الذهب.'
                            : selectedCategory
                            ? `Retrouvez tous les articles de la catégorie "${selectedCategory.title}".`
                            : 'Retrouvez toutes les dernières actualités et annonces de l\'Agence Urbaine de Dakhla - Oued Eddahab.'
                        }
                    </p>
                    {selectedCategory && (
                        <Link 
                            href="/actualites" 
                            className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 bg-white/20 backdrop-blur-sm text-white rounded-xl font-medium text-sm hover:bg-white/30 transition-all"
                        >
                            ← Toutes les actualités
                        </Link>
                    )}
                </div>
            </div>

            {/* Articles Grid */}
            <div className="container mx-auto px-4 lg:px-8 py-12 md:py-24">
                {paginatedArticles && paginatedArticles.length > 0 ? (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
                            {paginatedArticles.map((article) => {
                                const category = dbCategories?.find(c => c.id === article.category_id);
                                return (
                                    <Link
                                        key={article.id}
                                        href={`/article/${article.slug}`}
                                        className="group bg-white rounded-2xl md:rounded-[2rem] shadow-2xl shadow-slate-200/50 hover:shadow-primary/10 hover:-translate-y-2 transition-all duration-500 overflow-hidden border border-slate-100 flex flex-col"
                                    >
                                        <div className="aspect-[4/3] overflow-hidden bg-slate-100 relative">
                                            <img
                                                src={cleanImageUrl(getRealImageForArticle(article.title, article.image_url))}
                                                alt={article.title}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                            {/* Category badge */}
                                            {category && (
                                                <div className="absolute top-4 left-4">
                                                    <span className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-sm bg-white/90 text-gray-700`}>
                                                        <Tag size={11} />
                                                        {language === 'ar' && category.description ? category.description : category.title}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                        <div className={`p-8 flex-grow flex flex-col ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                                            <div className={`flex items-center gap-2 text-sm text-slate-400 font-bold mb-4 uppercase tracking-wider ${language === 'ar' ? 'flex-row-reverse font-cairo' : ''}`}>
                                                <Calendar size={16} className="text-primary" />
                                                <span>{article.created_at ? new Date(article.created_at).toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', { year: "numeric", month: "long", day: "numeric" }) : ""}</span>
                                            </div>
                                            <h2 className={`font-extrabold text-2xl text-slate-900 mb-6 group-hover:text-primary transition-colors line-clamp-2 leading-tight ${language === 'ar' ? 'font-cairo' : 'font-outfit'}`}>
                                                {article.title}
                                            </h2>
                                            <div className={`mt-auto pt-4 flex items-center gap-2 text-primary font-bold opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ${language === 'ar' ? 'flex-row-reverse translate-x-2 font-cairo' : ''}`}>
                                                <span>{language === 'ar' ? 'اقرأ المزيد' : 'Lire la suite'}</span>
                                                <ArrowRight size={18} className={language === 'ar' ? 'rotate-180' : ''} />
                                            </div>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className={`mt-16 flex justify-center items-center gap-2 ${language === 'ar' ? 'font-cairo' : 'font-outfit'}`}>
                                {currentPage > 1 && (
                                    <Link 
                                        href={`/actualites?page=${currentPage - 1}${categoryFilter ? `&category=${categoryFilter}` : ''}`}
                                        className="px-4 py-2 rounded-xl border border-slate-200 hover:border-primary hover:text-primary transition-all font-bold"
                                    >
                                        {language === 'ar' ? 'السابق' : 'Précédent'}
                                    </Link>
                                )}
                                
                                <div className="flex gap-2">
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                                        <Link
                                            key={pageNum}
                                            href={`/actualites?page=${pageNum}${categoryFilter ? `&category=${categoryFilter}` : ''}`}
                                            className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold transition-all ${
                                                currentPage === pageNum 
                                                ? 'bg-primary text-white shadow-lg shadow-primary/20' 
                                                : 'bg-white border border-slate-200 hover:border-primary text-slate-600'
                                            }`}
                                        >
                                            {pageNum}
                                        </Link>
                                    ))}
                                </div>

                                {currentPage < totalPages && (
                                    <Link 
                                        href={`/actualites?page=${currentPage + 1}${categoryFilter ? `&category=${categoryFilter}` : ''}`}
                                        className="px-4 py-2 rounded-xl border border-slate-200 hover:border-primary hover:text-primary transition-all font-bold"
                                    >
                                        {language === 'ar' ? 'التالي' : 'Suivant'}
                                    </Link>
                                )}
                            </div>
                        )}
                    </>
                ) : (
                    <div className="text-center py-24 bg-slate-50 rounded-[3rem] border border-dashed border-slate-200">
                        <p className={`text-slate-500 text-xl font-medium ${language === 'ar' ? 'font-cairo' : ''}`}>
                            {language === 'ar' ? 'لا توجد مقالات متاحة حاليا.' : 'Aucun article disponible pour le moment.'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}