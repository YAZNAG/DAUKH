"use client";

import { useLanguageStore } from "@/store/languageStore";
import { Users, ArrowRight, Gavel, CheckCircle2, Calendar, FileText, ExternalLink } from "lucide-react";
import Link from "next/link";

export default function ECommissionsPage() {
    const { language } = useLanguageStore();
    const isArabic = language === 'ar';

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-primary to-primary/80 text-white py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary/30 rounded-full filter blur-[100px]" />
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/30 rounded-full filter blur-[100px]" />
                </div>
                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
                    <h1 className={`text-4xl lg:text-5xl font-bold mb-4 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                        {isArabic ? 'اللجان الإلكترونية' : 'E-Commissions'}
                    </h1>
                    <p className="text-white/90 text-lg max-w-2xl mx-auto leading-relaxed">
                        {isArabic 
                            ? 'بوابة الاطلاع على برامج ونتائج اللجان التقنية ولجان الاستثناءات التابعة للوكالة.' 
                            : 'Portail de consultation des programmes et des procès-verbaux des commissions d\'urbanisme.'}
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* Main Content Area */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="bg-white rounded-[40px] p-8 lg:p-12 shadow-xl shadow-slate-200/50 border border-slate-100">
                            <div className="flex items-center gap-4 mb-10">
                                <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center shadow-inner">
                                    <Gavel size={36} />
                                </div>
                                <h2 className={`text-2xl font-bold text-slate-900 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                                    {isArabic ? 'برامج اللجان القادمة' : 'Calendrier des commissions'}
                                </h2>
                            </div>

                            <div className="space-y-4">
                                <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 text-center">
                                    <Calendar size={48} className="mx-auto text-slate-300 mb-4" />
                                    <p className="text-slate-500 font-medium">
                                        {isArabic 
                                            ? 'سيتم نشر برامج اللجان القادمة قريباً.' 
                                            : 'Le calendrier des prochaines commissions sera disponible bientôt.'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Area */}
                    <div className="space-y-8">
                        {/* Suivi Box */}
                        <div className="bg-secondary text-white rounded-[40px] p-8 shadow-xl shadow-secondary/20 relative overflow-hidden group">
                            <div className="relative z-10">
                                <h3 className={`text-xl font-bold mb-4 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                                    {isArabic ? 'تتبع النتائج' : 'Résultats des commissions'}
                                </h3>
                                <p className="text-white/80 mb-8 text-sm leading-relaxed">
                                    {isArabic 
                                        ? 'اطلع على نتائج دراسة ملفك والآراء المعلن عنها من طرف اللجان التقنية.' 
                                        : 'Avez-vous un projet en cours d\'instruction ? Consultez les décisions et avis des commissions.'}
                                </p>
                                <Link 
                                    href="/services-en-ligne/e-commissions/suivre" 
                                    className="w-full py-4 bg-white text-secondary rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-slate-50 transition-all shadow-lg"
                                >
                                    {isArabic ? 'تتبع النتيجة' : 'Consulter les avis'}
                                    <ArrowRight size={18} className={isArabic ? 'rotate-180' : ''} />
                                </Link>
                            </div>
                            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform duration-700" />
                        </div>
                    </div>


                </div>
            </div>
        </div>
    );
}

// Simple Download icon since it wasn't imported
function Download({ size, className }: { size: number, className?: string }) {
    return (
        <svg 
            width={size} 
            height={size} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
    );
}
