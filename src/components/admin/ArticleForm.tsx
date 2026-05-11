"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import { Save, ArrowLeft, ImageIcon, UploadCloud, Languages } from "lucide-react";
import Link from "next/link";
import { CATEGORIES } from "@/lib/categories";
import RichTextEditor from "./RichTextEditor";

interface ArticleData {
  title: string;
  slug: string;
  content_intro: string;
  content_full: string;
  category_id: number | null;
  image_url: string;
  is_published: boolean;
  language: string;
}

interface ArticleFormProps {
  initialData?: ArticleData & { id?: number };
  isEditing?: boolean;
}

const translations = {
  fr: {
    back: "Retour aux articles",
    title: "Titre",
    titlePlaceholder: "Titre de l'article...",
    slug: "Slug (URL)",
    intro: "Introduction",
    preview: "Aperçu",
    editor: "Éditeur",
    introPlaceholder: "Introduction / résumé de l'article...",
    nothingToPreview: "Rien à prévisualiser",
    fullContent: "Contenu complet",
    fullContentPlaceholder: "Contenu complet de l'article...",
    publication: "Publication",
    published: "Publié",
    draft: "Brouillon",
    saving: "Enregistrement...",
    update: "Mettre à jour",
    create: "Créer l'article",
    language: "Langue",
    category: "Catégorie",
    noCategory: "— Aucune catégorie —",
    image: "Image",
    uploading: "Upload en cours...",
    uploadPrompt: "Cliquez pour uploader une image depuis votre PC",
    orUrl: "Ou URL :",
    deleteImage: "Supprimer l'image",
    noImage: "Aucune image sélectionnée",
    uploadError: "Erreur lors de l'upload de l'image. Veuillez réessayer.",
    saveError: "Erreur lors de l'enregistrement de l'article : ",
    unknownError: "Erreur inconnue"
  },
  ar: {
    back: "العودة إلى المقالات",
    title: "العنوان",
    titlePlaceholder: "عنوان المقال...",
    slug: "الرابط الدائم (URL)",
    intro: "المقدمة",
    preview: "معاينة",
    editor: "المحرر",
    introPlaceholder: "مقدمة / ملخص المقال...",
    nothingToPreview: "لا يوجد شيء للمعاينة",
    fullContent: "المحتوى الكامل",
    fullContentPlaceholder: "المحتوى الكامل للمقال...",
    publication: "النشر",
    published: "منشور",
    draft: "مسودة",
    saving: "جاري الحفظ...",
    update: "تحديث",
    create: "إنشاء المقال",
    language: "اللغة",
    category: "الفئة",
    noCategory: "— بدون فئة —",
    image: "الصورة",
    uploading: "جاري الرفع...",
    uploadPrompt: "انقر لرفع صورة من حاسوبك",
    orUrl: "أو أضف رابط :",
    deleteImage: "حذف الصورة",
    noImage: "لم يتم تحديد أي صورة",
    uploadError: "حدث خطأ أثناء رفع الصورة. يرجى المحاولة مرة أخرى.",
    saveError: "خطأ أثناء حفظ المقال: ",
    unknownError: "خطأ غير معروف"
  }
};

