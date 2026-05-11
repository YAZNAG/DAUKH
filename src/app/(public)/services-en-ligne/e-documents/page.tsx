"use client";

import { useLanguageStore } from "@/store/languageStore";
import { FolderOpen, ArrowRight, FileSearch, CheckCircle2, ShieldCheck, Download } from "lucide-react";
import Link from "next/link";

export default function EDocumentsPage() {
    const { language } = useLanguageStore();
    const isArabic = language === 'ar';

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
                        {isArabic ? 'الوثائق الإلكترونية' : 'E-Documents'}
                    </h1>
                    <p className="text-white/90 text-lg max-w-2xl mx-auto leading-relaxed">
                        {isArabic 
                            ? 'بوابة الحصول على الوثائق الإدارية والتعميرية المصادق عليها رقمياً.' 
                            : 'Portail de consultation et de téléchargement des documents administratifs et d\'urbanisme certifiés.'}
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-[32px] p-8 lg:p-12 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shadow-inner">
                                    <FolderOpen size={36} />
                                </div>
                                <div>
                                    <h2 className={`text-2xl font-bold text-slate-900 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                                        {isArabic ? 'طلب وثيقة جديدة' : 'Nouvelle demande de document'}
                                    </h2>
                                    <p className="text-slate-500 text-sm">
                                        {isArabic ? 'اختر نوع الوثيقة التي ترغب في الحصول عليها' : 'Sélectionnez le type de document souhaité'}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                                {[
                                    { fr: 'Note de renseignement', ar: 'مذكرة معلومات' },
                                    { fr: 'Plan cadastral', ar: 'تصميم عقاري' },
                                    { fr: 'Certificat d\'urbanisme', ar: 'شهادة تعمير' },
                                    { fr: 'Copie de document officiel', ar: 'نسخة من وثيقة رسمية' }
                                ].map((doc, idx) => (
                                    <button key={idx} className={`group p-6 rounded-2xl border-2 border-slate-100 hover:border-primary/30 hover:bg-primary/5 transition-all text-left flex items-center justify-between ${isArabic ? 'flex-row-reverse text-right' : ''}`}>
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-slate-100 group-hover:bg-white rounded-lg flex items-center justify-center transition-colors">
                                                <FileSearch size={20} className="text-slate-500 group-hover:text-primary" />
                                            </div>
                                            <span className="font-bold text-slate-700 group-hover:text-slate-900">{isArabic ? doc.ar : doc.fr}</span>
                                        </div>
                                        <ArrowRight size={18} className={`text-slate-300 group-hover:text-primary transition-transform group-hover:translate-x-1 ${isArabic ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                                    </button>
                                ))}
                            </div>

                            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col md:flex-row items-center gap-6">
                                <div className="w-20 h-20 bg-white rounded-2xl flex items-center justify-center shadow-sm shrink-0">
                                    <ShieldCheck size={40} className="text-secondary" />
                                </div>
                                <div className={isArabic ? 'text-right' : 'text-left'}>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2">
                                        {isArabic ? 'وثائق مصادق عليها رقمياً' : 'Documents certifiés et sécurisés'}
                                    </h3>
                                    <p className="text-slate-600 text-sm leading-relaxed">
                                        {isArabic 
                                            ? 'جميع الوثائق المسلمة عبر هذه المنصة تحمل رمزاً كوديا فريداً للتحقق من صحتها وتوفر نفس الضمانات القانونية للوثائق الورقية.'
                                            : 'Tous les documents délivrés via cette plateforme comportent un QR code unique de certification et possèdent la même valeur juridique que les originaux papier.'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-8">
                        {/* Suivi Box */}
                        <div className="bg-primary text-white rounded-[32px] p-8 shadow-xl shadow-primary/20 relative overflow-hidden group">
                            <div className="relative z-10">
                                <h3 className={`text-xl font-bold mb-4 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                                    {isArabic ? 'تتبع طلباتك' : 'Suivi de vos demandes'}
                                </h3>
                                <p className="text-white/80 mb-8 text-sm leading-relaxed">
                                    {isArabic 
                                        ? 'هل قمت بتقديم طلب مسبق؟ تتبع حالته وحمل الوثائق النهائية فور جاهزيتها.' 
                                        : 'Avez-vous déjà soumis une demande ? Suivez son état de traitement et téléchargez vos documents finaux.'}
                                </p>
                                <Link 
                                    href="/services-en-ligne/e-documents/suivre" 
                                    className="w-full py-4 bg-white text-primary rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all shadow-lg"
                                >
                                    {isArabic ? 'تتبع الوثيقة' : 'Accéder au suivi'}
                                    <ArrowRight size={18} className={isArabic ? 'rotate-180' : ''} />
                                </Link>
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
                        </div>

                        {/* Info Box */}
                        <div className="bg-white rounded-[32px] p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Download size={20} className="text-secondary" />
                                {isArabic ? 'كيفية الاستلام' : 'Comment ça marche ?'}
                            </h3>
                            <div className="space-y-6">
                                {[
                                    { fr: 'Sélectionner le document', ar: 'اختيار نوع الوثيقة' },
                                    { fr: 'Remplir le formulaire', ar: 'ملء استمارة المعلومات' },
                                    { fr: 'Paiement des droits', ar: 'أداء الرسوم المستحقة' },
                                    { fr: 'Téléchargement direct', ar: 'التحميل المباشر للوثيقة' }
                                ].map((step, idx) => (
                                    <div key={idx} className={`flex items-start gap-4 ${isArabic ? 'flex-row-reverse text-right' : ''}`}>
                                        <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center text-sm font-bold shrink-0">
                                            {idx + 1}
                                        </div>
                                        <span className="text-slate-600 font-medium text-sm pt-1.5">{isArabic ? step.ar : step.fr}</span>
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
