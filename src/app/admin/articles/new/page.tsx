import ArticleForm from "@/components/admin/ArticleForm";

export default function NewArticlePage() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 font-[var(--font-outfit)] mb-6">
        Nouvel article
      </h2>
      <ArticleForm />
    </div>
  );
}
