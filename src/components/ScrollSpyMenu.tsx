"use client";

import { useEffect, useState } from "react";
import { useLanguageStore } from "@/store/languageStore";

interface Section {
    id: string;
    labelFr: string;
    labelAr: string;
}

const sections: Section[] = [
    { id: "hero", labelFr: "Accueil", labelAr: "الرئيسية" },
    { id: "e-services-section", labelFr: "E-Services", labelAr: "الخدمات الإلكترونية" },
    { id: "services", labelFr: "Missions", labelAr: "المهام" },
    { id: "actualites", labelFr: "Actualités", labelAr: "أخبار" },
    { id: "partners", labelFr: "Partenaires", labelAr: "شركاء" },
    { id: "contact", labelFr: "Contact", labelAr: "اتصال" },
];

export default function ScrollSpyMenu() {
    const [activeSection, setActiveSection] = useState<string>("hero");
    const { language } = useLanguageStore();
    const isArabic = language === 'ar';

    useEffect(() => {
        const handleScroll = () => {
            const scrollPosition = window.scrollY + window.innerHeight / 3;
            let current = "hero";

            for (const section of sections) {
                const element = document.getElementById(section.id);
                if (element) {
                    const offsetTop = element.offsetTop;
                    const offsetBottom = offsetTop + element.offsetHeight;
                    if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
                        current = section.id;
                    }
                }
            }

            // If we are at the bottom of the page, highlight the last section
            if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
                current = sections[sections.length - 1].id;
            }

            setActiveSection(current);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        // Initial check with a slight delay to allow rendering
        setTimeout(handleScroll, 100);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const y = element.getBoundingClientRect().top + window.scrollY - 80; // Offset for sticky navbar
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    return (
        <div className={`fixed top-1/2 ${isArabic ? 'left-6' : 'right-6'} -translate-y-1/2 z-[100] flex-col gap-4 hidden md:flex`}>
            {sections.map((section) => {
                const isActive = activeSection === section.id;
                return (
                    <button
                        key={section.id}
                        onClick={() => scrollToSection(section.id)}
                        className="group relative flex items-center justify-center p-2 outline-none"
                        aria-label={`Aller à la section ${section.labelFr}`}
                    >
                        {/* Tooltip */}
                        <span 
                            className={`absolute ${isArabic ? 'left-full ml-4' : 'right-full mr-4'} px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-xl ${isArabic ? 'font-cairo' : 'font-outfit'}`}
                        >
                            {isArabic ? section.labelAr : section.labelFr}
                        </span>

                        {/* Dot indicator */}
                        <span
                            className={`transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] rounded-full ${
                                isActive 
                                ? "w-1.5 h-8 bg-secondary shadow-lg shadow-secondary/50" 
                                : "w-1.5 h-1.5 bg-white/90 shadow-[0_0_4px_rgba(0,0,0,0.8)] group-hover:bg-white group-hover:scale-150"
                            }`}
                        />
                    </button>
                );
            })}
        </div>
    );
}
