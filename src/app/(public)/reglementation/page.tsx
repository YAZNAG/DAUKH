import { cookies } from "next/headers";
import Link from "next/link";
import { Book, Scale, FileText, ScrollText } from "lucide-react";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
    title: "Réglementation - Agence Urbaine de Dakhla",
    description: "Textes juridiques et réglementaires de l'urbanisme au Maroc.",
};

export default async function ReglementationPage() {
    const cookieStore = await cookies();
    const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

    const t = (key: TranslationKey) => {
        return translations[language][key] || translations['fr'][key] || key;
    };

    const sections = [
        {
            title: t("reg_dahirs"),
            href: "/reglementation/dahirs",
            icon: Book,
            desc: t("reg_dahirs_desc")
        },
        {
            title: t("reg_decrets"),
            href: "/reglementation/decrets",
            icon: Scale,
            desc: t("reg_decrets_desc")
        },
        {
            title: t("reg_circulaires"),
            href: "/reglementation/circulaires",
            icon: FileText,
            desc: t("reg_circulaires_desc")
        },
        {
            title: t("reg_arretes"),
            href: "/reglementation/arretes",
            icon: ScrollText,
            desc: t("reg_arretes_desc")
        },
    ];

    return (
        <div className="min-h-screen bg-white">
            <div className="bg-gradient-to-br from-primary via-primary to-primary/80 text-white py-16 md:py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('/grain.png')] opacity-20 mix-blend-overlay"></div>
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/40 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 font-outfit">
                        {language === 'ar' ? 'النصوص القانونية' : 'Réglementation'}
                    </h1>
                    <p className="text-white/90 text-lg md:text-xl max-w-2xl leading-relaxed font-medium">
                        {language === 'ar'
                            ? 'اكتشف النصوص القانونية والتنظيمية التي تؤطر التعمير وإعداد التراب الوطني والبناء في المغرب.'
                            : "Découvrez le corpus juridique encadrant l'urbanisme, l'aménagement du territoire et la construction au Maroc."}
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-12 md:py-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
                    {sections.map((s) => (
                        <Link key={s.href} href={s.href}
                            className="group bg-white rounded-2xl md:rounded-[2rem] p-6 md:p-8 shadow-2xl shadow-slate-200/50 border border-slate-100 hover:border-primary/20 transition-all duration-500 hover:-translate-y-2">
                            <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-primary transition-all duration-500 group-hover:rotate-3">
                                <s.icon className="text-primary group-hover:text-white transition-colors" size={32} />
                            </div>
                            <h2 className="font-extrabold text-2xl text-slate-900 mb-4 font-outfit group-hover:text-primary transition-colors">{s.title}</h2>
                            <p className="text-slate-500 leading-relaxed text-base">{s.desc}</p>

                            <div className="mt-8 flex items-center text-primary font-bold gap-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
                                <span>{language === 'ar' ? 'اقرأ المزيد' : 'Lire la suite'}</span>
                                <span className={language === 'ar' ? 'rotate-180' : ''}>→</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
