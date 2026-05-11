"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { FileText, Pencil, Eye, EyeOff } from "lucide-react";

interface PageItem {
  id: number;
  title: string;
  slug: string;
  is_published: boolean;
  created_at: string;
}

const KNOWN_PAGE_SLUGS = [
  "creation-de-l-agence",
  "missions",
  "organigramme",
  "mot-du-directeur",
  "zone-d-action",
];

export default function AdminPresentationPage() {
  const [pages, setPages] = useState<PageItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPages = async () => {
      const { data } = await supabase
        .from("articles")
        .select("id, title, slug, is_published, created_at")
        .in("slug", KNOWN_PAGE_SLUGS)
        .order("title");
      setPages(data || []);
      setLoading(false);
    };
    fetchPages();
  }, []);

  const togglePublish = async (id: number, current: boolean) => {
    await supabase
      .from("articles")
      .update({ is_published: !current })
      .eq("id", id);
    setPages((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, is_published: !current } : p
      )
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 font-[var(--font-outfit)]">
          Présentation
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          Gérez le contenu des pages de présentation
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm">
        {loading ? (
          <div className="px-6 py-16 text-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : pages.length === 0 ? (
          <div className="px-6 py-16 text-center text-gray-400 text-sm">
            <p>Aucune page trouvée.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {pages.map((page) => (
              <div
                key={page.id}
                className="px-6 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors group"
              >
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <FileText size={16} className="text-primary" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium text-gray-900 truncate">
                      {page.title}
                    </h3>
                    <p className="text-xs text-gray-400 font-mono mt-0.5">
                      /{page.slug}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => togglePublish(page.id, page.is_published)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium cursor-pointer transition-all hover:scale-105 ${
                      page.is_published
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {page.is_published ? <Eye size={12} /> : <EyeOff size={12} />}
                    {page.is_published ? "Publié" : "Brouillon"}
                  </button>
                  <Link
                    href={`/admin/articles/${page.id}/edit`}
                    className="p-2 rounded-lg hover:bg-primary/10 text-gray-400 hover:text-primary transition-all opacity-0 group-hover:opacity-100"
                  >
                    <Pencil size={15} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
