"use client";

import { useLanguageStore } from "@/store/languageStore";
import Link from "next/link";
import { Building, Target, MapPin, Users, Award } from "lucide-react";

export default function PresentationContent() {
    const { t } = useLanguageStore();

    const sections = [
        { title: t('pres_creation'), href: "/presentation/creation", icon: Building, desc: t('pres_creation_desc') },
        { title: t('pres_missions'), href: "/presentation/missions-et-attributions", icon: Target, desc: t('pres_missions_desc') },
        { title: t('pres_champs'), href: "/presentation/champs-d-action-territoriale", icon: MapPin, desc: t('pres_champs_desc') },
        { title: t('pres_organisation'), href: "/presentation/organisation-structurelle", icon: Users, desc: t('pres_organisation_desc') },
        { title: t('pres_responsables'), href: "/presentation/responsables-auoea", icon: Award, desc: t('pres_responsables_desc') },
    ];

    return (
        <div className="min-h-screen bg-white">
            <div className="bg-gradient-to-br from-primary via-primary to-primary/80 text-white py-16 md:py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/40 rounded-full filter blur-[100px]"></div>
                </div>
                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 font-outfit">{t('presentation_title')}</h1>
                    <p className="text-white/90 text-lg md:text-xl max-w-2xl leading-relaxed font-medium">{t('presentation_subtitle')}</p>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-12 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
                    {sections.map((s) => (
                        <Link key={s.href} href={s.href}
                            className="group bg-white rounded-2xl md:rounded-[2.5rem] p-6 md:p-10 shadow-2xl shadow-slate-200/50 hover:shadow-primary/10 transition-all duration-500 border border-slate-100 hover:border-primary/20 transform hover:-translate-y-2">
                            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-500">
                                <s.icon className="text-primary group-hover:text-white transition-colors duration-500" size={32} />
                            </div>
                           <h2 className="font-extrabold text-2xl text-slate-900 mb-4 group-hover:text-primary transition-colors duration-500 font-outfit">{s.title}</h2>
                            <p className="text-slate-500 text-base leading-relaxed group-hover:text-slate-600 transition-colors duration-500">{s.desc}</p>
                       </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
