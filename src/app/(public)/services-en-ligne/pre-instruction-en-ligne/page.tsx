"use client";

import { useLanguageStore } from "@/store/languageStore";
import { Send, UploadCloud, FileText, CheckCircle2, Loader2, ArrowRight, BookOpen, Clock, ShieldCheck, BadgeCheck } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "react-hot-toast";
import Link from "next/link";

export default function PreInstructionPage() {
    const { language, t } = useLanguageStore();
    const isArabic = language === 'ar';
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        nom: "",
        email: "",
        description: "",
    });
    const [files, setFiles] = useState<FileList | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const submissionData = {
                ...formData,
                has_files: files ? files.length : 0,
                file_names: files ? Array.from(files).map(f => f.name).join(", ") : ""
            };

            const { error } = await supabase.from("site_submissions").insert({
                form_id: "pre-instruction",
                data: submissionData
            });

            if (error) throw error;

            toast.success(isArabic ? 'تم إرسال ملفك بنجاح' : 'Votre dossier a été envoyé avec succès');
            setSubmitted(true);
        } catch (err: any) {
            console.error("Submission error details:", err.message || err);
            const isMissing = err.code === '42P01' || 
                             (err.message && err.message.includes("schema cache")) ||
                             err.code === 'PGRST116' ||
                             err.code === '42703';
            
            if (isMissing) {
                toast.error(isArabic ? 'عذراً، النظام قيد التهيئة. يرجى المحاولة لاحقاً' : "Le système est en cours de configuration. Veuillez exécuter le script SQL.");
            } else {
                toast.error(isArabic ? 'حدث خطأ أثناء الإرسال' : "Une erreur est survenue lors de l'envoi");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-primary via-primary/95 to-primary/80 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary/30 rounded-full filter blur-[100px]" />
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/30 rounded-full filter blur-[100px]" />
                </div>
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
                    <h1 className={`text-4xl lg:text-5xl font-bold mb-4 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                        {t("pre_inst_title")}
                    </h1>
                    <p className="text-white/90 text-lg max-w-2xl mx-auto leading-relaxed">
                        {t("pre_inst_desc")}
                    </p>
                </div>
            </div>

            <div className={`container mx-auto px-4 lg:px-8 py-16 ${isArabic ? 'rtl' : 'ltr'}`}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* Main Content Area */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100 p-8 lg:p-12 relative overflow-hidden group h-full">
                            <div className="flex items-center gap-4 mb-10 border-b border-slate-100 pb-6 relative z-10">
                                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                                    <FileText size={32} />
                                </div>
                                <div className={isArabic ? 'text-right' : 'text-left'}>
                                    <h2 className="text-2xl font-bold text-slate-900 font-outfit">
                                        {t("pre_inst_title")}
                                    </h2>
                                    <p className="text-slate-500 text-sm">
                                        {t("pre_inst_desc")}
                                    </p>
                                </div>
                            </div>

                            {submitted ? (
                                <div className="text-center py-12 space-y-6 relative z-10">
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle2 size={40} />
                                    </div>
                                    <h2 className="text-3xl font-bold mb-4 text-slate-900">
                                        {isArabic ? 'تم الإرسال بنجاح' : 'Envoyé avec succès'}
                                    </h2>
                                    <p className="text-slate-600 mb-8 text-lg max-w-md mx-auto leading-relaxed">
                                        {isArabic 
                                            ? 'لقد استلمنا ملفكم للتعليم المسبق. سيقوم فريقنا بمراجعته والاتصال بكم قريباً.' 
                                            : 'Nous avons bien reçu votre dossier de pré-instruction. Nos services vont l\'étudier et reviendront vers vous rapidement.'}
                                    </p>
                                    <button 
                                        onClick={() => setSubmitted(false)}
                                        className="px-10 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-primary/90 transition-all shadow-lg"
                                    >
                                        {isArabic ? 'إرسال ملف آخر' : 'Envoyer un autre dossier'}
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-8 relative z-10">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label htmlFor="nom" className="text-sm font-bold text-slate-700 ml-1">
                                                {t("pre_inst_name")}
                                            </label>
                                            <input 
                                                type="text" 
                                                id="nom" 
                                                value={formData.nom}
                                                onChange={(e) => setFormData({...formData, nom: e.target.value})}
                                                className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 font-medium shadow-sm" 
                                                placeholder={String(t("pre_inst_name_ph"))} 
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label htmlFor="email" className="text-sm font-bold text-slate-700 ml-1">
                                                {t("pre_inst_email")}
                                            </label>
                                            <input 
                                                type="email" 
                                                id="email" 
                                                value={formData.email}
                                                onChange={(e) => setFormData({...formData, email: e.target.value})}
                                                className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all placeholder:text-slate-400 text-slate-900 font-medium shadow-sm" 
                                                placeholder={String(t("pre_inst_email_ph"))} 
                                                required
                                            />
                                        </div>
                                    </div>
                                    
                                    <div className="space-y-2">
                                        <label htmlFor="description" className="text-sm font-bold text-slate-700 ml-1">
                                            {t("pre_inst_desc_label")}
                                        </label>
                                        <textarea 
                                            id="description" 
                                            rows={5} 
                                            value={formData.description}
                                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                                            className="w-full px-5 py-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none placeholder:text-slate-400 text-slate-900 font-medium shadow-sm" 
                                            placeholder={String(t("pre_inst_desc_ph"))}
                                            required
                                        ></textarea>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-slate-700 ml-1">
                                            {t("pre_inst_file")}
                                        </label>
                                        <div className="w-full border-2 border-dashed border-slate-200 rounded-[2rem] bg-slate-50/50 hover:bg-white transition-colors p-8 text-center cursor-pointer relative group shadow-inner">
                                            <UploadCloud className="mx-auto h-12 w-12 text-slate-400 group-hover:text-primary mb-3 transition-colors" />
                                            <p className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors font-bold">
                                                {files ? `${files.length} fichier(s) sélectionné(s)` : isArabic ? 'اضغط هنا أو اسحب الملفات لرفعها' : 'Cliquez ou glissez-déposez vos documents ici'}
                                            </p>
                                            <p className="text-xs text-slate-400 mt-1">
                                                Max 10MB (PDF, JPG, PNG)
                                            </p>
                                            <input 
                                                type="file" 
                                                className="absolute inset-0 cursor-pointer w-full h-full opacity-0" 
                                                id="file_upload" 
                                                accept=".pdf,.jpg,.jpeg,.png" 
                                                multiple 
                                                onChange={(e) => setFiles(e.target.files)}
                                            />
                                        </div>
                                    </div>

                                    <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 shadow-inner">
                                        <p className="text-xs text-slate-500 leading-relaxed mb-4 text-justify">
                                            {t("pre_inst_rgpd_text")}
                                        </p>
                                        <label className="flex items-start gap-4 cursor-pointer group">
                                            <div className="relative flex items-start pt-1">
                                                <input 
                                                    type="checkbox" 
                                                    required
                                                    className="peer w-6 h-6 rounded-lg border-2 border-slate-300 bg-white text-primary focus:ring-primary/30 focus:ring-offset-0 transition-all cursor-pointer appearance-none checked:bg-primary checked:border-primary" 
                                                />
                                                <CheckCircle2 className="absolute w-4 h-4 text-white pointer-events-none opacity-0 peer-checked:opacity-100 top-1 left-1 transition-opacity" />
                                            </div>
                                            <span className="text-sm text-slate-700 font-bold group-hover:text-primary transition-colors leading-relaxed">
                                                {t("pre_inst_rgpd_accept")}
                                            </span>
                                        </label>
                                    </div>

                                    <div className="pt-4">
                                        <button 
                                            type="submit" 
                                            disabled={loading}
                                            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 px-6 rounded-2xl transition-all shadow-lg shadow-primary/20 hover:shadow-primary/30 transform hover:-translate-y-1 active:scale-[0.98] flex items-center justify-center gap-3 text-lg disabled:opacity-50"
                                        >
                                            {loading ? (
                                                <Loader2 className="animate-spin" size={24} />
                                            ) : (
                                                <>
                                                    {t("pre_inst_send")}
                                                    <Send size={24} className={isArabic ? 'rotate-180' : ''} />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-8">
                        {/* Suivi Box */}
                        <div className="bg-primary text-white rounded-[40px] p-8 shadow-xl shadow-primary/20 relative overflow-hidden group">
                            <div className="relative z-10">
                                <h3 className={`text-xl font-bold mb-4 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                                    {isArabic ? 'تتبع ملفك' : 'Suivi du dossier'}
                                </h3>
                                <p className="text-white/80 mb-8 text-sm leading-relaxed">
                                    {isArabic 
                                        ? 'هل قمت بوضع ملف للتعليم المسبق؟ تتبع تطور دراسته من هنا.' 
                                        : 'Avez-vous déjà soumis un dossier de pré-instruction ? Suivez son état d\'avancement en temps réel.'}
                                </p>
                                <Link 
                                    href="/services-en-ligne/pre-instruction-en-ligne/suivre" 
                                    className="w-full py-4 bg-white text-primary rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all shadow-lg text-sm"
                                >
                                    {isArabic ? 'تتبع النتيجة' : 'Consulter le suivi'}
                                    <ArrowRight size={18} className={isArabic ? 'rotate-180' : ''} />
                                </Link>
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
                        </div>

                        {/* Info Box */}
                        <div className="bg-white rounded-[40px] p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <ShieldCheck size={20} className="text-secondary" />
                                {isArabic ? 'المزايا' : 'Avantages du service'}
                            </h3>
                            <div className="space-y-6">
                                {[
                                    { titleFr: 'Etude anticipée', titleAr: 'دراسة استباقية', descFr: 'Identifier les obstacles avant dépôt final', descAr: 'تحديد العقبات قبل الإيداع النهائي', icon: Clock },
                                    { titleFr: 'Assistance technique', titleAr: 'مواكبة تقنية', descFr: 'Accompagnement de nos services', descAr: 'مواكبة من طرف مصالحنا التقنية', icon: BookOpen },
                                    { titleFr: 'Confidentialité', titleAr: 'خصوصية تامة', descFr: 'Données protégées et sécurisées', descAr: 'بيانات محمية ومعالجة آمنة', icon: BadgeCheck }
                                ].map((step, idx) => (
                                    <div key={idx} className={`flex items-start gap-4 ${isArabic ? 'flex-row-reverse text-right' : ''}`}>
                                        <div className="w-10 h-10 rounded-xl bg-slate-50 text-secondary flex items-center justify-center shrink-0 border border-slate-100 shadow-sm">
                                            <step.icon size={20} />
                                        </div>
                                        <div className="pt-0.5">
                                            <span className="text-slate-900 font-bold text-sm block leading-none mb-1">{isArabic ? step.titleAr : step.titleFr}</span>
                                            <span className="text-slate-500 text-[11px] leading-tight block">
                                                {isArabic ? step.descAr : step.descFr}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
