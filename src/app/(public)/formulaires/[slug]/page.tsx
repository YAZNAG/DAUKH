"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { useLanguageStore } from "@/store/languageStore";
import { Loader2, Send, CheckCircle2 } from "lucide-react";
import { toast } from "react-hot-toast";

export default function DynamicFormPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const { language } = useLanguageStore();
  const [form, setForm] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState<any>({});

  useEffect(() => {
    fetchForm();
  }, [slug]);

  const fetchForm = async () => {
    try {
      const { data, error } = await supabase
        .from("site_forms")
        .select("*")
        .eq("slug", slug)
        .eq("is_active", true)
        .single();
      
      if (error) throw error;
      setForm(data);
      
      // Initialize form data
      const initialData: any = {};
      data.fields.forEach((field: any) => {
        initialData[field.name] = "";
      });
      setFormData(initialData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase.from("site_submissions").insert({
        form_id: form.id,
        data: formData
      });

      if (error) throw error;
      
      toast.success(language === 'ar' ? 'تم الإرسال بنجاح' : 'Envoyé avec succès');
      setSubmitted(true);
    } catch (err: any) {
      console.error("Submission error details:", err.message || err);
      const isMissing = err.code === '42P01' || 
                       (err.message && err.message.includes("schema cache")) ||
                       err.code === 'PGRST116' ||
                       err.code === '42703';
      
      if (isMissing) {
        toast.error(language === 'ar' ? 'عذراً، النظام قيد التهيئة. يرجى المحاولة لاحقاً' : "Le système est en cours de configuration. Veuillez exécuter le script SQL.");
      } else {
        toast.error(language === 'ar' ? 'حدث خطأ' : 'Une erreur est survenue');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-primary" size={40} />
    </div>
  );

  if (!form) return (
    <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Formulaire non trouvé.</p>
    </div>
  );

  if (submitted) {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center p-4">
            <div className="bg-card p-12 rounded-3xl shadow-xl border border-primary/10 text-center max-w-lg w-full">
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} />
                </div>
                <h2 className="text-3xl font-bold mb-4 font-outfit">
                    {language === 'ar' ? 'تم الإرسال!' : 'C\'est envoyé !'}
                </h2>
                <p className="text-muted-foreground mb-8 text-lg">
                    {language === 'ar' 
                        ? 'لقد استلمنا معلوماتكم بنجاح.' 
                        : 'Nous avons bien reçu vos informations. Merci !'}
                </p>
                <button 
                    onClick={() => setSubmitted(false)}
                    className="w-full bg-primary text-white font-bold py-4 rounded-xl hover:bg-primary/90 transition-all"
                >
                    {language === 'ar' ? 'إرسال رد آخر' : 'Envoyer une autre réponse'}
                </button>
            </div>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Clean Hero Section */}
      <div className="bg-slate-50 border-b border-slate-100 py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full filter blur-[100px]" />
              <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/10 rounded-full filter blur-[100px]" />
          </div>

          <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
              <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-primary font-outfit">{form.title}</h1>
              {form.description && (
                  <p className="text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed">
                      {form.description}
                  </p>
              )}
          </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 py-16 -mt-10">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 p-8 lg:p-12 relative overflow-hidden">
            <div className="flex items-center gap-4 mb-10 border-b border-slate-100 pb-6">
                <div className="w-12 h-12 bg-primary text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                    <Send size={24} />
                </div>
                <h2 className="text-2xl font-bold text-primary">
                    {language === 'ar' ? 'استمارة' : 'FORMULAIRE'}
                </h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              {form.fields.map((field: any) => (
                <div key={field.id} className="space-y-2">
                  <label className="text-sm font-semibold text-foreground/80 ml-1 block">
                    {field.label} {field.required && "(*)"}
                  </label>
                  
                  {field.type === "textarea" ? (
                    <textarea
                      required={field.required}
                      rows={4}
                      value={formData[field.name]}
                      onChange={(e) => setFormData({...formData, [field.name]: e.target.value})}
                      className="w-full px-5 py-3.5 rounded-xl border border-primary/10 bg-background/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none text-foreground"
                    />
                  ) : field.type === "select" ? (
                    <select
                      required={field.required}
                      value={formData[field.name]}
                      onChange={(e) => setFormData({...formData, [field.name]: e.target.value})}
                      className="w-full px-5 py-3.5 rounded-xl border border-primary/10 bg-background/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-foreground"
                    >
                      <option value="">Sélectionnez une option</option>
                      {field.options?.split(",").map((opt: string) => (
                        <option key={opt.trim()} value={opt.trim()}>{opt.trim()}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={field.type === "email" ? "email" : "text"}
                      required={field.required}
                      value={formData[field.name]}
                      onChange={(e) => setFormData({...formData, [field.name]: e.target.value})}
                      className="w-full px-5 py-3.5 rounded-xl border border-primary/10 bg-background/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all text-foreground"
                    />
                  )}
                </div>
              ))}

              <div className="pt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 px-6 rounded-2xl transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-3 text-lg disabled:opacity-50"
                >
                  {submitting ? <Loader2 className="animate-spin" /> : <><Send size={20} /> Envoyer</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
