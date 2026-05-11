import { cookies } from "next/headers";
import { Laptop, FileText, Info, FolderTree, ArrowRight, ClipboardCheck, MapPin, Inbox } from "lucide-react";
import { translations, TranslationKey } from "@/lib/translations";

export const metadata = {
    title: "Services en Ligne - Agence Urbaine de Dakhla",
    description: "Accédez aux e-services: Rokhas, Géoportail, Note de renseignement.",
};

export default async function ServicesEnLignePage() {
    const cookieStore = await cookies();
    const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

    const t = (key: TranslationKey) => {
        return translations[language][key] || translations['fr'][key] || key;
    };

    const isArabic = language === 'ar';

    const services = [
        {
            title: t("srv_preinst"),
            desc: t("srv_preinst_desc"),
            icon: ClipboardCheck,
            href: "/services-en-ligne/pre-instruction-en-ligne",
            external: false,
            accent: 'primary'
        },
        {
            title: t("srv_enote"),
            desc: t("srv_enote_desc"),
            icon: FileText,
            href: "/services-en-ligne/e-note",
            external: false,
            accent: 'secondary'
        },
        {
            title: t("srv_ereclamation"),
            desc: t("srv_ereclamation_desc"),
            icon: MapPin,
            href: "https://matnuhpv.chikaya.ma/index.php?page=citoyen.AccueilCitoyen",
            external: true,
            accent: 'primary'
        },
        {
            title: t("srv_info_request"),
            desc: t("srv_info_request_desc"),
            icon: Info,
            href: "/services-en-ligne/demande-d-informations",
            external: false,
            accent: 'secondary'
        },
        {
            title: t("srv_doc_urbanisme"),
            desc: t("srv_doc_urbanisme_desc"),
            icon: FolderTree,
            href: "https://taamir.gov.ma/karazal/",
            external: true,
            accent: 'primary'
        },
        {
            title: t("srv_bod"),
            desc: t("srv_bod_desc"),
            icon: Inbox,
            href: "https://bodigital.gov.ma/index.php?page=courrier.FormulaireDemande&idOrg=5373&h=fd60a52d4d38a0c07970b3822d7c5286f0424ec50c7b1109e6d87eebbc3419c0",
            external: true,
            accent: 'secondary'
        },
        {
            title: t("srv_ajal"),
            desc: t("srv_ajal_desc"),
            icon: Laptop,
            href: "https://ajal.finances.gov.ma/ajal/login",
            external: true,
            accent: 'primary'
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            {/* Hero Section — matching other section pages */}
            <div className="bg-gradient-to-br from-primary via-primary to-primary/80 text-white py-16 md:py-24 relative overflow-hidden">
                {/* Decorative Elements */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/40 blur-[120px]" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-secondary/30 blur-[120px]" />
                </div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <h1 className={`text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                        {t("online_services_title")}
                    </h1>
                    <p className="text-white/90 text-lg md:text-xl max-w-2xl leading-relaxed font-medium">
                        {t("online_services_desc")}
                    </p>
                </div>
            </div>

            {/* Service Cards Grid */}
            <div className="container mx-auto px-4 lg:px-8 py-12 md:py-24 -mt-10 overflow-visible">
                <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 max-w-7xl mx-auto ${isArabic ? 'rtl' : 'ltr'}`}>
                    {services.map((s) => (
                        <a
                            key={s.title}
                            href={s.href}
                            target={s.external ? "_blank" : "_self"}
                            rel={s.external ? "noopener noreferrer" : ""}
                            className="group bg-white rounded-2xl md:rounded-[2.5rem] p-6 md:p-10 shadow-2xl shadow-slate-200/50 border border-slate-100 hover:border-primary/20 transition-all duration-500 hover:-translate-y-2 flex flex-col relative overflow-hidden"
                        >
                            {/* Top accent line on hover */}
                            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

                            {/* Icon */}
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-all duration-500 group-hover:rotate-3 ${
                                s.accent === 'primary' 
                                    ? 'bg-primary/5 group-hover:bg-primary' 
                                    : 'bg-secondary/5 group-hover:bg-secondary'
                            }`}>
                                <s.icon className={`transition-colors ${
                                    s.accent === 'primary' 
                                        ? 'text-primary group-hover:text-white' 
                                        : 'text-secondary group-hover:text-white'
                                }`} size={32} />
                            </div>

                            {/* Title */}
                            <h2 className={`font-extrabold text-2xl text-slate-900 mb-4 group-hover:text-primary transition-colors ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                                {s.title}
                            </h2>

                            {/* Description */}
                            <p className={`text-slate-600 leading-relaxed mb-8 flex-grow text-base ${isArabic ? 'font-cairo' : ''}`}>
                                {s.desc}
                            </p>

                            {/* CTA Button */}
                            <div className={`mt-auto flex items-center gap-2 text-primary font-bold opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ${isArabic ? 'flex-row-reverse translate-x-2 font-cairo' : ''}`}>
                                <span>{t("srv_access")}</span>
                                <ArrowRight size={18} className={`transition-transform group-hover:translate-x-1 ${isArabic ? 'rotate-180 group-hover:-translate-x-1' : ''}`} />
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
