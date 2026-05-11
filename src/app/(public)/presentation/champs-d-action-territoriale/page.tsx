"use client";
import { useLanguageStore } from "@/store/languageStore";
import { MapPin, Printer, Mail, X, Send, Globe } from "lucide-react";
import { useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";
import Image from "next/image";

export default function ChampsActionPage() {
    const { language, t } = useLanguageStore();
    const contentRef = useRef<HTMLDivElement>(null);
    const [showEmailModal, setShowEmailModal] = useState(false);

    const handlePrint = useReactToPrint({
        contentRef,
        documentTitle: language === 'ar' ? 'مجال التدخل الترابي - الوكالة الحضرية' : 'Champs d\'action territoriale - AUDOE',
    });

    const contentFr = (
        <div className="space-y-6 text-justify leading-relaxed">
            <p>
                En vertu des dispositions de l'article 2 du décret n°2-03-221 du 14 rabii I 1425 (4 mai 2004), le ressort territorial de l’Agence Urbaine d&apos;Oued Eddahab-Aousserd comprend les provinces d&apos;Oued Ed-Dahab et Aousserd, qui constitue l’ensemble de la région de Dakhla-Oued Ed-Dahab.
            </p>
            <p>
                Ladite région est située à l&apos;extrême Sud-Ouest du territoire national. Elle couvre une superficie de 142 865 km², soit 20% de la superficie totale du Royaume. Elle est délimitée au Nord par la région de Laayoune-Sakia El Hamra, à l&apos;Ouest par l&apos;océan atlantique, au Sud et à l&apos;Est par la République Islamique de Mauritanie.
            </p>
            <p>
                La Région de Dakhla-Oued Eddahab est constituée de deux provinces comprenant 13 communes dont 2 urbaines.
            </p>
            <p>
                La Province d'Oued Eddahab couvre une superficie de 76.948 Km². Celle d'Aousserd couvre une superficie de 65.917 Km².
            </p>
        </div>
    );

    const contentAr = (
        <div className="space-y-6 text-justify leading-relaxed font-cairo">
            <p>
                بناءً على مقتضيات المادة 2 من المرسوم رقم 2-03-221 بتاريخ 14 ربيع الأول 1425 (4 مايو 2004)، يشمل النفوذ الترابي للوكالة الحضرية لوادي الذهب-أوسرد إقليمي وادي الذهب وأوسرد، واللذين يشكلان مجموع جهة الداخلة-وادي الذهب.
            </p>
            <p>
                تقع هذه الجهة في أقصى الجنوب الغربي للمملكة، وتغطي مساحة قدرها 142.865 كلم²، أي ما يعادل 20% من المساحة الإجمالية للمملكة. يحدها شمالاً جهة العيون-الساقية الحمراء، وغرباً المحيط الأطلسي، وجنوباً وشرقاً الجمهورية الإسلامية الموريتانية.
            </p>
            <p>
                تتكون جهة الداخلة-وادي الذهب من إقليمين يضمان 13 جماعة، منها جماعتان حضريتان.
            </p>
            <p className="font-semibold text-primary">
                يمتد إقليم وادي الذهب على مساحة 76.948 كلم²، بينما يمتد إقليم أوسرد على مساحة 65.917 كلم².
            </p>
        </div>
    );

    return (
        <div className="min-h-screen bg-white text-slate-900">
            {/* Maroon Theme Hero Section */}
            <div className="bg-gradient-to-br from-primary via-primary to-primary/80 text-white py-16 md:py-20 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/40 rounded-full filter blur-[100px]" />
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/30 rounded-full filter blur-[100px]" />
                </div>

                <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center">
                    <h1 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${language === 'ar' ? 'font-cairo' : 'font-outfit'}`}>
                        {language === 'ar' ? 'مجال التدخل الترابي' : 'Champs d\'action territoriale'}
                    </h1>
                    <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                        {language === 'ar' ? 'النطاق الجغرافي لتدخل الوكالة الحضرية' : 'Le périmètre d\'intervention géographique de l\'agence.'}
                    </p>
                </div>
            </div>

            <div className={`container mx-auto px-4 lg:px-8 py-20 -mt-10 overflow-visible ${language === 'ar' ? 'rtl font-cairo' : 'ltr font-outfit'}`}>
                <div className="max-w-5xl mx-auto">
                    {/* Modern Card Layout - Forced White */}
                        <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl shadow-slate-200/60 border border-slate-100 p-6 md:p-10 lg:p-16 relative overflow-hidden group">

                            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
                                <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-start">
                                    <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/5 text-primary rounded-2xl flex items-center justify-center shrink-0 border border-primary/10 shadow-sm">
                                        <MapPin size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900">
                                            {language === 'ar' ? 'النفوذ الترابي' : 'Ressort Territorial'}
                                        </h2>
                                    </div>
                                </div>

                                {/* Top corner actions */}
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => handlePrint()}
                                        className="group flex items-center justify-center w-12 h-12 rounded-full bg-primary hover:bg-primary/90 text-white transition-all duration-400 shadow-lg shadow-primary/20"
                                        title={language === 'ar' ? 'طباعة' : 'Imprimer'}
                                    >
                                        <Printer size={20} className="transform group-hover:scale-110 transition-transform" />
                                    </button>
                                    <button
                                        onClick={() => setShowEmailModal(true)}
                                        className="group flex items-center justify-center w-12 h-12 rounded-full bg-primary hover:bg-primary/90 text-white transition-all duration-300 shadow-lg shadow-primary/20"
                                        title={language === 'ar' ? 'مشاركة عبر البريد' : 'Envoyer par e-mail'}
                                    >
                                        <Mail size={20} className="transform group-hover:scale-110 transition-transform" />
                                    </button>
                                </div>
                            </div>

                        <div className="print-container" ref={contentRef}>
                            <div className="grid grid-cols-1 gap-12">
                                <div className="text-xl text-slate-600 leading-relaxed font-medium">
                                    {language === 'ar' ? contentAr : contentFr}
                                </div>

                                {/* Image Section */}
                                <div className="relative h-[300px] md:h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl group/img border-4 border-white">
                                    <Image
                                        src="/images/Champs_territoriale.jpg"
                                        alt="Carte du ressort territorial"
                                        fill
                                        className="object-contain bg-slate-50 transition-transform duration-700 group-hover/img:scale-105"
                                        priority
                                    />
                                    <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 bg-white/90 backdrop-blur-md px-4 py-2 md:px-6 md:py-3 rounded-xl border border-slate-100 shadow-lg flex items-center gap-3 text-slate-800 font-bold text-sm md:text-base">
                                        <Globe size={18} className="text-primary" />
                                        <span>Dakhla-Oued Ed-Dahab</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Email Modal */}
                        {showEmailModal && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                                <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl relative animate-in fade-in zoom-in duration-200">

                                    <button
                                        onClick={() => setShowEmailModal(false)}
                                        className={`absolute top-4 ${language === 'ar' ? 'left-4' : 'right-4'} text-slate-400 hover:text-primary transition-colors`}
                                    >
                                        <X size={24} />
                                    </button>

                                    <div className="mb-6">
                                        <h3 className="text-2xl font-bold text-slate-900 mb-2">
                                            {language === 'ar' ? 'إرسال عبر البريد' : 'Envoyer par e-mail'}
                                        </h3>
                                        <p className="text-sm text-slate-500">
                                            {language === 'ar' ? 'أرسل هذا الرابط إلى صديق عبر البريد الإلكتروني.' : 'Envoyer ce lien par e-mail à un ami.'}
                                        </p>
                                    </div>

                                    <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowEmailModal(false); }}>
                                        <div className="space-y-1">
                                            <label className="text-sm font-semibold text-slate-700 ml-1">
                                                {language === 'ar' ? 'المستلم' : 'Destinataire'}
                                            </label>
                                            <input type="email" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-sm font-semibold text-slate-700 ml-1">
                                                {language === 'ar' ? 'المرسل' : 'Expéditeur'}
                                            </label>
                                            <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-sm font-semibold text-slate-700 ml-1">
                                                {language === 'ar' ? 'بريدك الإلكتروني' : 'Votre adresse e-mail'}
                                            </label>
                                            <input type="email" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all" />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-sm font-semibold text-slate-700 ml-1">
                                                {language === 'ar' ? 'الموضوع' : 'Sujet'}
                                            </label>
                                            <input type="text" defaultValue={language === 'ar' ? 'مجال التدخل الترابي - الوكالة الحضرية للداخلة' : 'Champs d\'action territoriale - Agence Urbaine de Dakhla'} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all" />
                                        </div>

                                        <div className="flex gap-3 pt-6">
                                            <button
                                                type="button"
                                                onClick={() => setShowEmailModal(false)}
                                                className="flex-1 px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors"
                                            >
                                                {language === 'ar' ? 'إلغاء' : 'Annuler'}
                                            </button>
                                            <button
                                                type="submit"
                                                className="flex-1 px-4 py-3 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
                                            >
                                                <Send size={18} className={language === 'ar' ? 'rotate-180' : ''} />
                                                {language === 'ar' ? 'إرسال' : 'Expédier'}
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                    </div>
                </div>
            </div>
        </div>

    );
}
