"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { supabase } from "@/lib/supabase";
import { useLanguageStore } from "@/store/languageStore";

export default function ContactForm() {
    const { t, language } = useLanguageStore();
    const isAr = language === 'ar';
    
    const [formData, setFormData] = useState({
      nom: "",
      email: "",
      sujet: "",
      message: "",
      reference: "",
      province: "",
      commune: "",
      projectNature: "",
      phone: ""
    });
    
    const [file, setFile] = useState<File | null>(null);
    const [errorMessage, setErrorMessage] = useState("");
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setStatus('loading');
      setErrorMessage('');

      const data = new FormData();
      data.append('nom', formData.nom);
      data.append('email', formData.email);
      data.append('sujet', formData.sujet);
      data.append('message', formData.message);
      data.append('reference', formData.reference);
      data.append('province', formData.province);
      data.append('commune', formData.commune);
      data.append('projectNature', formData.projectNature);
      data.append('phone', formData.phone);
      if (file) {
        data.append('attachment', file);
      }

      try {
        const res = await fetch('/api/enote-contact', {
          method: 'POST',
          body: data,
        });
        const json = await res.json();
        if (json.success) {
          setStatus('success');
          setFormData({ nom: "", email: "", sujet: "", message: "", reference: "", province: "", commune: "", projectNature: "", phone: "" });
          setFile(null);
        } else {
          setStatus('error');
          setErrorMessage(json.error || 'Une erreur est survenue.');
        }
      } catch (err: any) {
        console.error('Submission error:', err);
        setStatus('error');
        setErrorMessage(err.message || 'Une erreur est survenue.');
      }
    };

    if (status === 'success') {
        return (
            <div className="bg-white rounded-[2.5rem] md:rounded-[3rem] shadow-2xl shadow-slate-200/60 border border-slate-100 p-10 lg:p-14 text-center space-y-6">
                <CheckCircle2 size={80} className="mx-auto text-green-500 animate-bounce" />
                <h3 className="text-3xl font-bold text-slate-900 font-outfit">
                    {isAr ? 'شكراً لك!' : 'Merci !'}
                </h3>
                <p className="text-slate-600 text-lg">
                    {isAr ? 'تم إرسال رسالتك بنجاح. سنرد عليك في أقرب وقت ممكن.' : 'Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.'}
                </p>
                <button 
                    onClick={() => setStatus('idle')}
                    className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all"
                >
                    {isAr ? 'إرسال رسالة أخرى' : 'Envoyer un autre message'}
                </button>
            </div>
        );
    }

    return (
        <div className="bg-white rounded-[2.5rem] md:rounded-[3rem] shadow-2xl shadow-slate-200/60 border border-slate-100 p-6 md:p-10 lg:p-14 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -mr-20 -mt-20 transition-transform duration-700 group-hover:scale-150" />

            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-10 font-outfit relative z-10 flex items-center gap-4">
                <Send size={32} className="text-primary" />
                {t("cnt_form_title")}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label htmlFor="nom" className="text-base font-bold text-slate-700 ml-1 block">{t("cnt_form_name")}</label>
                    <input
                      required
                      type="text"
                      id="nom"
                      value={formData.nom}
                      onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 text-lg"
                      placeholder={t("cnt_form_name_ph")}
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="email" className="text-base font-bold text-slate-700 ml-1 block">{t("cnt_form_email")}</label>
                    <input
                      required
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 text-lg"
                      placeholder={t("cnt_form_email_ph")}
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="reference" className="text-base font-bold text-slate-700 ml-1 block">Référence foncière</label>
                    <input
                      required
                      type="text"
                      id="reference"
                      value={formData.reference}
                      onChange={(e) => setFormData({ ...formData, reference: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 text-lg"
                      placeholder="Ex: 10405"
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="province" className="text-base font-bold text-slate-700 ml-1 block">Province</label>
                    <input
                      required
                      type="text"
                      id="province"
                      value={formData.province}
                      onChange={(e) => setFormData({ ...formData, province: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 text-lg"
                      placeholder="Ex: Aousserd"
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="commune" className="text-base font-bold text-slate-700 ml-1 block">Commune</label>
                    <input
                      required
                      type="text"
                      id="commune"
                      value={formData.commune}
                      onChange={(e) => setFormData({ ...formData, commune: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 text-lg"
                      placeholder="Ex: Bir Gandouz"
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="projectNature" className="text-base font-bold text-slate-700 ml-1 block">Nature du projet</label>
                    <input
                      required
                      type="text"
                      id="projectNature"
                      value={formData.projectNature}
                      onChange={(e) => setFormData({ ...formData, projectNature: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 text-lg"
                      placeholder="Ex: Construction"
                    />
                  </div>
                  <div className="space-y-3">
                    <label htmlFor="phone" className="text-base font-bold text-slate-700 ml-1 block">Téléphone</label>
                    <input
                      required
                      type="text"
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 text-lg"
                      placeholder="Ex: +212..."
                    />
                  </div>
                </div>
                <div className="space-y-3 mt-6">
                  <label className="text-base font-bold text-slate-700 block">Pièce jointe (optionnelle)</label>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    className="w-full"
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="sujet" className="text-base font-bold text-slate-700 ml-1 block">{t("cnt_form_subject")}</label>
                  <input
                    required
                    type="text"
                    id="sujet"
                    value={formData.sujet}
                    onChange={(e) => setFormData({ ...formData, sujet: e.target.value })}
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 text-lg"
                    placeholder={t("cnt_form_subject_ph")}
                  />
                </div>
                <div className="space-y-3">
                  <label htmlFor="message" className="text-base font-bold text-slate-700 ml-1 block">{t("cnt_form_msg")}</label>
                  <textarea
                    required
                    id="message"
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-6 py-4 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none placeholder:text-slate-400 text-slate-900 text-lg"
                    placeholder={t("cnt_form_msg_ph")}
                  />
                </div>

                {status === 'error' && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-center gap-3 text-red-600 font-medium">
                        <AlertCircle size={20} />
                        <p>{errorMessage}</p>
                    </div>
                )}

                <button 
                    type="submit" 
                    disabled={status === 'loading'}
                    className="w-full bg-primary hover:bg-primary/90 disabled:bg-primary/60 text-white font-extrabold py-5 px-8 rounded-2xl transition-all shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 transform hover:-translate-y-1 active:scale-[0.98] flex items-center justify-center gap-4 text-xl"
                >
                    {status === 'loading' ? (
                        <>
                            <Loader2 size={24} className="animate-spin" />
                            {isAr ? 'جاري الإرسال...' : 'Envoi en cours...'}
                        </>
                    ) : (
                        <>
                            {t("cnt_form_send")}
                            <Send size={24} className={isAr ? 'rotate-180' : ''} />
                        </>
                    )}
                </button>
            </form>
        </div>
    );
}
