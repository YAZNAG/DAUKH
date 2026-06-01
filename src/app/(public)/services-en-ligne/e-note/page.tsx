"use client";

import { useLanguageStore } from "@/store/languageStore";
import { FileText, ChevronRight, User, Mail, Phone, MapPin, BadgeCheck, Loader2, ArrowRight, BookOpen, Clock, UploadCloud } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { toast } from "react-hot-toast";
import Link from "next/link";

export default function ENotePage() {
    const { language, t } = useLanguageStore();
    const isArabic = language === 'ar';
    const [formData, setFormData] = useState({
        nomComplet: "",
        adresse: "",
        cin: "",
        pourCompteDe: "",
        situeA: "",
        commune: "",
        province: "",
        typePropriete: "titre_foncier",
        referenceFonciere: "",
        natureProjet: "",
    });
    const [files, setFiles] = useState<FileList | null>(null);

    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleNext = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        
        try {
            const submissionData = {
                ...formData,
                has_files: files ? files.length : 0,
                file_names: files ? Array.from(files).map(f => f.name).join(", ") : ""
            };

            const { error } = await supabase.from("site_submissions").insert({
                form_id: "e-note",
                data: submissionData
            });

            if (error) throw error;
            
            // Send email notification using our SMTP API
            try {
                const mailData = new FormData();
                mailData.append('nom', formData.nomComplet);
                mailData.append('email', 'noreply@audakhla.ma');
                mailData.append('sujet', 'Nouvelle demande E-Note');
                mailData.append('message', `Nouvelle demande pour le compte de: ${formData.pourCompteDe}\nSitué à: ${formData.situeA}\nType de propriété: ${formData.typePropriete}`);
                mailData.append('reference', formData.referenceFonciere);
                mailData.append('province', formData.province);
                mailData.append('commune', formData.commune);
                mailData.append('projectNature', formData.natureProjet);
                mailData.append('phone', formData.cin); // Using CIN here just to show it in the email
                
                if (files && files.length > 0) {
                    mailData.append('attachment', files[0]);
                }
                
                await fetch('/api/enote-contact', {
                    method: 'POST',
                    body: mailData,
                });
            } catch (emailErr) {
                console.error("Email notification failed:", emailErr);
            }
            
            toast.success(isArabic ? 'تم إرسال طلبك بنجاح' : 'Votre demande a été envoyée avec succès');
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
                        {isArabic ? 'الملاحظة الإلكترونية' : 'E-Note'}
                    </h1>
                    <p className="text-white/90 text-lg max-w-2xl mx-auto leading-relaxed">
                        {isArabic ? 'طلب مذكرة المعلومات التعميرية عبر الإنترنت' : 'Demande de note de renseignements en ligne'}
                    </p>
                </div>
            </div>

            <div className={`container mx-auto px-4 lg:px-8 py-16 ${isArabic ? 'rtl' : 'ltr'}`}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* Main Content Area */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-[40px] shadow-xl shadow-slate-200/50 border border-slate-100 p-8 lg:p-12 relative overflow-hidden h-full">
                            <div className="flex items-center gap-4 mb-10 border-b border-slate-100 pb-6">
                                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0 shadow-inner">
                                    <FileText size={32} />
                                </div>
                                <div>
                                    <h2 className={`text-2xl font-bold text-slate-900 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                                        {isArabic ? 'مذكرة المعلومات' : 'Note de renseignements'}
                                    </h2>
                                    <p className="text-slate-500 text-sm">
                                        {isArabic ? 'يرجى ملء الاستمارة أدناه ببيانات دقيقة' : 'Veuillez remplir le formulaire avec des informations exactes'}
                                    </p>
                                </div>
                            </div>

                            {submitted ? (
                                <div className="text-center py-12 space-y-6">
                                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <BadgeCheck size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-gray-800">
                                        {isArabic ? 'تم الإرسال بنجاح' : 'Envoyé avec succès'}
                                    </h3>
                                    <p className="text-gray-600 max-w-md mx-auto leading-relaxed">
                                        {isArabic 
                                            ? 'لقد استلمنا طلبك لمذكرة المعلومات وسنعالجه في أقرب وقت ممكن.' 
                                            : 'Nous avons bien reçu votre demande de note de renseignements et nous la traiterons dans les plus brefs délais.'}
                                    </p>
                                    <button 
                                        onClick={() => setSubmitted(false)}
                                        className="px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-all shadow-lg"
                                    >
                                        {isArabic ? 'إرسال طلب آخر' : 'Envoyer une autre demande'}
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleNext} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Nom complet */}
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">
                                                {isArabic ? 'الإسم الكامل' : 'Nom complet'} (*)
                                            </label>
                                            <input 
                                                type="text"
                                                required
                                                value={formData.nomComplet}
                                                onChange={(e) => setFormData({...formData, nomComplet: e.target.value})}
                                                placeholder={isArabic ? 'الإسم الكامل' : 'Votre nom complet'}
                                                className={`w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all bg-white ${isArabic ? 'text-right' : 'text-left'}`}
                                            />
                                        </div>

                                        {/* Adresse */}
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">
                                                {isArabic ? 'العنوان' : 'Adresse'} (*)
                                            </label>
                                            <input 
                                                type="text"
                                                required
                                                value={formData.adresse}
                                                onChange={(e) => setFormData({...formData, adresse: e.target.value})}
                                                placeholder={isArabic ? 'العنوان' : 'Votre adresse'}
                                                className={`w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all bg-white ${isArabic ? 'text-right' : 'text-left'}`}
                                            />
                                        </div>

                                        {/* CIN */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">
                                                {isArabic ? 'رقم ب.و.ت' : 'Numéro de CIN'} (*)
                                            </label>
                                            <input 
                                                type="text"
                                                required
                                                value={formData.cin}
                                                onChange={(e) => setFormData({...formData, cin: e.target.value})}
                                                placeholder={isArabic ? 'رقم ب.و.ت' : 'Numéro de CIN'}
                                                className={`w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all bg-white ${isArabic ? 'text-right' : 'text-left'}`}
                                            />
                                        </div>

                                        {/* Pour le compte de */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">
                                                {isArabic ? 'لحساب' : 'Pour le compte de'} (*)
                                            </label>
                                            <input 
                                                type="text"
                                                required
                                                value={formData.pourCompteDe}
                                                onChange={(e) => setFormData({...formData, pourCompteDe: e.target.value})}
                                                placeholder={isArabic ? 'لحساب' : 'Pour le compte de'}
                                                className={`w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all bg-white ${isArabic ? 'text-right' : 'text-left'}`}
                                            />
                                        </div>

                                        {/* Informations sur le terrain */}
                                        <div className={`md:col-span-2 mt-4 mb-2 ${isArabic ? 'text-right' : 'text-left'}`}>
                                            <h3 className="text-lg font-bold text-primary">{isArabic ? 'المعلومات التعميرية المتعلقة بالعقار' : 'Informations sur le terrain'}</h3>
                                            <p className="text-sm text-slate-500">{isArabic ? 'أطلب من السيد مدير الوكالة الحضرية للداخلة وادي الذهب المعلومات التعميرية المتعلقة بالعقار' : 'Demande d\'informations urbanistiques concernant le terrain'}</p>
                                        </div>

                                        {/* Situé à */}
                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">
                                                {isArabic ? 'الواقـــــــع بـ' : 'Situé à'} (*)
                                            </label>
                                            <input 
                                                type="text"
                                                required
                                                value={formData.situeA}
                                                onChange={(e) => setFormData({...formData, situeA: e.target.value})}
                                                placeholder={isArabic ? 'الواقـــــــع بـ' : 'Localisation du terrain'}
                                                className={`w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all bg-white ${isArabic ? 'text-right' : 'text-left'}`}
                                            />
                                        </div>

                                        {/* Commune */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">
                                                {isArabic ? 'الجماعة الترابية' : 'Commune territoriale'} (*)
                                            </label>
                                            <input 
                                                type="text"
                                                required
                                                value={formData.commune}
                                                onChange={(e) => setFormData({...formData, commune: e.target.value})}
                                                placeholder={isArabic ? 'الجماعة الترابية' : 'Commune'}
                                                className={`w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all bg-white ${isArabic ? 'text-right' : 'text-left'}`}
                                            />
                                        </div>

                                        {/* Province */}
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">
                                                {isArabic ? 'الإقليـــــــــم' : 'Province'} (*)
                                            </label>
                                            <div className="flex gap-4 mt-2">
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input 
                                                        type="radio" 
                                                        name="province"
                                                        value="Oued Eddahab"
                                                        checked={formData.province === "Oued Eddahab"}
                                                        onChange={(e) => setFormData({...formData, province: e.target.value})}
                                                        className="w-5 h-5 text-primary focus:ring-primary/30"
                                                    />
                                                    <span className="text-slate-700">{isArabic ? 'وادي الذهب' : 'Oued Eddahab'}</span>
                                                </label>
                                                <label className="flex items-center gap-2 cursor-pointer">
                                                    <input 
                                                        type="radio" 
                                                        name="province"
                                                        value="Aousserd"
                                                        checked={formData.province === "Aousserd"}
                                                        onChange={(e) => setFormData({...formData, province: e.target.value})}
                                                        className="w-5 h-5 text-primary focus:ring-primary/30"
                                                    />
                                                    <span className="text-slate-700">{isArabic ? 'أوسرد' : 'Aousserd'}</span>
                                                </label>
                                            </div>
                                        </div>

                                        {/* Références foncières */}
                                        <div className={`md:col-span-2 mt-4 mb-2 ${isArabic ? 'text-right' : 'text-left'}`}>
                                            <h3 className="text-lg font-bold text-primary">{isArabic ? 'المراجع العقارية' : 'Références Foncières'}</h3>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">
                                                {isArabic ? 'نوع الملكية' : 'Type de propriété'} (*)
                                            </label>
                                            <select 
                                                required
                                                value={formData.typePropriete}
                                                onChange={(e) => setFormData({...formData, typePropriete: e.target.value})}
                                                className={`w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all bg-slate-50/50 ${isArabic ? 'text-right' : 'text-left'}`}
                                            >
                                                <option value="titre_foncier">{isArabic ? 'رسم عقاري' : 'Titre foncier'}</option>
                                                <option value="requisition">{isArabic ? 'مطلب تحفيظ' : 'Réquisition d\'immatriculation'}</option>
                                                <option value="non_immatricule">{isArabic ? 'غير محفظ' : 'Non immatriculé'}</option>
                                            </select>
                                        </div>

                                        {formData.typePropriete !== 'non_immatricule' && (
                                            <div className="space-y-2">
                                                <label className="text-sm font-bold text-slate-700 ml-1">
                                                    {isArabic ? 'العدد' : 'Numéro'} (*)
                                                </label>
                                                <input 
                                                    type="text"
                                                    required
                                                    value={formData.referenceFonciere}
                                                    onChange={(e) => setFormData({...formData, referenceFonciere: e.target.value})}
                                                    placeholder={isArabic ? 'العدد' : 'Numéro de titre ou réquisition'}
                                                    className={`w-full px-5 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all bg-white ${isArabic ? 'text-right' : 'text-left'}`}
                                                />
                                            </div>
                                        )}

                                        {/* Nature du projet */}
                                        <div className={`md:col-span-2 mt-4 mb-2 ${isArabic ? 'text-right' : 'text-left'}`}>
                                            <h3 className="text-lg font-bold text-primary">{isArabic ? 'تحديد نوعية العملية أو المشروع' : 'Détermination de la nature de l\'opération ou du projet'}</h3>
                                        </div>

                                        <div className="space-y-2 md:col-span-2">
                                            <label className="text-sm font-bold text-slate-700 ml-1">
                                                {isArabic ? 'نوعية العملية أو المشروع' : 'Nature du projet'} (*)
                                            </label>
                                            <select 
                                                required
                                                value={formData.natureProjet}
                                                onChange={(e) => setFormData({...formData, natureProjet: e.target.value})}
                                                className={`w-full px-4 py-3.5 rounded-2xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all bg-slate-50/50 ${isArabic ? 'text-right' : 'text-left'}`}
                                            >
                                                <option value="" disabled>{isArabic ? 'اختر...' : 'Sélectionner...'}</option>
                                                <option value="investissement">{isArabic ? 'مشروع استثماري' : 'Projet d\'investissement'}</option>
                                                <option value="autorisation">{isArabic ? 'رخصة تعمير (تقسيم، بناء، تجزئة...)' : 'Autorisation d\'urbanisme (morcellement, construction, lotissement...)'}</option>
                                                <option value="vente_achat_location">{isArabic ? 'بيع/شراء/كراء' : 'Vente / Achat / Location'}</option>
                                                <option value="autre">{isArabic ? 'آخر' : 'Autre'}</option>
                                            </select>
                                        </div>
                                        
                                        {/* Pièces jointes */}
                                        <div className="space-y-2 md:col-span-2 mt-4">
                                            <label className="text-sm font-bold text-slate-700 ml-1">
                                                {isArabic ? 'الوثائق المدلى بها' : 'Documents à fournir (Pièces jointes)'}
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
                                            <div className="mt-8 pt-6 border-t border-slate-200" dir={isArabic ? 'rtl' : 'ltr'}>
                                                <h3 className="text-center text-xl font-bold text-slate-900 mb-8 underline decoration-2 underline-offset-8">
                                                    {isArabic ? 'الوثائق المدلى بها:' : 'Documents fournis:'}
                                                </h3>
                                                
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                                                    {/* Column 1: Immatriculée (Right in Arabic, Left in French) */}
                                                    <div className="space-y-6">
                                                        <h4 className="text-lg font-bold text-slate-900 text-center underline decoration-1 underline-offset-8 mb-6">
                                                            {isArabic ? 'في حالة عقار محفظ' : 'Cas de propriété immatriculée'}
                                                        </h4>
                                                        <div className="space-y-0">
                                                            {[
                                                                { ar: 'شهادة الملكية حديثة مسلمة من طرف مصلحة المحافظة العقارية', fr: 'Certificat de propriété récent délivré par la conservation foncière' },
                                                                { ar: 'تصميم مسلم من طرف مصلحة المسح العقاري', fr: 'Plan délivré par le service du cadastre' },
                                                                { ar: 'مطبوع حساب المساحة يتضمن الإحداثيات مسلم من طرف مصلحة المسح العقاري', fr: 'Calcul de superficie comprenant les coordonnées délivré par le cadastre' },
                                                                { ar: 'نسخة من البطاقة الوطنية للتعريف', fr: 'Copie de la CIN' },
                                                                { ar: 'إضافة نسخة من القانون الأساسي للشركة (في حال كون صاحب الطلب شركة)', fr: 'Copie des statuts de l\'entreprise (si le demandeur est une entreprise)' },
                                                                { ar: 'ترخيص أو موافقة صاحب العقار', fr: 'Autorisation ou accord du propriétaire' }
                                                            ].map((item, idx) => (
                                                                <label key={idx} className="flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 p-2 transition-colors group">
                                                                    <span className="text-sm font-semibold text-slate-700 leading-relaxed flex-1">{isArabic ? item.ar : item.fr}</span>
                                                                    <div className="w-6 h-6 border-[1.5px] border-slate-800 flex items-center justify-center shrink-0 bg-white relative">
                                                                        <input type="checkbox" className="peer absolute inset-0 opacity-0 cursor-pointer" />
                                                                        <svg className="w-4 h-4 text-slate-800 opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                                        </svg>
                                                                    </div>
                                                                </label>
                                                            ))}
                                                            {/* Autre */}
                                                            <label className="flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 p-2 transition-colors group">
                                                                <div className="flex items-end gap-2 flex-1">
                                                                    <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">{isArabic ? 'آخر:' : 'Autre:'}</span>
                                                                    <input type="text" className="flex-1 bg-transparent border-b-[1.5px] border-dotted border-slate-800 focus:border-slate-800 outline-none px-2 text-sm pb-1" />
                                                                </div>
                                                                <div className="w-6 h-6 border-[1.5px] border-slate-800 flex items-center justify-center shrink-0 bg-white relative">
                                                                    <input type="checkbox" className="peer absolute inset-0 opacity-0 cursor-pointer" />
                                                                    <svg className="w-4 h-4 text-slate-800 opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                                    </svg>
                                                                </div>
                                                            </label>
                                                        </div>
                                                    </div>

                                                    {/* Column 2: Non immatriculée (Left in Arabic, Right in French) */}
                                                    <div className="space-y-6">
                                                        <h4 className="text-lg font-bold text-slate-900 text-center underline decoration-1 underline-offset-8 mb-6">
                                                            {isArabic ? 'في حالة عقار غير محفظ' : 'Cas de propriété non immatriculée'}
                                                        </h4>
                                                        <div className="space-y-0">
                                                            {[
                                                                { ar: 'وثيقة مصادق عليها تثبت ملكية العقار', fr: 'Document certifié prouvant la propriété' },
                                                                { ar: 'تصميم طبوغرافي منجز من طرف مهندس طبوغرافي معترف به', fr: 'Plan topographique réalisé par un géomètre reconnu' },
                                                                { ar: 'نسخة من البطاقة الوطنية للتعريف', fr: 'Copie de la CIN' },
                                                                { ar: 'إضافة نسخة من القانون الأساسي للشركة (في حال كون صاحب الطلب شركة)', fr: 'Copie des statuts de l\'entreprise (si le demandeur est une entreprise)' },
                                                                { ar: 'ترخيص أو موافقة صاحب العقار', fr: 'Autorisation ou accord du propriétaire' }
                                                            ].map((item, idx) => (
                                                                <label key={idx} className="flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 p-2 transition-colors group">
                                                                    <span className="text-sm font-semibold text-slate-700 leading-relaxed flex-1">{isArabic ? item.ar : item.fr}</span>
                                                                    <div className="w-6 h-6 border-[1.5px] border-slate-800 flex items-center justify-center shrink-0 bg-white relative">
                                                                        <input type="checkbox" className="peer absolute inset-0 opacity-0 cursor-pointer" />
                                                                        <svg className="w-4 h-4 text-slate-800 opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                                        </svg>
                                                                    </div>
                                                                </label>
                                                            ))}
                                                            {/* Autre */}
                                                            <label className="flex items-center justify-between gap-4 cursor-pointer hover:bg-slate-50 p-2 transition-colors group">
                                                                <div className="flex items-end gap-2 flex-1">
                                                                    <span className="text-sm font-semibold text-slate-700 whitespace-nowrap">{isArabic ? 'آخر:' : 'Autre:'}</span>
                                                                    <input type="text" className="flex-1 bg-transparent border-b-[1.5px] border-dotted border-slate-800 focus:border-slate-800 outline-none px-2 text-sm pb-1" />
                                                                </div>
                                                                <div className="w-6 h-6 border-[1.5px] border-slate-800 flex items-center justify-center shrink-0 bg-white relative">
                                                                    <input type="checkbox" className="peer absolute inset-0 opacity-0 cursor-pointer" />
                                                                    <svg className="w-4 h-4 text-slate-800 opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                                    </svg>
                                                                </div>
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                    <div className="flex justify-end pt-8">
                                        <button 
                                            type="submit"
                                            disabled={loading}
                                            className="px-10 py-4 bg-primary hover:bg-primary/90 text-white rounded-2xl transition-all shadow-lg shadow-primary/20 flex items-center gap-2 font-bold group disabled:opacity-50"
                                        >
                                            {loading ? (
                                                <Loader2 size={24} className="animate-spin" />
                                            ) : (
                                                <>
                                                    {isArabic ? 'تقديم الطلب' : 'Soumettre la demande'}
                                                    <ChevronRight size={20} className={`transition-transform group-hover:translate-x-1 ${isArabic ? 'rotate-180' : ''}`} />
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
                        <div className="bg-secondary text-white rounded-[40px] p-8 shadow-xl shadow-secondary/20 relative overflow-hidden group">
                            <div className="relative z-10">
                                <h3 className={`text-xl font-bold mb-4 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                                    {isArabic ? 'تتبع طلباتك' : 'Suivi de votre E-Note'}
                                </h3>
                                <p className="text-white/80 mb-8 text-sm leading-relaxed">
                                    {isArabic 
                                        ? 'هل قمت بتقديم طلب مسبق لمذكرة المعلومات؟ تتبع حالة طلبك هنا.' 
                                        : 'Avez-vous déjà soumis une demande de note de renseignements ? Suivez son état de traitement.'}
                                </p>
                                <Link 
                                    href="/services-en-ligne/e-note/suivre" 
                                    className="w-full py-4 bg-white text-secondary rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all shadow-lg"
                                >
                                    {isArabic ? 'تتبع الطلب' : 'Accéder au suivi'}
                                    <ArrowRight size={18} className={isArabic ? 'rotate-180' : ''} />
                                </Link>
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
                        </div>

                        {/* Info Box */}
                        <div className="bg-white rounded-[40px] p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <BookOpen size={20} className="text-primary" />
                                {isArabic ? 'دليل المستخدم' : 'Informations utiles'}
                            </h3>
                            <div className="space-y-6">
                                {[
                                    { fr: 'Traitement rapide', ar: 'معالجة سريعة', icon: Clock },
                                    { fr: 'Valeur juridique', ar: 'قيمة قانونية كاملة', icon: BadgeCheck },
                                    { fr: 'Dossier numérisé', ar: 'ملف مؤرشف إلكترونياً', icon: FileText }
                                ].map((step, idx) => (
                                    <div key={idx} className={`flex items-start gap-4 ${isArabic ? 'flex-row-reverse text-right' : ''}`}>
                                        <div className="w-10 h-10 rounded-xl bg-slate-50 text-primary flex items-center justify-center shrink-0 border border-slate-100 shadow-sm">
                                            <step.icon size={20} />
                                        </div>
                                        <div className="pt-1">
                                            <span className="text-slate-900 font-bold text-sm block">{isArabic ? step.ar : step.fr}</span>
                                            <span className="text-slate-500 text-xs">
                                                {isArabic ? 'تفاصيل الخدمة المقدمة' : 'Détails du service'}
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
