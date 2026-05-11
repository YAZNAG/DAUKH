"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import {
  Plus,
  Search,
  Eye,
  EyeOff,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface Article {
  id: number;
  title: string;
  slug: string;
  is_published: boolean;
  created_at: string;
  category_id: number | null;
  image_url: string | null;
}

const ITEMS_PER_PAGE = 15;

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all" | "published" | "draft">("all");
  const [filterCategory, setFilterCategory] = useState<number | "all">("all");
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [deleting, setDeleting] = useState<number | null>(null);

  const [dbCategories, setDbCategories] = useState<{id: number, title: string, description: string}[]>([]);

  const fetchCategories = async () => {
    const { data } = await supabase.from("categories").select("*").in("title", ["Actualités", "Annonces"]);
    setDbCategories(data || []);
  };

  const fetchArticles = async () => {
    setLoading(true);
    let query = supabase
      .from("articles")
      .select("id, title, slug, is_published, created_at, category_id, image_url", {
        count: "exact",
      })
      .not("slug", "like", "deleted-%")
      .order("created_at", { ascending: false })
      .range(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE - 1);

    if (filterStatus === "published") query = query.eq("is_published", true);
    if (filterStatus === "draft") query = query.eq("is_published", false);
    if (filterCategory !== "all") query = query.eq("category_id", filterCategory);
    if (search) query = query.ilike("title", `%${search}%`);

    const { data, count } = await query;
    setArticles(data || []);
    setTotalCount(count || 0);
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchArticles();
  }, [page, filterStatus, filterCategory, search]);

  const togglePublish = async (id: number, currentStatus: boolean) => {
    await supabase
      .from("articles")
      .update({ is_published: !currentStatus })
      .eq("id", id);
    fetchArticles();
  };

  const deleteArticle = async (id: number) => {
    if (!confirm("Êtes-vous sûr de vouloir supprimer cet article ?")) return;
    setDeleting(id);
    
    try {
      const newSlug = `deleted-${id}-${Date.now()}`;
      const { error } = await supabase.from("articles").update({
        is_published: false,
        slug: newSlug
      }).eq("id", id);
      
      if (error) {
        throw error;
      }
    } catch (error: any) {
      console.error("Delete error:", error);
      alert("Erreur lors de la suppression : " + (error?.message || "Erreur inconnue"));
    } finally {
      setDeleting(null);
      fetchArticles();
    }
  };

  const totalPages = Math.ceil(totalCount / ITEMS_PER_PAGE);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 font-[var(--font-outfit)]">
            Articles
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            {totalCount} article{totalCount !== 1 ? "s" : ""} au total
          </p>
        </div>
        <Link
          href="/admin/articles/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl font-medium text-sm hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 hover:-translate-y-0.5 self-start"
        >
          <Plus size={18} />
          Nouvel article
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Rechercher un article..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(0);
              }}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
            />
          </div>
          <div className="flex gap-2">
            {(["all", "published", "draft"] as const).map((status) => (
              <button
                key={status}
                onClick={() => {
                  setFilterStatus(status);
                  setPage(0);
                }}
                className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                  filterStatus === status
                    ? "bg-primary text-white shadow-lg shadow-primary/20"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                {status === "all"
                  ? "Tous"
                  : status === "published"
                  ? "Publiés"
                  : "Brouillons"}
              </button>
            ))}
          </div>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => { setFilterCategory("all"); setPage(0); }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
              filterCategory === "all"
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            Toutes catégories
          </button>
          {dbCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setFilterCategory(cat.id); setPage(0); }}
              className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                filterCategory === cat.id
                  ? 'bg-primary text-white ring-2 ring-offset-1 ring-current'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm">
        {loading ? (
          <div className="px-6 py-16 text-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-sm text-gray-400 mt-4">Chargement...</p>
          </div>
        ) : articles.length === 0 ? (
          <div className="px-6 py-16 text-center text-gray-400 text-sm">
            Aucun article trouvé
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Titre
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                      Catégorie
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Statut
                    </th>
                    <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                      Date
                    </th>
                    <th className="px-6 py-3.5 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {articles.map((article) => {
                    const category = dbCategories.find(c => c.id === article.category_id);
                    return (
                      <tr
                        key={article.id}
                        className="hover:bg-gray-50/50 transition-colors group"
                      >
                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-gray-900 truncate max-w-xs">
                            {article.title}
                          </p>
                        </td>
                        <td className="px-6 py-4 hidden lg:table-cell">
                          {category ? (
                            <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200`}>
                              {category.title}
                            </span>
                          ) : (
                            <span className="text-xs text-gray-300">—</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            onClick={() =>
                              togglePublish(article.id, article.is_published)
                            }
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer transition-all hover:scale-105 ${
                              article.is_published
                                ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                                : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                            }`}
                          >
                            {article.is_published ? (
                              <Eye size={12} />
                            ) : (
                              <EyeOff size={12} />
                            )}
                            {article.is_published ? "Publié" : "Brouillon"}
                          </button>
                        </td>
                        <td className="px-6 py-4 hidden sm:table-cell">
                          <p className="text-xs text-gray-400">
                            {new Date(article.created_at).toLocaleDateString(
                              "fr-FR",
                              {
                                day: "numeric",
                                month: "short",
                                year: "numeric",
                              }
                            )}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              href={`/admin/articles/${article.id}/edit`}
                              className="p-2 rounded-lg hover:bg-primary/10 text-gray-400 hover:text-primary transition-all"
                            >
                              <Pencil size={15} />
                            </Link>
                            <button
                              onClick={() => deleteArticle(article.id)}
                              disabled={deleting === article.id}
                              className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all disabled:opacity-50"
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                <p className="text-xs text-gray-400">
                  Page {page + 1} sur {totalPages}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setPage(Math.max(0, page - 1))}
                    disabled={page === 0}
                    className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-30 disabled:hover:bg-white transition-all"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    onClick={() =>
                      setPage(Math.min(totalPages - 1, page + 1))
                    }
                    disabled={page >= totalPages - 1}
                    className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-30 disabled:hover:bg-white transition-all"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
