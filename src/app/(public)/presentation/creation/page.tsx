import { cookies } from "next/headers";
import { translations, TranslationKey } from "@/lib/translations";
import Image from "next/image";
import { Building2 } from "lucide-react";

export const metadata = {
    title: "Création - Agence Urbaine de Dakhla",
    description: "Historique et création de l'Agence Urbaine de Dakhla - Oued Eddahab",
};

export default async function CreationPage() {
    const cookieStore = await cookies();
    const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

    const t = (key: TranslationKey) => {
        return translations[language]?.[key] || translations['fr'][key] || key;
    };

    return (
        <div className="min-h-screen bg-white text-slate-900">
            {/* Maroon Theme Hero Section */}
            <div className="bg-gradient-to-br from-primary via-primary to-primary/80 text-white py-16 md:py-20 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/40 rounded-full filter blur-[100px]" />
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/30 rounded-full filter blur-[100px]" />
                </div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
                    <h1 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${language === 'ar' ? 'font-cairo' : 'font-outfit'}`}>
                        {t("pres_creation" as TranslationKey)}
                    </h1>
                    <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                        {t("pres_creation_desc" as TranslationKey)}
                    </p>
                </div>
            </div>

            <div className={`container mx-auto px-4 lg:px-8 py-20 -mt-10 overflow-visible ${language === 'ar' ? 'rtl font-cairo' : 'ltr font-outfit'}`}>
                <div className="max-w-6xl mx-auto">
                    {/* Modern Card Layout - Forced White */}
                    <div className="bg-white rounded-[2rem] md:rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 p-6 md:p-10 lg:p-16 relative overflow-hidden group">
                        
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 transition-transform duration-700 group-hover:scale-150" />
                        
                        <div className={`flex flex-col lg:flex-row items-center gap-10 md:gap-16 relative z-10 ${language === 'ar' ? 'lg:flex-row-reverse' : ''}`}>
                            
                            {/* Text Content with entry animations */}
                            <div className="flex-1 space-y-6 md:space-y-10">
                                <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary/10 text-primary font-bold text-sm mb-4 transform transition-transform hover:-translate-y-1">
                                    <Building2 size={18} />
                                    <span>{t("pres_creation_label" as TranslationKey)}</span>
                                </div>
                                <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900 leading-tight group-hover:text-primary transition-colors duration-500">
                                    {t("pres_creation_contexte" as TranslationKey)}
                                </h2>
                                <div className={`prose prose-lg text-slate-600 leading-relaxed ${language === 'ar' ? 'text-right' : 'text-justify'}`}>
                                    <p className={`transform transition-all duration-700 hover:text-slate-900 ${language === 'ar' ? 'hover:-translate-x-2' : 'hover:translate-x-2'}`}>
                                        {t("pres_creation_text1" as TranslationKey)}
                                    </p>
                                    <p className={`transform transition-all duration-700 delay-100 hover:text-slate-900 mt-6 ${language === 'ar' ? 'hover:-translate-x-2' : 'hover:translate-x-2'}`}>
                                        {t("pres_creation_text2" as TranslationKey)}
                                    </p>
                                </div>
                            </div>

                            {/* Image with modern hover zoom and glow effects */}
                            <div className="flex-1 w-full relative group/image">
                                <div className="relative h-[300px] md:h-[500px] w-full rounded-2xl overflow-hidden shadow-2xl transform transition-transform duration-700 group-hover/image:scale-[1.02] border-4 border-white">
                                    <Image
                                        src="/images/siege_auoea.jpg"
                                        alt="Siège de l'Agence Urbaine de Dakhla"
                                        fill
                                        className="object-cover transition-transform duration-1000 group-hover/image:scale-110"
                                        sizes="(max-width: 768px) 100vw, 50vw"
                                    />
                                    {/* Overlay Gradient for premium feel */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-700 pointer-events-none" />
                                </div>
                                {/* Decorative glowing elements around image */}
                                <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-primary/10 rounded-full blur-[60px] transition-all duration-700 group-hover/image:bg-primary/20 group-hover/image:scale-150 -z-10" />
                                <div className="absolute -top-10 -left-10 w-48 h-48 bg-secondary/10 rounded-full blur-[60px] transition-all duration-700 group-hover/image:bg-secondary/20 group-hover/image:scale-150 -z-10" />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>

    );
}