export default function ArticleForm({
  initialData,
  isEditing = false,
}: ArticleFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [dbCategories, setDbCategories] = useState<{id: number, title: string, description: string}[]>([]);
  

  useEffect(() => {
    supabase.from("categories").select("*").in("title", ["Actualités", "Annonces"]).then(({ data }) => {
      setDbCategories(data || []);
    });
  }, []);

  const [form, setForm] = useState<ArticleData>({
    title: initialData?.title || "",
    slug: initialData?.slug || "",
    content_intro: initialData?.content_intro || "",
    content_full: initialData?.content_full || "",
    category_id: initialData?.category_id || null,
    image_url: initialData?.image_url || "",
    is_published: initialData?.is_published ?? false,
    language: initialData?.language || "fr",
  });

  const t = translations[form.language as keyof typeof translations];
  const isAr = form.language === "ar";

  // auto-generate slug from title
  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[àâäã]/g, "a")
      .replace(/[éèêë]/g, "e")
      .replace(/[îï]/g, "i")
      .replace(/[ôö]/g, "o")
      .replace(/[ùûü]/g, "u")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9\u0600-\u06FF]+/g, "-")
      .replace(/^-|-$/g, "");
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingImage(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");
      const data = await res.json();
      
      setForm((prev) => ({ ...prev, image_url: data.url }));
    } catch (error) {
      console.error(error);
      alert(t.uploadError);
    } finally {
      setUploadingImage(false);
    }
  };

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: isEditing ? prev.slug : generateSlug(title),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) return;

    setSaving(true);

    try {
      // On retire temporairement le champ 'language' de l'envoi car la colonne manque en base
      const { language, ...formDataWithoutLang } = form;

      if (isEditing && initialData?.id) {
        const { error } = await supabase.from("articles").update(formDataWithoutLang).eq("id", initialData.id);
        if (error) throw error;
      } else {
        const { data: maxIdData } = await supabase
          .from("articles")
          .select("id")
          .order("id", { ascending: false })
          .limit(1);
        
        const nextId = (maxIdData?.[0]?.id || 0) + 1;
        const dataToInsert = { ...formDataWithoutLang, id: nextId } as any;

        const { error } = await supabase.from("articles").insert(dataToInsert);
        if (error) throw error;
      }
      router.push("/admin/articles");
      router.refresh();
    } catch (error: any) {
      console.error("Error saving article:", error);
      alert(t.saveError + (error?.message || t.unknownError));
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`space-y-6 max-w-5xl ${isAr ? 'font-cairo' : ''}`} dir={isAr ? "rtl" : "ltr"}>
      {/* Back button */}
      <Link
        href="/admin/articles"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors mb-2"
      >
        <ArrowLeft size={16} className={isAr ? "rotate-180" : ""} />
        {t.back}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Title */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t.title}
            </label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder={t.titlePlaceholder}
              required
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-base font-semibold text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all shadow-inner placeholder:text-gray-400"
            />
            <div className="mt-2">
              <label className="block text-xs font-medium text-gray-400 mb-1">
                {t.slug}
              </label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, slug: e.target.value }))
                }
                dir="ltr"
                className={`w-full px-4 py-2 border-2 border-gray-300 rounded-xl text-sm font-mono text-gray-700 bg-gray-100 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all shadow-inner ${isAr ? 'text-right' : ''}`}
              />
            </div>
          </div>

          {/* Introduction */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-semibold text-gray-700">
                {t.intro}
              </label>
            </div>
            <RichTextEditor
              value={form.content_intro}
              onChange={(val) => setForm((prev) => ({ ...prev, content_intro: val }))}
              placeholder={t.introPlaceholder}
              isAr={isAr}
            />
          </div>

          {/* Full content */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t.fullContent}
            </label>
            <RichTextEditor
              value={form.content_full}
              onChange={(val) => setForm((prev) => ({ ...prev, content_full: val }))}
              placeholder={t.fullContentPlaceholder}
              isAr={isAr}
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Language First! */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Languages size={16} className="text-gray-500" />
              <label className="text-sm font-semibold text-gray-700">
                {t.language}
              </label>
            </div>
            <div className={`flex gap-2 ${isAr ? 'flex-row-reverse' : ''}`} dir="ltr">
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, language: "fr" }))}
                className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 border-2 ${
                  form.language === "fr"
                    ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                🇫🇷 Français
              </button>
              <button
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, language: "ar" }))}
                className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 border-2 ${
                  form.language === "ar"
                    ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:border-primary hover:text-primary"
                }`}
              >
                🇲🇦 العربية
              </button>
            </div>
          </div>

          {/* Publish / Save */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-gray-700">
              {t.publication}
            </h3>
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input
                  type="checkbox"
                  checked={form.is_published}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      is_published: e.target.checked,
                    }))
                  }
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary" />
              </div>
              <span className="text-sm text-gray-600 group-hover:text-gray-900 transition-colors">
                {form.is_published ? t.published : t.draft}
              </span>
            </label>

            <button
              type="submit"
              disabled={saving || !form.title.trim()}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl font-medium text-sm hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 disabled:opacity-50 disabled:hover:shadow-none"
            >
              <Save size={16} />
              {saving
                ? t.saving
                : isEditing
                ? t.update
                : t.create}
            </button>
          </div>

          {/* Category */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              {t.category}
            </label>
            <select
              value={form.category_id || ""}
              onChange={(e) =>
                setForm((prev) => ({
                  ...prev,
                  category_id: e.target.value ? parseInt(e.target.value) : null,
                }))
              }
              className={`w-full px-4 py-2.5 border-2 border-gray-300 rounded-xl text-sm font-medium text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all shadow-inner appearance-none cursor-pointer ${isAr ? 'text-right' : ''}`}
            >
              <option value="">{t.noCategory}</option>
              {dbCategories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {isAr && cat.description ? cat.description : cat.title}
                </option>
              ))}
            </select>
            {form.category_id && (
              <div className="mt-2">
                {(() => {
                  const cat = dbCategories.find(c => c.id === form.category_id);
                  return cat ? (
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200`}>
                      {isAr && cat.description ? cat.description : cat.title}
                    </span>
                  ) : null;
                })()}
              </div>
            )}
          </div>

          {/* Image */}
          <div className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              {t.image}
            </label>
            <div className="flex flex-col gap-4">
              <label className="relative flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center px-4">
                  <UploadCloud className="w-8 h-8 mb-2 text-gray-400" />
                  <p className="text-sm text-gray-500 font-medium whitespace-pre-line">
                    {uploadingImage ? t.uploading : t.uploadPrompt}
                  </p>
                </div>
                <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} disabled={uploadingImage} />
              </label>
              
              <div className="flex items-center gap-2 w-full">
                <span className="text-sm text-gray-400 shrink-0">{t.orUrl}</span>
                <input
                  type="text"
                  value={form.image_url}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, image_url: e.target.value }))
                  }
                  dir="ltr"
                  placeholder="/images/mon-image.jpg"
                  className={`flex-1 px-4 py-2 border-2 border-gray-300 rounded-xl text-sm font-medium text-gray-900 bg-gray-50 focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/20 focus:border-primary transition-all shadow-inner placeholder:text-gray-400 ${isAr ? 'text-right' : ''}`}
                />
              </div>
            </div>

            {form.image_url && (
              <div className="mt-4 rounded-xl overflow-hidden border border-gray-200 bg-gray-50 relative group">
                <img
                  src={form.image_url}
                  alt="Preview"
                  className="w-full h-32 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <button
                  type="button"
                  onClick={() => setForm((prev) => ({ ...prev, image_url: "" }))}
                  className="absolute top-2 right-2 bg-red-500/90 text-white w-8 h-8 flex items-center justify-center rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600 shadow-sm"
                  title={t.deleteImage}
                >
                  X
                </button>
              </div>
            )}
            {!form.image_url && (
              <div className="mt-4 rounded-xl border-2 border-dashed border-gray-200 p-6 text-center">
                <ImageIcon size={24} className="mx-auto text-gray-300 mb-1" />
                <p className="text-xs text-gray-400">{t.noImage}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </form>
  );
}
