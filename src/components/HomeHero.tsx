"use client";

import { useState, useEffect } from "react";
import { useLanguageStore } from "@/store/languageStore";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

const slideImages = [
    "/images/hero/media__1773843461694.jpg",
    "/images/hero/media__1773842981427.jpg",
    "/images/hero/media__1773842981468.jpg",
    "/images/hero/media__1773842981616.jpg",
    "/images/hero/media__1773842981690.jpg",
    "/images/hero/media__1773842981701.jpg",
    "/images/hero/media__1773843461584.jpg",
    "/images/hero/media__1773843461621.jpg",
    "/images/hero/media__1773843461732.jpg",
    "/images/hero/media__1773843461746.jpg"
];

export default function HomeHero() {
    const { t, language } = useLanguageStore();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % slideImages.length);
        }, 5000); // Cycle every 5 seconds

        return () => clearInterval(interval);
    }, []);

    const isArabic = language === 'ar';

    return (
        <section id="hero" className="relative text-white overflow-hidden py-24 lg:py-48" dir={isArabic ? 'rtl' : 'ltr'}>
            {/* Animated Background Images */}
            {slideImages.map((src, index) => (
                <div 
                    key={src}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100 z-0' : 'opacity-0 -z-10'}`}
                >
                    <Image
                        src={src}
                        alt={`Slide ${index + 1}`}
                        fill
                        className="object-cover"
                        priority={index === 0 || index === currentImageIndex || index === (currentImageIndex + 1) % slideImages.length}
                    />
                </div>
            ))}

            {/* Overlay to ensure text readability */}
            <div className={`absolute inset-0 z-10 bg-gradient-to-b md:${isArabic ? 'bg-gradient-to-l' : 'bg-gradient-to-r'} from-slate-900/95 via-slate-900/70 to-slate-900/40`} />

            {/* Decorative blurs */}
            <div className="absolute inset-0 opacity-40 pointer-events-none z-10">
                <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/40 rounded-full mix-blend-screen filter blur-[100px] opacity-70 animate-pulse"></div>
                <div className="absolute bottom-1/4 right-1/4 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-secondary/30 rounded-full mix-blend-screen filter blur-[120px] opacity-60"></div>
            </div>

            <div className={`container mx-auto px-4 lg:px-8 relative z-20 ${isArabic ? 'text-right' : 'text-left'}`}>
                <div className={`max-w-3xl ${isArabic ? 'mr-0 ml-auto' : ''}`}>
                    <span className={`inline-block py-1.5 px-3 rounded-full bg-white/20 text-white font-medium text-sm mb-6 border border-white/30 backdrop-blur-sm ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                        {t('welcome')}
                    </span>
                    <h1 className={`text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-8 leading-tight ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                        {t('hero_title_1')}<br />
                        <span className="text-white opacity-90">
                            {t('hero_title_2')}
                        </span>
                    </h1>
                    <p className={`text-base md:text-lg text-white/90 mb-10 max-w-2xl leading-relaxed ${isArabic ? 'font-cairo' : ''}`}>
                        {t('hero_desc')}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        <a href="#services" className={`px-8 py-4 bg-primary text-white hover:bg-primary/90 font-semibold rounded-full transition-all shadow-lg shadow-primary/20 flex items-center gap-2 group ${isArabic ? 'font-cairo flex-row-reverse' : ''}`}>
                            {t('hero_cta')}
                            <ArrowRight className={`w-5 h-5 transition-transform ${isArabic ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'}`} />
                        </a>
                        <a href="#actualites" className={`px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white font-semibold rounded-full transition-all flex items-center gap-2 ${isArabic ? 'font-cairo' : ''}`}>
                            {t('news_title')}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
