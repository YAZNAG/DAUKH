"use client";

import { useLanguageStore } from '@/store/languageStore';

const partners = [
    { id: "ANCFCC", fr: "ANCFCC_fr.jpg", ar: "ANCFCC_ar.jpg" },
    { id: "ordre_ingenieurs", fr: "ordre_ingenieurs_fr.jpg", ar: "Ordre_National_des_Ingnieurs_ar.jpg" },
    { id: "centre_regional", fr: "centre_regional_fr.jpg", ar: "centre_regional_ar.jpg" },
    { id: "logo_alomrane", fr: "logo_alomrane_fr.jpg", ar: "logo_alomrane_ar.jpg" },
    { id: "logo_majal", fr: "logo_majal_fr.jpg", ar: "logo_majal_ar.jpg" },
    { id: "ministere_ville", fr: "ministre_Politique_de_la_Ville_fr.jpg", ar: "ministre_Politique_de_la_Ville_ar.jpg" },
    { id: "ministere_de_linterieur", fr: "ministere_de_linterieur_fr.jpg", ar: "ministere_de_linterieur_ar.jpg" },
    { id: "ministere_urbanisme", fr: "ministere_de_ministre_lurbanisme_fr.jpg", ar: "ministere_de_ministre_lurbanisme_ar.jpg" },
    { id: "provincial_Oued_Eddahab", fr: "provincial_Oued_Eddahab_fr.jpg", ar: "provincial_Oued_Eddahab_ar.jpg" }
];

export default function PartnerSlider() {
    const { language, t } = useLanguageStore();

    // Double the partners list for seamless loop
    const list = [...partners, ...partners];

    return (
        <section id="partners" className="py-16 bg-white overflow-hidden">
            <div className="container mx-auto px-4 mb-10">
                <h2 className="text-3xl font-bold text-center text-gray-800 relative inline-block left-1/2 -translate-x-1/2">
                    {t('partners_title')}
                    <span className="absolute bottom-0 left-0 w-1/2 h-1 bg-secondary -mb-2"></span>
                </h2>
            </div>

            <div className="relative flex overflow-x-hidden group">
                <div className="flex animate-marquee whitespace-nowrap py-4">
                    {list.map((partner, index) => (
                        <div key={index} className="mx-8 flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-500 opacity-70 hover:opacity-100 flex items-center justify-center w-40 h-24">
                            <img
                                src={`/images/partenaires/${language}/${partner[language]}`}
                                alt={`Partner ${partner.id}`}
                                className="max-w-full max-h-full object-contain"
                            />
                        </div>
                    ))}
                </div>

                <div className="absolute top-0 flex animate-marquee2 whitespace-nowrap py-4">
                    {list.map((partner, index) => (
                        <div key={`dup-${index}`} className="mx-8 flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-500 opacity-70 hover:opacity-100 flex items-center justify-center w-40 h-24">
                            <img
                                src={`/images/partenaires/${language}/${partner[language]}`}
                                alt={`Partner ${partner.id}`}
                                className="max-w-full max-h-full object-contain"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes marquee2 {
          0% { transform: translateX(50%); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          display: flex;
          animation: marquee 30s linear infinite;
        }
        .animate-marquee2 {
          display: flex;
          animation: marquee2 30s linear infinite;
        }
        .group:hover .animate-marquee,
        .group:hover .animate-marquee2 {
          animation-play-state: paused;
        }
      `}</style>
        </section>
    );
}
