import { MapPin, Phone, Mail, Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguageStore } from "@/store/languageStore";
import { useSettingsStore } from "@/store/settingsStore";

export default function Footer() {
    const language = useLanguageStore((state) => state.language);
    const { settings } = useSettingsStore();
    const isArabic = language === 'ar';

    return (
        <footer className="bg-slate-900 text-slate-400 pt-16 pb-8 border-t border-slate-800">
            <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                <div>
                    <div className="flex items-center gap-3 mb-6">
                        <Image
                            src={settings?.logoUrl || "/images/au_dakhla_logo.png"}
                            alt={settings?.siteName_fr || "Agence Urbaine de Dakhla"}
                            width={40}
                            height={40}
                            className="w-10 h-10 rounded-lg object-contain"
                        />
                        <h2 className="font-bold text-lg text-white">
                            {isArabic 
                                ? (settings?.siteName_ar || "الوكالة الحضرية للداخلة")
                                : (settings?.siteName_fr || "Agence Urbaine Dakhla")}
                        </h2>
                    </div>
                    <p className="text-sm leading-relaxed mb-6 text-start whitespace-pre-line">
                        {isArabic
                            ? (settings?.siteDescription_ar || "مؤسسة عمومية تتمتع بالشخصية المعنوية والاستقلال المالي، مكلفة بالتخطيط والتدبير الحضري.")
                            : (settings?.siteDescription_fr || "Institution publique dotée de la personnalité morale et de l'autonomie financière, chargée de la gestion et de la planification urbaine.")}
                    </p>
                    <div className="flex items-center gap-4">
                        <Link href={settings?.socialFacebook || "#"} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-slate-400">
                            <Facebook size={18} />
                        </Link>
                        <Link href={settings?.socialInstagram || "#"} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-slate-400">
                            <Instagram size={18} />
                        </Link>
                        <Link href={settings?.socialTwitter || "#"} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-slate-400">
                            <Twitter size={18} />
                        </Link>
                        <Link href={settings?.socialLinkedIn || "#"} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-colors text-slate-400">
                            <Linkedin size={18} />
                        </Link>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm text-start">
                        {isArabic ? "روابط مفيدة" : "Liens Utiles"}
                    </h3>
                    <ul className="space-y-3 text-sm text-start">
                        <li><Link href="/gestion-urbaine" className="hover:text-primary transition-colors">{isArabic ? "التدبير الحضري" : "Gestion Urbaine"}</Link></li>
                        <li><Link href="/planification-urbaine" className="hover:text-primary transition-colors">{isArabic ? "التخطيط الحضري" : "Planification Urbaine"}</Link></li>
                        <li><Link href="/reglementation" className="hover:text-primary transition-colors">{isArabic ? "النصوص القانونية" : "Réglementation"}</Link></li>
                        <li><Link href="/services-en-ligne" className="hover:text-primary transition-colors">{isArabic ? "الخدمات الرقمية" : "Services en Ligne"}</Link></li>
                        <li><Link href="/actualites" className="hover:text-primary transition-colors">{isArabic ? "أخبار" : "Actualités"}</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="font-semibold text-white mb-6 uppercase tracking-wider text-sm text-start">
                        {isArabic ? "اتصال" : "Contact"}
                    </h3>
                    <ul className="space-y-4 text-sm text-start">
                        <li className="flex gap-3">
                            <MapPin className="shrink-0 text-primary" size={18} />
                            <span className="whitespace-pre-line">
                                {isArabic 
                                    ? (settings?.contactAddress_ar || "شارع الولاء\nالداخلة، المغرب") 
                                    : (settings?.contactAddress_fr || "Avenue Al Walaa\nDakhla, Maroc")}
                            </span>
                        </li>
                        <li className="flex gap-3 items-center">
                            <Phone className="shrink-0 text-primary" size={18} />
                            <span dir="ltr">{settings?.contactPhone || "+212 (0) 5 28 93 75 17"}</span>
                        </li>
                        <li className="flex gap-3 items-center">
                            <Mail className="shrink-0 text-primary" size={18} />
                            <span>{settings?.contactEmail || "contact@audakhla.ma"}</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-4 lg:px-8 text-sm border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                <p>
                    {isArabic
                        ? `© ${new Date().getFullYear()} الوكالة الحضرية للداخلة - وادي الذهب. جميع الحقوق محفوظة.`
                        : `© ${new Date().getFullYear()} Agence Urbaine de Dakhla - Oued Eddahab. Tous droits réservés.`}
                </p>
                <div className="flex gap-4">
                    <Link href="/presentation" className="hover:text-white transition-colors">{isArabic ? "تقديم" : "Présentation"}</Link>
                    <Link href="/#contact" className="hover:text-white transition-colors">{isArabic ? "اتصل بنا" : "Contact"}</Link>
                </div>
            </div>
        </footer>
    );
}
