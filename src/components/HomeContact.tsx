"use client";

import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useLanguageStore } from "@/store/languageStore";
import { useSettingsStore } from "@/store/settingsStore";
import { translations, TranslationKey } from "@/lib/translations";

export default function HomeContact() {
  const language = useLanguageStore((state) => state.language);
  const { settings } = useSettingsStore();
  const isAr = language === "ar";
  
  const t = (key: TranslationKey) => {
    return translations[language]?.[key] || translations['fr'][key] || key;
  };

  return (
    <section 
      id="contact" 
      className="py-20 border-t border-slate-200 relative overflow-hidden"
    >
      {/* Background Google Map */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <iframe 
          src="https://maps.google.com/maps?q=23.7156,-15.9322&t=&z=14&ie=UTF8&iwloc=&output=embed"
          width="100%" 
          height="100%" 
          style={{ border: 0, opacity: 0.6 }} 
          title="Google Maps"
        ></iframe>
      </div>

      <div className={`container mx-auto px-4 lg:px-8 max-w-7xl relative z-10 ${isAr ? 'rtl' : 'ltr'}`}>
        <div className="text-center max-w-3xl mx-auto mb-16 relative">
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-outfit mb-4">
            {isAr ? "اتصال" : "Contact"}
          </h2>
          <div className="w-24 h-1.5 bg-primary rounded-full mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <a 
            href="https://www.google.com/maps/search/?api=1&query=Agence+Urbaine+Dakhla"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-[2rem] p-8 flex flex-col items-center text-center shadow-lg shadow-slate-200/50 hover:-translate-y-2 transition-all duration-300 border border-slate-100 group cursor-pointer"
          >
            <div className="w-16 h-16 bg-primary/5 text-primary rounded-[1.25rem] flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <MapPin size={32} />
            </div>
            <h3 className="font-extrabold text-xl text-slate-900 mb-3 font-outfit">{t("cnt_address")}</h3>
            <p className="text-slate-600 font-medium whitespace-pre-line">
              {isAr 
                ? (settings?.contactAddress_ar || "شارع الولاء\nالداخلة، المغرب") 
                : (settings?.contactAddress_fr || "Avenue Al Walaa\nDakhla, Maroc")}
            </p>
          </a>

          <div className="bg-white rounded-[2rem] p-8 flex flex-col items-center text-center shadow-lg shadow-slate-200/50 hover:-translate-y-2 transition-all duration-300 border border-slate-100 group">
            <div className="w-16 h-16 bg-primary/5 text-primary rounded-[1.25rem] flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Phone size={32} />
            </div>
            <h3 className="font-extrabold text-xl text-slate-900 mb-3 font-outfit">{t("cnt_phone")}</h3>
            <p className="text-slate-600 font-medium" dir="ltr">
              {settings?.contactPhone || "+212 (0) 5 28 93 75 17"}
            </p>
          </div>

          <div className="bg-white rounded-[2rem] p-8 flex flex-col items-center text-center shadow-lg shadow-slate-200/50 hover:-translate-y-2 transition-all duration-300 border border-slate-100 group">
            <div className="w-16 h-16 bg-primary/5 text-primary rounded-[1.25rem] flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Mail size={32} />
            </div>
            <h3 className="font-extrabold text-xl text-slate-900 mb-3 font-outfit">{t("cnt_email")}</h3>
            <a href={`mailto:${settings?.contactEmail || "contact@audakhla.ma"}`} className="text-primary font-bold hover:text-primary-dark transition-colors">
              {settings?.contactEmail || "contact@audakhla.ma"}
            </a>
          </div>

          <div className="bg-white rounded-[2rem] p-8 flex flex-col items-center text-center shadow-lg shadow-slate-200/50 hover:-translate-y-2 transition-all duration-300 border border-slate-100 group">
            <div className="w-16 h-16 bg-primary/5 text-primary rounded-[1.25rem] flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
              <Clock size={32} />
            </div>
            <h3 className="font-extrabold text-xl text-slate-900 mb-3 font-outfit">{t("cnt_hours")}</h3>
            <p className="text-slate-600 font-medium whitespace-pre-line">
              {t("cnt_hours_val")}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
