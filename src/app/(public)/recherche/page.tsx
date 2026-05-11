import { supabase } from "@/lib/supabase";
import { cookies } from "next/headers";
import { Search } from "lucide-react";
import Link from "next/link";
import { cleanTitle, extractFirstImageUrl } from "@/lib/utils";
import Image from "next/image";
import navMenuData from "@/data/nav-menu.json";

export const metadata = {
  title: "Recherche - Agence Urbaine de Dakhla",
  description: "Résultats de recherche sur le portail de l'Agence Urbaine de Dakhla",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }> | { q?: string };
}) {
  const resolvedParams = await searchParams;
  const q = resolvedParams.q || "";

  const cookieStore = await cookies();
  const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";
  const isAr = language === 'ar';

  let results: any[] = [];

  if (q.trim()) {
    // Basic search in articles table matching title or content
    const { data } = await supabase
      .from("articles")
      .select("id, title, slug, content_intro, created_at, image_url, content_full")
      .eq("is_published", true)
      .or(`title.ilike.%${q}%,content_intro.ilike.%${q}%,content_full.ilike.%${q}%`)
      .order("created_at", { ascending: false })
      .limit(20);

    results = data || [];
  }

  // Format article results
  let formattedResults = results.map(article => {
    let imageUrl = article.image_url;
    if (!imageUrl || imageUrl.trim() === '') {
      imageUrl = extractFirstImageUrl(article.content_intro) || extractFirstImageUrl(article.content_full) || '/images/au_dakhla_logo.png';
    }

    return {
      ...article,
      href: `/article/${article.slug}`,
      title: cleanTitle(article.title),
      image_url: imageUrl
    };
  });

  // Search in static pages (navigation menu)
  if (q.trim()) {
    const qLower = q.toLowerCase();
    const staticPages = navMenuData.items.filter(item => 
      (item.label && item.label.toLowerCase().includes(qLower)) || 
      (item.label_ar && item.label_ar.includes(qLower))
    ).map(item => ({
      id: `nav-${item.id}`,
      href: item.href,
      title: isAr ? item.label_ar : item.label,
      content_intro: isAr ? "صفحة على الموقع" : "Page du site",
      image_url: "/images/au_dakhla_logo.png"
    }));

    formattedResults = [...staticPages, ...formattedResults];
  }

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className={`container mx-auto px-4 lg:px-8 max-w-5xl ${isAr ? 'rtl' : 'ltr'}`}>
        
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary mb-6">
            <Search size={32} />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-outfit mb-4">
            {isAr ? "نتائج البحث" : "Résultats de recherche"}
          </h1>
          <p className="text-lg text-slate-600 font-medium">
            {q ? (
              isAr ? `البحث عن "${q}"` : `Recherche pour "${q}"`
            ) : (
              isAr ? "يرجى إدخال كلمة للبحث" : "Veuillez entrer un terme de recherche"
            )}
          </p>
        </div>

        {/* Results List */}
        {q.trim() && (
          <div className="space-y-6">
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider">
              {formattedResults.length} {isAr ? "نتيجة" : (formattedResults.length > 1 ? "résultats trouvés" : "résultat trouvé")}
            </p>

            {formattedResults.length > 0 ? (
              <div className="grid grid-cols-1 gap-6">
                {formattedResults.map((article) => (
                  <Link 
                    key={article.id} 
                    href={article.href}
                    className="flex flex-col sm:flex-row bg-white border border-slate-200 rounded-2xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                  >
                    <div className="sm:w-1/4 h-48 sm:h-auto relative bg-slate-100 overflow-hidden shrink-0">
                      <Image 
                        src={article.image_url} 
                        alt={article.title} 
                        fill 
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-center">
                      <h2 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors mb-3 line-clamp-2 leading-snug">
                        {article.title}
                      </h2>
                      {article.content_intro && (
                        <div 
                          className="text-slate-600 line-clamp-2 text-sm leading-relaxed"
                          dangerouslySetInnerHTML={{ __html: article.content_intro }}
                        />
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 shadow-sm">
                <p className="text-slate-500 text-lg">
                  {isAr 
                    ? "لم يتم العثور على أية نتائج تطابق بحثك. حاول استخدام كلمات مختلفة."
                    : "Aucun résultat trouvé pour votre recherche. Essayez d'utiliser des termes différents."}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
