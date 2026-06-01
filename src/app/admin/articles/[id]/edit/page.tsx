"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import ArticleForm from "@/components/admin/ArticleForm";

export default function EditArticlePage() {
  const params = useParams<{ id?: string }>();
  const id = params?.id ?? "";
  const [article, setArticle] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      const { data } = await supabase
        .from("articles")
        .select("*")
        .eq("id", parseInt(id))
        .single();
      setArticle(data);
      setLoading(false);
    };
    fetchArticle();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="text-center py-20 text-gray-400">
        Article non trouvé
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 font-[var(--font-outfit)] mb-6">
        Modifier l&apos;article
      </h2>
      <ArticleForm
        initialData={{
          id: article.id,
          title: article.title || "",
          slug: article.slug || "",
          content_intro: article.content_intro || "",
          content_full: article.content_full || "",
          category_id: article.category_id || null,
          image_url: article.image_url || "",
          is_published: article.is_published ?? false,
          language: article.language || "fr",
        }}
        isEditing
      />
    </div>
  );
}
