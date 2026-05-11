import { supabase } from "@/lib/supabase";
import DashboardStats from "@/components/admin/DashboardStats";
import Link from "next/link";
import { Plus, ExternalLink, FileText, Eye, EyeOff } from "lucide-react";


export const revalidate = 0; // Always fetch fresh data

const KNOWN_PAGE_SLUGS = [
  "creation-de-l-agence",
  "missions",
  "organigramme",
  "mot-du-directeur",
  "zone-d-action",
  "documents-d-urbanisme",
  "autorisations-de-construire",
  "procedures-d-autorisation",
  "planification-urbaine",
  "etudes-urbanistiques",
  "dahirs",
  "decrets",
  "arretes",
  "circulaires",
  "services-en-ligne",
];

export default async function AdminDashboard() {
  // Fetch stats (exact counts separated)
  const [
    { count: totalArticles },
    { count: publishedArticles },
    { count: totalLegacyMessages },
    { count: totalContactSubmissions },
    { count: totalSiteMessages },
    { data: recentArticles },
  ] = await Promise.all([
    supabase
      .from("articles")
      .select("*", { count: "exact", head: true })
      .filter("slug", "not.in", `(${KNOWN_PAGE_SLUGS.join(",")})`)
      .not("slug", "like", "deleted-%"),
    supabase
      .from("articles")
      .select("*", { count: "exact", head: true })
      .eq("is_published", true)
      .filter("slug", "not.in", `(${KNOWN_PAGE_SLUGS.join(",")})`)
      .not("slug", "like", "deleted-%"),
    supabase.from("messages").select("*", { count: "exact", head: true }),
    supabase.from("contact_submissions").select("*", { count: "exact", head: true }),
    supabase.from("site_submissions").select("*", { count: "exact", head: true }).eq("form_id", "contact"),
    supabase
      .from("articles")
      .select("id, title, slug, is_published, created_at, category_id")
      .filter("slug", "not.in", `(${KNOWN_PAGE_SLUGS.join(",")})`)
      .not("slug", "like", "deleted-%")
      .order("created_at", { ascending: false })
      .limit(8),
  ]);

  const { data: dbCategoriesData } = await supabase.from("categories").select("*").in("title", ["Actualités", "Annonces"]);
  const dbCategories = dbCategoriesData || [];

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <DashboardStats
        totalArticles={totalArticles || 0}
        publishedArticles={publishedArticles || 0}
        totalCategories={dbCategories.length}
        totalMessages={(totalLegacyMessages || 0) + (totalContactSubmissions || 0) + (totalSiteMessages || 0)}
      />

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <Link
          href="/admin/articles/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl font-medium text-sm hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 hover:-translate-y-0.5"
        >
          <Plus size={18} />
          Nouvel article
        </Link>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-gray-700 rounded-xl font-medium text-sm border border-gray-200 hover:border-primary hover:text-primary transition-all duration-200"
        >
          <ExternalLink size={18} />
          Voir le site
        </Link>
      </div>

      {/* Recent Articles */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900 font-[var(--font-outfit)]">
            Articles récents
          </h2>
          <Link
            href="/admin/articles"
            className="text-sm text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Voir tout →
          </Link>
        </div>
        <div className="divide-y divide-gray-50">
          {recentArticles && recentArticles.length > 0 ? (
            recentArticles.map((article: any) => {
              const category = dbCategories.find((c: any) => c.id === article.category_id);
              return (
                <div
                  key={article.id}
                  className="px-6 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors group"
                >
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <FileText size={16} className="text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium text-gray-900 truncate">
                        {article.title}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5">
                        <p className="text-xs text-gray-400">
                          {new Date(article.created_at).toLocaleDateString("fr-FR", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </p>
                        {category && (
                          <span className={`inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-gray-100 text-gray-700`}>
                            {category.title}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${
                        article.is_published
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {article.is_published ? (
                        <Eye size={12} />
                      ) : (
                        <EyeOff size={12} />
                      )}
                      {article.is_published ? "Publié" : "Brouillon"}
                    </span>
                    <Link
                      href={`/admin/articles/${article.id}/edit`}
                      className="text-xs text-gray-400 hover:text-primary font-medium opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all"
                    >
                      Modifier
                    </Link>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="px-6 py-12 text-center text-gray-400 text-sm">
              Aucun article trouvé
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
