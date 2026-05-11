"use client";

import { useLanguageStore } from "@/store/languageStore";
import { Search, ArrowRight, FileText, CheckCircle2, Clock, Globe } from "lucide-react";
import Link from "next/link";

export default function ENoteSuivrePage() {
    const { language, t } = useLanguageStore();
    const isArabic = language === 'ar';

    return (
        <div className="min-h-screen bg-white">
            {/* Header / Navigation placeholder if needed */}
            
            <div className="container mx-auto px-4 lg:px-8 py-20">
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-slate-50 p-8 lg:p-16 rounded-[40px] border border-slate-100 shadow-2xl shadow-slate-200/50 ${isArabic ? 'rtl' : 'ltr'}`}>
                    
                    {/* Left Side: Title and Description */}
                    <div className={isArabic ? 'text-right' : 'text-left'}>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-bold text-sm mb-6 border border-primary/20">
                            <Clock size={16} />
                            {isArabic ? 'تتبع الملف' : 'Suivi de dossier'}
                        </div>
                        
                        <h1 className={`text-4xl lg:text-5xl font-bold text-slate-900 mb-6 leading-tight ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                            {isArabic ? 'تتبع طلب المذكرة الإلكترونية' : 'Suivre votre demande E-Note'}
                        </h1>
                        
                        <p className={`text-lg text-slate-600 mb-10 leading-relaxed max-w-xl ${isArabic ? 'font-cairo' : ''}`}>
                            {isArabic 
                                ? 'يمكنكم من خلال هذه الصفحة تتبع حالة معالجة طلبكم لمذكرة المعلومات التعميرية. المرجو إدخال رقم الطلب الخاص بكم.'
                                : 'Accédez en temps réel à l\'état d\'avancement de votre demande de note de renseignements. Un service rapide, transparent et sécurisé.'}
                        </p>

                        <div className="space-y-4 mb-8">
                            {[
                                { fr: 'Saisissez votre numéro de dossier', ar: 'أدخل رقم ملفكم' },
                                { fr: 'Consultez le statut de traitement', ar: 'تحقق من حالة المعالجة' },
                                { fr: 'Téléchargez vos documents finaux', ar: 'قم بتحميل وثائقكم النهائية' }
                            ].map((step, idx) => (
                                <div key={idx} className={`flex items-center gap-3 text-slate-700 font-medium ${isArabic ? 'flex-row-reverse' : ''}`}>
                                    <CheckCircle2 size={20} className="text-secondary" />
                                    <span>{isArabic ? step.ar : step.fr}</span>
                                </div>
                            ))}
                        </div>

                        {/* Search Input Placeholder */}
                        <div className="relative max-w-md">
                            <input 
                                type="text" 
                                placeholder={isArabic ? 'رقم الملف (مثال: 2024/123)...' : 'N° de dossier (ex: 2024/123)...'}
                                className={`w-full px-6 py-4 rounded-2xl border-2 border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all pr-12 ${isArabic ? 'text-right font-cairo' : 'font-outfit'}`}
                            />
                            <button className={`absolute top-1/2 -translate-y-1/2 ${isArabic ? 'left-4' : 'right-4'} text-primary hover:scale-110 transition-transform`}>
                                <Search size={22} />
                            </button>
                        </div>
                    </div>

                    {/* Right Side: Deposer Button / Action */}
                    <div className="relative flex justify-center">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-[30px] blur-3xl opacity-50 -z-10 animate-pulse" />
                        
                        <div className={`w-full max-w-md bg-white p-10 rounded-[30px] border border-slate-100 shadow-xl text-center flex flex-col items-center ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                            <div className="w-20 h-20 bg-gradient-to-br from-secondary to-secondary/80 text-white rounded-[24px] flex items-center justify-center mb-8 shadow-lg shadow-secondary/30">
                                <FileText size={40} />
                            </div>
                            
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">
                                {isArabic ? 'ليس لديك طلب بعد؟' : 'Pas encore de demande ?'}
                            </h3>
                            
                            <p className="text-slate-500 mb-8 leading-relaxed">
                                {isArabic 
                                    ? 'ابدأ إجراءاتك الآن عبر الإنترنت ووفّر وقتك.'
                                    : 'Déposez votre demande de note de renseignements en quelques clics et gagnez du temps.'}
                            </p>
                            
                            <Link 
                                href="/services-en-ligne/e-note" 
                                className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-primary hover:bg-primary/90 text-white rounded-2xl font-bold transition-all shadow-xl shadow-primary/20 group"
                            >
                                <Globe size={20} />
                                {isArabic ? 'إيداع طلب جديد' : 'Déposer une demande'}
                                <ArrowRight className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${isArabic ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                            </Link>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
