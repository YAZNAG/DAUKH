"use client";

import { useLanguageStore } from "@/store/languageStore";
import { Calculator, ArrowRight, Info, CheckCircle2, ShieldCheck, CreditCard } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

export default function EPrestationPage() {
    const { language } = useLanguageStore();
    const isArabic = language === 'ar';

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-primary via-primary to-primary/90 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary/30 rounded-full filter blur-[100px]" />
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/30 rounded-full filter blur-[100px]" />
                </div>
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
                    <h1 className={`text-4xl lg:text-5xl font-bold mb-4 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                        {isArabic ? 'الرسوم الإلكترونية' : 'E-Prestation'}
                    </h1>
                    <p className="text-white/90 text-lg max-w-2xl mx-auto leading-relaxed">
                        {isArabic 
                            ? 'خدمة الأداء الإلكتروني لرسوم وخدمات الوكالة الحضرية للداخلة - وادي الذهب' 
                            : 'Service de paiement en ligne des prestations de l\'Agence Urbaine de Dakhla - Oued Eddahab'}
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl shadow-slate-200/50 border border-slate-100">
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-14 h-14 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center shadow-inner">
                                    <Calculator size={32} />
                                </div>
                                <h2 className={`text-2xl font-bold text-slate-900 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                                    {isArabic ? 'حساب الرسوم' : 'Simulateur de taxes'}
                                </h2>
                            </div>

                            <div className="bg-slate-50 rounded-2xl p-6 mb-10 border border-slate-100 italic text-slate-600">
                                {isArabic 
                                    ? 'هذا المحاكي مخصص لأغراض إعلامية فقط. قد تختلف الرسوم الفعلية حسب طبيعة الملف.'
                                    : 'Ce simulateur est fourni à titre indicatif. Les montants reels peuvent varier selon la nature exacte de votre dossier.'}
                            </div>

                            {/* Placeholder for Calculator Form */}
                            <div className="space-y-8 opacity-60">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="h-12 bg-slate-100 rounded-xl animate-pulse" />
                                    <div className="h-12 bg-slate-100 rounded-xl animate-pulse" />
                                    <div className="h-12 bg-slate-100 rounded-xl animate-pulse" />
                                    <div className="h-12 bg-slate-100 rounded-xl animate-pulse" />
                                </div>
                                <div className="h-40 bg-slate-100 rounded-2xl animate-pulse" />
                            </div>

                            <div className="mt-12 p-8 bg-primary/5 rounded-2xl border border-primary/10 flex flex-col items-center text-center">
                                <ShieldCheck size={48} className="text-primary mb-4" />
                                <h3 className="text-xl font-bold text-slate-900 mb-2">
                                    {isArabic ? 'أداء آمن' : 'Paiement Sécurisé'}
                                </h3>
                                <p className="text-slate-600 max-w-sm mb-6">
                                    {isArabic 
                                        ? 'يتم معالجة جميع عمليات الأداء عبر البوابة الوطنية المؤمنة.' 
                                        : 'Toutes les transactions sont traitées via le portail national sécurisé.'}
                                </p>
                                <button className="px-8 py-3 bg-primary text-white rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-all">
                                    <CreditCard size={20} />
                                    {isArabic ? 'الانتقال إلى الأداء' : 'Procéder au paiement'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-8">
                        <div className="bg-white rounded-3xl p-8 shadow-xl shadow-slate-200/50 border border-slate-100">
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <Info size={20} className="text-secondary" />
                                {isArabic ? 'دليل الاستخدام' : 'Guide d\'utilisation'}
                            </h3>
                            <div className="space-y-4">
                                {[
                                    { fr: 'Entrez les détails du dossier', ar: 'أدخل تفاصيل الملف' },
                                    { fr: 'Validez le montant calculé', ar: 'صادق على المبلغ المحتسب' },
                                    { fr: 'Effectuez le paiement sécurisé', ar: 'قم بالأداء المؤمن' },
                                    { fr: 'Téléchargez votre reçu', ar: 'تحميل الوصل الخاص بك' }
                                ].map((step, idx) => (
                                    <div key={idx} className={`flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors ${isArabic ? 'flex-row-reverse text-right' : ''}`}>
                                        <div className="w-6 h-6 rounded-full bg-secondary text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                                            {idx + 1}
                                        </div>
                                        <span className="text-slate-700 font-medium">{isArabic ? step.ar : step.fr}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-secondary text-white rounded-3xl p-8 shadow-xl shadow-secondary/20 relative overflow-hidden">
                            <div className="relative z-10">
                                <h3 className="text-xl font-bold mb-4">
                                    {isArabic ? 'هل لديك طلب سابق؟' : 'Dossier déjà payé ?'}
                                </h3>
                                <p className="text-white/80 mb-6 text-sm">
                                    {isArabic 
                                        ? 'تحقق من حالة طلبك وحمل الوصل الخاص بك من هنا.' 
                                        : 'Consultez le statut de votre dossier et téléchargez vos justificatifs.'}
                                </p>
                                <Link 
                                    href="/services-en-ligne/e-prestation/suivre" 
                                    className="w-full py-3 bg-white text-secondary rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50 transition-all"
                                >
                                    {isArabic ? 'تتبع الطلب' : 'Suivre mon dossier'}
                                    <ArrowRight size={18} className={isArabic ? 'rotate-180' : ''} />
                                </Link>
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
