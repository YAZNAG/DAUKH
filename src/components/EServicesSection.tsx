"use client";

import { useState } from "react";
import { useLanguageStore } from "@/store/languageStore";
import Link from "next/link";

const E_SERVICES = [
    {
        id: 'enote',
        titleFr: 'E-NOTE',
        titleAr: 'المذكرة الإلكترونية',
        image: '/images/eservice_enote.png',
        actions: [
            { labelFr: 'Déposer', labelAr: 'إيداع', href: '/services-en-ligne/e-note' },
            { labelFr: 'Suivre', labelAr: 'تتبع', href: '/services-en-ligne/e-note/suivre' }
        ],
        descFr: 'Plateforme pour déposer et suivre vos notes en ligne en toute simplicité.',
        descAr: 'منصة لإيداع وتتبع مذكراتكم عبر الإنترنت بكل سهولة.'
    },
    {
        id: 'preinstruction',
        titleFr: 'PRÉ-INSTRUCTIONS',
        titleAr: 'التعليمات المسبقة',
        image: '/images/eservice_preinstruction.png',
        actions: [
            { labelFr: 'Déposer', labelAr: 'إيداع', href: '/services-en-ligne/pre-instruction-en-ligne' },
            { labelFr: 'Suivre', labelAr: 'تتبع', href: '/services-en-ligne/pre-instruction-en-ligne/suivre' }
        ],
        descFr: 'Informez-vous sur les pré-instructions nécessaires avant tout dépôt officiel.',
        descAr: 'الاطلاع على التعليمات المسبقة الضرورية قبل أي إيداع رسمي.'
    },
    {
        id: 'ereclamation',
        titleFr: 'E-RÉCLAMATION',
        titleAr: 'الشكايات الإلكترونية',
        image: '/images/eservice_reclamation.png',
        actions: [
            { labelFr: 'Déposer', labelAr: 'إيداع', href: 'https://matnuhpv.chikaya.ma/index.php?page=citoyen.AccueilCitoyen' },
            { labelFr: 'Suivre', labelAr: 'تتبع', href: 'https://matnuhpv.chikaya.ma/index.php?page=citoyen.SuivreDemande' }
        ],
        descFr: 'Déposez vos réclamations et suivez leur état d\'avancement en temps réel.',
        descAr: 'إيداع الشكايات وتتبع حالة معالجتها في الوقت الفعلي.'
    },
    {
        id: 'geoportail',
        titleFr: 'GÉO-PORTAIL',
        titleAr: 'البوابة الجغرافية',
        image: '/images/geoportail_dakhla_map.jpg',
        actions: [
            { labelFr: 'Consulter', labelAr: 'استشارة', href: 'https://taamir.gov.ma/karazal/' }
        ],
        descFr: 'Explorez le patrimoine territorial via notre portail cartographique interactif.',
        descAr: 'استكشاف التراث الترابي عبر بوابتنا الكارتوغرافية التفاعلية.'
    },
    {
        id: 'demande-info',
        titleFr: 'DEMANDE D\'INFORMATION',
        titleAr: 'طلب المعلومات',
        image: '/images/pdar_imlili.jpg',
        actions: [
            { labelFr: 'Déposer', labelAr: 'إيداع', href: '/#contact' },
            { labelFr: 'Suivre', labelAr: 'تتبع', href: '/#contact' }
        ],
        descFr: 'Soumettez vos demandes d\'information et recevez des réponses rapides.',
        descAr: 'قدم طلبات المعلومات واحصل على ردود سريعة.'
    },
    {
        id: 'bureau-ordre',
        titleFr: 'BUREAU D\'ORDRE DIGITAL',
        titleAr: 'مكتب الضبط الرقمي',
        image: '/images/siege_auoea.jpg',
        actions: [
            { labelFr: 'Déposer', labelAr: 'إيداع', href: 'https://bodigital.gov.ma/index.php?page=courrier.FormulaireDemande' },
            { labelFr: 'Suivre', labelAr: 'تتبع', href: 'https://bodigital.gov.ma/index.php?page=courrier.SuiviFormulaireDemande' }
        ],
        descFr: 'Déposez et suivez vos courriers via le bureau d\'ordre digital.',
        descAr: 'إيداع وتتبع مراسلاتكم عبر مكتب الضبط الرقمي.'
    }
];

