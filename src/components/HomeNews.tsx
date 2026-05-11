"use client";

import { useLanguageStore } from "@/store/languageStore";
import { cleanHtmlContent, cleanImageUrl } from "@/lib/utils";
import { ArrowRight, Building, Tag } from "lucide-react";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

interface NewsArticle {
    id: string | number;
    slug: string;
    title: string;
    created_at?: string | null;
    image_url?: string | null;
    content_intro?: string | null;
    category_id?: number | null;
}

export default function HomeNews({ articles }: { articles: NewsArticle[] }) {
    const { language, t } = useLanguageStore();
    const [dbCategories, setDbCategories] = useState<{id: number, title: string, description: string}[]>([]);

    useEffect(() => {
        supabase.from("categories").select("*").in("title", ["Actualités", "Annonces"]).then(({ data }) => setDbCategories(data || []));
    }, []);

    // Helper to map articles to real photos based on content/title
    const getRealImageForArticle = (title: string, defaultImage: string | null | undefined) => {
        if (!title) return '/images/siege_auoea.jpg';
        const t = title.toLowerCase();
        
        // Smart keyword mapping
        if (t.includes('conseil') || t.includes('administration') || t.includes('المجلس')) return '/images/actu/conseil_admin.png';
        if (t.includes('caravane') || t.includes('proximité') || t.includes('قافلة')) return '/images/actu/caravane_proximite.png';
        if (t.includes('mre') || t.includes('marocains') || t.includes('مغاربة')) return '/images/banderolle_mre_2023_web.jpg';
        if (t.includes('mois') || t.includes('urbain') || t.includes('شهر')) return '/images/actu/mois_urbain.png';
        if (t.includes('bir') || t.includes('gandouz') || t.includes('بئر')) return '/images/actu/bir_gandouz.png';
        if (t.includes('offre') || t.includes('marché') || t.includes('طلب')) return '/images/bandeau-marches-publics-appel-offre.jpg';
        if (t.includes('décision') || t.includes('concours') || t.includes('قرار')) return '/images/decision_1.jpg';
        if (t.includes('aménagement') || t.includes('تهيئة')) return '/images/pa_dakhla.jpg';
        if (t.includes('imlili') || t.includes('إمليلي')) return '/images/pdar_imlili.jpg';
        if (t.includes('tawarta') || t.includes('تاورطة')) return '/images/pa_tawarta.jpg';
        
        // Only use guaranteed real photos from the root images folder
        const realPhotos = [
            '/images/IMG_5089.jpg',
            '/images/IMG_5573.jpg',
            '/images/siege_auoea.jpg',
            '/images/pdar_bir_anzarane.jpg',
            '/images/pdar_imlili.jpg',
            '/images/pa_dakhla.jpg',
            '/images/pa_tawarta.jpg'
        ];
        
        const num = (title.length % realPhotos.length);
        return realPhotos[num];
    };

    return (
        <section id="actualites" className="py-16 md:py-24 bg-white border-t border-slate-100" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="container mx-auto px-4 lg:px-8">
                <div className={`flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 gap-6 ${language === 'ar' ? 'sm:flex-row-reverse' : ''}`}>
                    <div className={language === 'ar' ? 'text-right' : 'text-left'}>
                        <h2 className={`text-3xl md:text-4xl font-bold text-primary mb-3 ${language === 'ar' ? 'font-cairo' : 'font-outfit'}`}>{t('news_title')}</h2>
                        <p className={`text-foreground/70 text-sm md:text-base ${language === 'ar' ? 'font-cairo' : ''}`}>{t('news_subtitle')}</p>
                    </div>
                    <a href="/actualites" className={`hidden sm:flex text-primary font-medium items-center gap-1 hover:gap-2 transition-all ${language === 'ar' ? 'font-cairo flex-row-reverse' : ''}`}>
                        {t('all_news')} <ArrowRight size={16} className={language === 'ar' ? 'rotate-180' : ''} />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {articles && articles.map((article) => {
                        const category = dbCategories.find(c => c.id === article.category_id);
                        return (
                            <a 
                                href={`/article/${article.slug}`} 
                                key={article.id} 
                                className="group relative h-[350px] md:h-[450px] rounded-2xl md:rounded-3xl overflow-hidden border border-slate-200 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 overflow-hidden"
                            >
                                {/* Background Image */}
                                <div className="absolute inset-0 w-full h-full">
                                    <img 
                                        src={cleanImageUrl(getRealImageForArticle(article.title, article.image_url))} 
                                        alt={article.title} 
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                                    />
                                    {/* Gradient Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                                </div>

                                {/* Category Badge */}
                                {category && (
                                    <div className="absolute top-4 left-4 z-10">
                                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold shadow-lg backdrop-blur-sm bg-white/90 text-gray-700`}>
                                            <Tag size={10} />
                                            {language === 'ar' && category.description ? category.description : category.title}
                                        </span>
                                    </div>
                                )}

                                {/* Content Overlay */}
                                <div className={`absolute inset-0 p-6 md:p-8 flex flex-col justify-end ${language === 'ar' ? 'text-right' : 'text-left'}`}>
                                    <div className={`text-[10px] md:text-xs font-bold tracking-wider text-secondary uppercase mb-2 md:mb-3 ${language === 'ar' ? 'font-cairo' : ''}`}>
                                        {article.created_at ? new Date(article.created_at).toLocaleDateString(language === 'ar' ? 'ar-MA' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) : t('news_title')}
                                    </div>
                                    
                                    <h3 className={`text-lg md:text-2xl font-bold text-white mb-4 md:mb-6 line-clamp-3 leading-tight group-hover:text-secondary transition-colors duration-300 ${language === 'ar' ? 'font-cairo' : 'font-outfit'}`}>
                                        {article.title}
                                    </h3>
                                    
                                    <span className={`text-white/80 font-medium text-sm flex items-center gap-2 group-hover:text-white transition-all ${language === 'ar' ? 'font-cairo flex-row-reverse' : ''}`}>
                                        <span className="border-b border-white/30 group-hover:border-white pb-0.5">{t('read_more')}</span>
                                        <ArrowRight size={16} className={`transition-transform duration-300 group-hover:translate-x-1 ${language === 'ar' ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                                    </span>
                                </div>
                            </a>
                        );
                    })}
                </div>

                <div className="mt-12 text-center sm:hidden">
                    <a href="/actualites" className={`inline-flex text-primary font-medium items-center gap-1 ${language === 'ar' ? 'font-cairo flex-row-reverse' : ''}`}>
                        {t('all_news')} <ArrowRight size={16} className={language === 'ar' ? 'rotate-180' : ''} />
                    </a>
                </div>
            </div>
        </section>
    );
}
