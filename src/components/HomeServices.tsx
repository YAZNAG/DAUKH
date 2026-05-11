"use client";

import { useLanguageStore } from "@/store/languageStore";
import { Clock, FileText, Users, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function HomeServices() {
    const { t, language } = useLanguageStore();

    return (
        <section id="services" className="py-16 md:py-24 bg-white" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="container mx-auto px-4 lg:px-8">
                <div className={`text-center max-w-2xl mx-auto mb-12 md:mb-16 ${language === 'ar' ? 'font-cairo' : ''}`}>
                    <h2 className={`text-3xl md:text-4xl font-bold text-primary mb-4 ${language === 'ar' ? 'font-cairo' : 'font-outfit'}`}>{t('missions_title')}</h2>
                    <p className="text-slate-600 text-sm md:text-base">{t('missions_desc')}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { 
                            icon: Clock, 
                            titleFr: 'Plateforme AJAL', 
                            titleAr: 'منصة آجال', 
                            descFr: 'Gérez et suivez vos délais de paiement et requêtes via notre plateforme électronique dédiée.', 
                            descAr: 'إدارة وتتبع آجال الأداء والطلبات عبر منصتنا الإلكترونية المخصصة.',
                            colorClass: 'bg-primary/10 text-primary', 
                            href: 'https://ajal.finances.gov.ma/' 
                        },
                        { 
                            icon: FileText, 
                            titleFr: "Appels d'offres ouverts", 
                            titleAr: 'طلبات العروض المفتوحة', 
                            descFr: "Consultez les derniers appels d'offres et les marchés publics en cours de l'agence.", 
                            descAr: 'الاطلاع على أحدث طلبات العروض والصفقات العمومية المفتوحة للوكالة.',
                            colorClass: 'bg-secondary/10 text-secondary', 
                            href: '/actualites' 
                        },
                        { 
                            icon: Users, 
                            titleFr: 'Appels à candidature', 
                            titleAr: 'طلبات الترشيح', 
                            descFr: "Découvrez nos dernières offres d'emploi et les concours organisés par l'agence.", 
                            descAr: 'اكتشف أحدث فرص العمل والمباريات المنظمة من طرف الوكالة.',
                            colorClass: 'bg-slate-50 text-slate-700 border border-slate-200', 
                            href: '/actualites' 
                        }
                    ].map((service, idx) => (
                        <Link key={idx} href={service.href} target={service.href.startsWith('http') ? '_blank' : '_self'} rel={service.href.startsWith('http') ? 'noopener noreferrer' : ''} className="p-6 md:p-8 rounded-2xl md:rounded-3xl bg-white border border-slate-100 hover:shadow-xl hover:shadow-primary/5 transition-all group cursor-pointer flex flex-col items-center md:items-start text-center md:text-start">
                            <div className={`w-12 h-12 md:w-14 md:h-14 ${service.colorClass} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                <service.icon size={24} className="md:w-7 md:h-7" />
                            </div>
                            <h3 className={`text-lg md:text-xl font-bold text-slate-900 mb-3 ${language === 'ar' ? 'font-cairo' : 'font-outfit'}`}>{language === 'ar' ? service.titleAr : service.titleFr}</h3>
                            <p className={`text-slate-600 leading-relaxed mb-6 text-sm md:text-base ${language === 'ar' ? 'font-cairo' : ''}`}>{language === 'ar' ? service.descAr : service.descFr}</p>
                            <span className={`text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all mt-auto text-sm md:text-base ${language === 'ar' ? 'font-cairo flex-row-reverse' : ''}`}>
                                {t('learn_more')} <ChevronRight size={16} className={language === 'ar' ? 'rotate-180' : ''} />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}