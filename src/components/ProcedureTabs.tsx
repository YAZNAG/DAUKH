"use client";

import { useState } from "react";

interface ProcedureTabsProps {
    language: "fr" | "ar";
    tab1Title: string;
    tab2Title: string;
    img1Src: string;
    img2Src: string;
}

export default function ProcedureTabs({ language, tab1Title, tab2Title, img1Src, img2Src }: ProcedureTabsProps) {
    const [activeTab, setActiveTab] = useState(0);

    const tabs = [
        { title: tab1Title, img: img1Src },
        { title: tab2Title, img: img2Src }
    ];

    const isAr = language === "ar";

    return (
        <div className="space-y-8 mt-12">
            <div className={`flex flex-wrap gap-4 p-1 bg-slate-100 rounded-2xl w-fit ${isAr ? 'flex-row-reverse' : ''}`}>
                {tabs.map((tab, idx) => (
                    <button
                        key={idx}
                        onClick={() => setActiveTab(idx)}
                        className={`px-6 py-3 rounded-xl font-bold transition-all duration-300 ${
                            activeTab === idx
                                ? "bg-white text-primary shadow-md scale-105"
                                : "text-slate-500 hover:text-slate-900 hover:bg-white/50"
                        } ${isAr ? 'font-cairo' : 'font-outfit'}`}
                    >
                        {tab.title}
                    </button>
                ))}
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              <h3 className={`text-xl font-bold text-slate-900 flex items-center gap-2 ${isAr ? 'flex-row-reverse text-right' : ''}`}>
                <span className="w-2 h-2 bg-primary rounded-full"></span>
                {tabs[activeTab].title}
              </h3>
              <div className="relative group overflow-hidden rounded-2xl shadow-xl bg-white p-4">
                <img 
                    src={tabs[activeTab].img} 
                    alt={tabs[activeTab].title} 
                    className="w-full h-auto object-contain transition-all duration-500 group-hover:scale-[1.01]" 
                />
              </div>
            </div>
        </div>
    );
}
