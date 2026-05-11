"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

import { useLanguageStore } from "@/store/languageStore";

export default function ScrollToTop() {
    const { language } = useLanguageStore();
    const [isVisible, setIsVisible] = useState(false);

    // Show button when page is scrolled down
    const toggleVisibility = () => {
        if (window.scrollY > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    // Set the top cordinate to 0
    // make scrolling smooth
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    useEffect(() => {
        window.addEventListener("scroll", toggleVisibility);
        return () => {
            window.removeEventListener("scroll", toggleVisibility);
        };
    }, []);

    return (
        <button
            type="button"
            onClick={scrollToTop}
            className={`fixed bottom-8 ${language === 'ar' ? 'left-8' : 'right-8'} z-[100] p-4 rounded-2xl bg-primary text-white shadow-2xl shadow-primary/40 hover:shadow-primary/60 hover:bg-primary/90 transition-all duration-500 transform hover:scale-110 active:scale-95 ${
                isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-50 pointer-events-none"
            }`}
            aria-label="Scroll to top"
        >
            <ChevronUp size={24} className="animate-bounce" />
        </button>
    );
}