export default function EServicesSection() {
    const { language } = useLanguageStore();
    const [activeIndex, setActiveIndex] = useState<number | null>(null);
    const isArabic = language === 'ar';

    return (
        <section
            className="relative overflow-hidden"
            dir={isArabic ? 'rtl' : 'ltr'}
            id="e-services-section"
            style={{
                background: '#f8fafc',
                padding: '0',
                margin: '0',
            }}
        >
            {/* Section Header */}
            <div
                style={{
                    padding: '1.5rem 1rem 1rem 1rem',
                }}
            >
                <div style={{ width: '100%', maxWidth: 'none', margin: '0' }}>
                    <h2
                        className={isArabic ? 'font-cairo' : 'font-outfit'}
                        style={{
                            color: '#0f172a',
                            fontSize: '2rem',
                            fontWeight: 800,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            borderLeft: isArabic ? 'none' : '5px solid #f0c040',
                            borderRight: isArabic ? '5px solid #f0c040' : 'none',
                            paddingLeft: isArabic ? '0' : '1rem',
                            paddingRight: isArabic ? '1rem' : '0',
                            margin: 0,
                        }}
                    >
                        {isArabic ? 'الخدمات الإلكترونية' : 'E-SERVICES'}
                    </h2>
                </div>
            </div>

            {/* Panels Container */}
            <div
                style={{
                    padding: '0',
                    margin: '0',
                }}
            >
                <div
                    className="flex flex-col md:flex-row h-[800px] md:h-[480px]"
                    onMouseLeave={() => setActiveIndex(null)}
                    style={{
                        width: '100%',
                        maxWidth: 'none',
                        margin: '0',
                        gap: '4px',
                        overflow: 'hidden',
                    }}
                >
                    {E_SERVICES.map((service, index) => {
                        const isActive = index === activeIndex;

                        return (
                            <div
                                key={service.id}
                                onMouseEnter={() => setActiveIndex(index)}
                                style={{
                                    flex: isActive ? '4' : '1',
                                    position: 'relative',
                                    cursor: 'pointer',
                                    overflow: 'hidden',
                                    transition: 'flex 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                                    minWidth: isActive ? '0' : '70px',
                                    minHeight: isActive ? '0' : '70px',
                                }}
                            >
                                {/* Background Image */}
                                <div
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        backgroundImage: `url(${service.image})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center',
                                        transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                                        transform: isActive ? 'scale(1.05)' : 'scale(1)',
                                    }}
                                />

                                {/* Dark Overlay - uses sleek dark neutral tones */}
                                <div
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        background: isActive
                                            ? 'linear-gradient(to top, rgba(15,23,42,0.9) 0%, rgba(15,23,42,0.5) 50%, rgba(15,23,42,0.2) 100%)'
                                            : 'linear-gradient(to top, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.7) 50%, rgba(15,23,42,0.4) 100%)',
                                        transition: 'background 0.5s ease',
                                    }}
                                />

                                {/* Collapsed State - Vertical Text */}
                                <div
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        opacity: isActive ? 0 : 1,
                                        transition: 'opacity 0.3s ease',
                                        pointerEvents: isActive ? 'none' : 'auto',
                                    }}
                                >
                                    <span
                                        className={`${isArabic ? 'font-cairo' : 'font-outfit'} md:[writing-mode:vertical-lr] md:rotate-180`}
                                        style={{
                                            color: '#ffffff',
                                            fontSize: '1.4rem',
                                            fontWeight: 600,
                                            letterSpacing: '0.15em',
                                            textTransform: 'uppercase',
                                            textOrientation: 'mixed',
                                            whiteSpace: 'nowrap',
                                            textShadow: '0 2px 8px rgba(0,0,0,0.5)',
                                        }}
                                    >
                                        {isArabic ? service.titleAr : service.titleFr}
                                    </span>
                                </div>

                                {/* Expanded State - Content */}
                                <div
                                    style={{
                                        position: 'absolute',
                                        inset: 0,
                                        display: 'flex',
                                        flexDirection: 'column',
                                        justifyContent: 'space-between',
                                        padding: '2rem',
                                        opacity: isActive ? 1 : 0,
                                        transition: 'opacity 0.4s ease 0.15s',
                                        pointerEvents: isActive ? 'auto' : 'none',
                                    }}
                                >
                                    {/* Title at top */}
                                    <div>
                                        <h3
                                            className={isArabic ? 'font-cairo' : 'font-outfit'}
                                            style={{
                                                color: '#ffffff',
                                                fontSize: '2rem',
                                                fontWeight: 800,
                                                letterSpacing: '0.05em',
                                                textTransform: 'uppercase',
                                                textShadow: '0 2px 12px rgba(0,0,0,0.4)',
                                                marginBottom: '0.75rem',
                                                lineHeight: 1.2,
                                            }}
                                        >
                                            {isArabic ? service.titleAr : service.titleFr}
                                        </h3>
                                        <p
                                            className={isArabic ? 'font-cairo' : ''}
                                            style={{
                                                color: 'rgba(255,255,255,0.85)',
                                                fontSize: '1rem',
                                                lineHeight: 1.6,
                                                maxWidth: '500px',
                                                textShadow: '0 1px 4px rgba(0,0,0,0.3)',
                                            }}
                                        >
                                            {isArabic ? service.descAr : service.descFr}
                                        </p>
                                    </div>

                                    {/* Action Buttons at bottom */}
                                    <div
                                        style={{
                                            display: 'flex',
                                            gap: '1rem',
                                            flexWrap: 'wrap',
                                        }}
                                    >
                                        {service.actions.map((action, idx) => (
                                            <Link
                                                key={idx}
                                                href={action.href}
                                                target={action.href.startsWith('http') ? "_blank" : undefined}
                                                rel={action.href.startsWith('http') ? "noopener noreferrer" : undefined}
                                                onClick={(e) => e.stopPropagation()}
                                                className={isArabic ? 'font-cairo' : 'font-outfit'}
                                                style={{
                                                    display: 'inline-flex',
                                                    alignItems: 'center',
                                                    gap: '0.5rem',
                                                    padding: '0.7rem 2rem',
                                                    borderRadius: '50px',
                                                    border: '1px solid rgba(255,255,255,0.4)',
                                                    color: '#ffffff',
                                                    fontSize: '0.95rem',
                                                    fontWeight: 500,
                                                    letterSpacing: '0.03em',
                                                    textDecoration: 'none',
                                                    backdropFilter: 'blur(8px)',
                                                    background: 'rgba(255,255,255,0.1)',
                                                    transition: 'all 0.3s ease',
                                                    cursor: 'pointer',
                                                }}
                                                onMouseEnter={(e) => {
                                                    e.currentTarget.style.background = '#ffffff';
                                                    e.currentTarget.style.color = '#0f172a';
                                                    e.currentTarget.style.borderColor = '#ffffff';
                                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                                                }}
                                                onMouseLeave={(e) => {
                                                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)';
                                                    e.currentTarget.style.color = '#ffffff';
                                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)';
                                                    e.currentTarget.style.transform = 'translateY(0)';
                                                    e.currentTarget.style.boxShadow = 'none';
                                                }}
                                            >
                                                {isArabic ? action.labelAr : action.labelFr}
                                            </Link>
                                        ))}
                                    </div>
                                </div>

                                {/* Bottom gradient bar for collapsed panels */}
                                {!isActive && (
                                    <div
                                        style={{
                                            position: 'absolute',
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            height: '4px',
                                            background: 'linear-gradient(90deg, #f0c040, #B8860B)',
                                            opacity: 0.7,
                                        }}
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
