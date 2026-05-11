"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Plus, Pencil, Trash2, Tag, Search, AlertCircle } from "lucide-react";

interface Category {
  id: number;
  title: string;
  slug: string;
  description: string;
  is_active: boolean;
  created_at: string;
}

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formLang, setFormLang] = useState<"fr" | "ar">("fr");
  
  const [form, setForm] = useState<{id?: number, title: string, slug: string, description: string}>({
    title: "",
    slug: "",
    description: ""
  });

  const fetchCategories = async () => {
    setLoading(true);
    const { data } = await supabase
      .from("categories")
      .select("*")
      .in("title", ["Actualités", "Annonces"])
      .order("created_at", { ascending: false });
    
    setCategories(data || []);
    setLoading(false);
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // auto-generate slug
  const generateSlug = (title: string) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  };

  const handleTitleChange = (t: string) => {
    setForm(prev => ({ ...prev, title: t, slug: prev.id ? prev.slug : generateSlug(t) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.slug.trim()) return;

    setSaving(true);
    try {
      if (form.id) {
        const { error } = await supabase.from("categories").update({
          title: form.title,
          slug: form.slug,
          description: form.description
        }).eq("id", form.id);
        if (error) throw error;
      } else {
        // Obtenir le dernier ID pour générer le suivant (problème d'auto-increment sur supabase)
        const { data: maxItems } = await supabase
          .from("categories")
          .select("id")
          .order("id", { ascending: false })
          .limit(1);
        
        const nextId = maxItems && maxItems.length > 0 ? maxItems[0].id + 1 : 1;

        const { error } = await supabase.from("categories").insert({
          id: nextId,
          title: form.title,
          slug: form.slug,
          description: form.description,
          is_active: true
        });
        if (error) throw error;
      }
      
      setIsModalOpen(false);
      fetchCategories();
    } catch (error: any) {
      console.error(error);
      alert("Erreur: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteCategory = async (id: number) => {
    if (!confirm("Voulez-vous vraiment supprimer cette catégorie ?")) return;
    try {
      const { error } = await supabase.from("categories").delete().eq("id", id);
      if (error) throw error;
      fetchCategories();
    } catch (error: any) {
      alert("Impossible de supprimer la catégorie (elle est peut-être utilisée par des articles).");
    }
  };

  const openNewModal = () => {
    setForm({ title: "", slug: "", description: "" });
    setFormLang("fr");
    setIsModalOpen(true);
  };

  const openEditModal = (cat: Category) => {
    setForm({ id: cat.id, title: cat.title, slug: cat.slug, description: cat.description || "" });
    setFormLang("fr");
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 font-outfit">
            Catégories
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            Gérez les catégories de vos articles
          </p>
        </div>
        <button
          onClick={openNewModal}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl font-medium text-sm hover:shadow-lg hover:shadow-primary/25 transition-all duration-200"
        >
          <Plus size={18} />
          Nouvelle catégorie
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm">
        {loading ? (
          <div className="px-6 py-16 text-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : categories.length === 0 ? (
          <div className="px-6 py-16 text-center text-gray-400 text-sm">
            Aucune catégorie
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase">Titre (FR)</th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase">Titre (AR)</th>
                  <th className="px-6 py-3.5 text-left text-xs font-semibold text-gray-500 uppercase">Slug</th>
                  <th className="px-6 py-3.5 text-right text-xs font-semibold text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {categories.map((cat) => (
                  <tr key={cat.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-medium text-gray-900">{cat.title}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-gray-500 text-sm font-cairo" dir="rtl">{cat.description || "—"}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-2 py-1 rounded bg-gray-100 text-gray-600 text-xs font-mono">
                        {cat.slug}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => openEditModal(cat)} className="p-2 rounded-lg hover:bg-primary/10 text-gray-400 hover:text-primary transition-all">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => deleteCategory(cat.id)} className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h3 className={`text-lg font-semibold text-gray-900 flex items-center gap-2 ${formLang === 'ar' ? 'font-cairo flex-row-reverse' : ''}`}>
                <Tag size={18} className="text-primary" />
                {formLang === 'ar' 
                  ? (form.id ? "تعديل الفئة" : "فئة جديدة") 
                  : (form.id ? "Modifier la catégorie" : "Nouvelle catégorie")
                }
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-1">
                ✕
              </button>
            </div>
            
            {/* Language Tabs */}
            <div className="flex border-b border-gray-100 bg-gray-50/30">
              <button
                onClick={() => setFormLang("fr")}
                className={`flex-1 py-3 text-sm font-bold transition-all ${
                  formLang === "fr"
                    ? "text-primary border-b-2 border-primary bg-white"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                🇫🇷 Français
              </button>
              <button
                onClick={() => setFormLang("ar")}
                className={`flex-1 py-3 text-sm font-bold transition-all font-cairo ${
                  formLang === "ar"
                    ? "text-primary border-b-2 border-primary bg-white"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                }`}
              >
                🇲🇦 العربية
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {formLang === 'fr' ? (
                <>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Titre (Français)</label>
                    <input
                      type="text"
                      required
                      value={form.title}
                      onChange={(e) => handleTitleChange(e.target.value)}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl text-sm focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all"
                      placeholder="Ex: Actualités"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Slug (URL)</label>
                    <input
                      type="text"
                      required
                      value={form.slug}
                      onChange={(e) => setForm(p => ({...p, slug: e.target.value}))}
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl text-sm font-mono focus:border-primary outline-none transition-all bg-gray-50 text-gray-500"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div dir="rtl">
                    <label className="block text-sm font-semibold text-gray-700 mb-1 font-cairo">العنوان (بالعربية)</label>
                    <input
                      type="text"
                      value={form.description}
                      onChange={(e) => setForm(p => ({...p, description: e.target.value}))}
                      dir="rtl"
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl text-sm font-cairo focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all text-right"
                      placeholder="Ex: أخبار"
                    />
                  </div>
                  <div dir="rtl">
                    <label className="block text-sm font-semibold text-gray-700 mb-1 font-cairo">الرابط (Slug)</label>
                    <input
                      type="text"
                      required
                      value={form.slug}
                      onChange={(e) => setForm(p => ({...p, slug: e.target.value}))}
                      dir="ltr"
                      className="w-full px-4 py-2 border-2 border-gray-200 rounded-xl text-sm font-mono focus:border-primary outline-none transition-all bg-gray-50 text-gray-500 text-right"
                    />
                  </div>
                </>
              )}

              <div className={`pt-2 flex gap-3 border-t border-gray-100 mt-6 ${formLang === 'ar' ? 'flex-row-reverse' : 'justify-end'}`}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className={`px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all ${formLang === 'ar' ? 'font-cairo' : ''}`}
                >
                  {formLang === 'ar' ? 'إلغاء' : 'Annuler'}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className={`px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-xl transition-all shadow-lg shadow-primary/20 disabled:opacity-50 ${formLang === 'ar' ? 'font-cairo' : ''}`}
                >
                  {saving 
                    ? (formLang === 'ar' ? "جاري الحفظ..." : "Enregistrement...") 
                    : (formLang === 'ar' ? "حفظ" : "Enregistrer")
                  }
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
