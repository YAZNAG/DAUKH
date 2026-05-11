"use client";

import { useLanguageStore } from "@/store/languageStore";
import { useSettingsStore } from "@/store/settingsStore";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    const { language, dir } = useLanguageStore();
    const { fetchSettings } = useSettingsStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        fetchSettings();
    }, [fetchSettings]);

    if (!mounted) {
        return <div className="min-h-screen bg-white" />;
    }

    const direction = dir();

    return (
        <div
            lang={language}
            dir={direction}
            className={`min-h-screen flex flex-col ${language === 'ar' ? 'font-cairo' : 'font-sans'}`}
        >
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
            <ScrollToTop />
        </div>
    );
}
