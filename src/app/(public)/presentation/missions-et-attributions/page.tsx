"use client";

import { useLanguageStore } from "@/store/languageStore";
import { ClipboardList, Printer, Mail, X, Send } from "lucide-react";
import { useRef, useState } from "react";
import { useReactToPrint } from "react-to-print";


export default function MissionsPage() {
  const { language, t } = useLanguageStore();
  
  const contentRef = useRef<HTMLDivElement>(null);
  const [showEmailModal, setShowEmailModal] = useState(false);

  const handlePrint = useReactToPrint({
      contentRef,
      documentTitle: language === 'ar' ? 'مهام واختصاصات الوكالة الحضرية للداخلة' : 'Missions et Attributions AUDOE',
  });

  const missionsFr = [
    "Réaliser les études nécessaires à l'établissement des schémas directeurs d'aménagement urbain et suivre l'exécution des orientations qui y sont définies ;",
    "Programmer les projets d'aménagement inhérents à la réalisation des objectifs des schémas directeurs ;",
    "Préparer les projets de documents d'urbanisme réglementaire, notamment les plans de zonage, les plans d'aménagement et les plans de développement ;",
    "Donner un avis conforme dans un délai maximum de 1 mois sur tous les projets de lotissements, groupes d'habitations, morcellements et constructions, qui doivent lui être transmis, à cet effet, par les autorités compétentes ;",
    "Contrôler la conformité des lotissements, morcellements, groupes d'habitations et constructions en cours de réalisation avec les dispositions législatives et réglementaires en vigueur et avec les autorisations de lotir, de morceler, de créer des groupes d'habitations ou de construire accordées ;",
    "Réaliser les études de projets d'aménagement de secteurs particuliers et exécuter tous projets de travaux édilitaires ou d'aménagement pour le compte de l'Etat, des collectivités locales ou pour toute autre personne publique ou privée qui en ferait la demande lorsque le projet est d'utilité publique ;",
    "Promouvoir et réaliser des opérations de réhabilitation urbaine, de rénovation immobilière et de restructuration de quartiers dépourvus d'équipements d'infrastructure et à cette fin, réaliser les études et acquérir les immeubles nécessaires à ces opérations ;",
    "Prendre des participations dans toute entreprise dont l'activité correspond aux objectifs et aux missions qui lui sont assignés ;",
    "Promouvoir avec l'assistance des corps élus concernés, la constitution et le développement des groupements de propriétaires en mettant à leur disposition les cadres nécessaires en vue de faciliter la mise en œuvre des documents d'urbanisme et notamment, susciter la création d'associations syndicales en application de la législation en vigueur en la matière et veiller au suivi des opérations menées par lesdites associations en coordination avec les conseils communaux précités ;",
    "Fournir son assistance technique aux collectivités locales en matière d'urbanisme et d'aménagement ainsi qu'aux opérateurs publics et privés qui en feraient la demande, dans leurs actions d'aménagement ;",
    "Collecter et diffuser toutes informations relatives au développement urbanistique des préfectures et / ou provinces situées dans le ressort territorial de l'agence."
  ];

  const missionsAr = [
    "القيام بالدراسات اللازمة لإعداد المخططات التوجيهية للتهيئة العمرانية ومتابعة تنفيذ التوجهات المحددة فيها؛",
    "برمجة مشاريع التهيئة المرتبطة بتحقيق أهداف المخططات التوجيهية؛",
    "تحضير مشاريع وثائق التعمير التنظيمية، لاسيما تصاميم التنطيق وتصاميم التهيئة وتصاميم التنمية؛",
    "إبداء الرأي المطابق داخل أجل أقصاه شهر واحد في جميع مشاريع التجزئات والمجموعات السكنية والتقسيمات والبناء، التي يجب أن تحال إليها لهذا الغرض من طرف السلطات المختصة؛",
    "مراقبة مطابقة التجزئات والتقسيمات والمجموعات السكنية والمباني في طور الإنجاز للنصوص التشريعية والتنظيمية الجاري بها العمل ولرخص التجزئة أو التقسيم أو إحداث المجموعات السكنية أو البناء الممنوحة؛",
    "إنجاز دراسات مشاريع تهيئة قطاعات معينة وتنفيذ جميع مشاريع أشغال التجهيز أو التهيئة لحساب الدولة أو الجماعات المحلية أو لأي شخص عام أو خاص يطلب ذلك عندما يكون المشروع ذا منفعة عامة؛",
    "تشجيع وإنجاز عمليات التأهيل الحضري والتجديد العقاري وإعادة هيكلة الأحياء المفتقرة للبنيات التحتية، ولهذا الغرض القيام بالدراسات واقتناء العقارات اللازمة لهذه العمليات؛",
    "المساهمة في أي مؤسسة يتوافق نشاطها مع الأهداف والمهام المسندة إليها؛",
    "العمل بمساعدة الهيئات المنتخبة المعنية على تشجيع تأسيس وتنمية تجمعات الملاكين بوضع الأطر اللازمة رهن إشارتهم لتسهيل تنفيذ وثائق التعمير لاسيما تشجيع إحداث الجمعيات النقابية تطبيقا للتشريع الجاري به العمل في هذا المجال والسهر على تتبع العمليات المنجزة من طرف هذه الجمعيات بتنسيق مع المجالس الجماعية المذكورة؛",
    "تقديم المساعدة التقنية للجماعات المحلية في ميدان التعمير والتهيئة وكذا للفاعلين العموميين والخواص الذين يطلبون ذلك في أعمالهم المتعلقة بالتهيئة؛",
    "جمع ونشر جميع المعلومات المتعلقة بالتنمية العمرانية للعمالات و/أو الأقاليم الواقعة داخل النفوذ الترابي للوكالة."
  ];

  const missionsList = language === 'ar' ? missionsAr : missionsFr;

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
                    {t("pres_missions")}
                </h1>
                <p className="text-white/90 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
                    {t("pres_missions_desc")}
                </p>
            </div>
        </div>

        <div className={`container mx-auto px-4 lg:px-8 py-12 md:py-16 -mt-10 overflow-visible ${language === 'ar' ? 'rtl font-cairo' : 'ltr font-outfit'}`}>
            <div className="max-w-5xl mx-auto">
                {/* Modern Card Layout - Forced White */}
                <div className="bg-white rounded-2xl md:rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 p-6 md:p-10 lg:p-16 relative overflow-hidden group">
                    
                    <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
                        <div className="flex flex-col md:flex-row items-center gap-6 text-center md:text-start">
                            <div className="w-16 h-16 md:w-20 md:h-20 bg-primary/5 text-primary rounded-2xl flex items-center justify-center shrink-0 border border-primary/10 shadow-sm">
                                <ClipboardList size={32} />
                            </div>
                            <div>
                                <h2 className="text-2xl md:text-4xl font-extrabold text-slate-900">
                                    {language === 'ar' ? 'المهام والاختصاصات' : 'Missions et Attributions'}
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

                    <p className="text-lg md:text-xl text-slate-600 leading-relaxed mb-12 text-justify font-medium">
                        {language === 'ar' 
                            ? "في حدود نفوذها الترابي، تكلف الوكالة الحضرية للداخلة - وادي الذهب خاصة بـ :" 
                            : "Dans les limites de son ressort territorial, l'Agence Urbaine d'Oued Eddahab-Aousserd est chargée notamment de :"}
                    </p>

                    <div className="print-container" ref={contentRef}>
                        <div className="grid grid-cols-1 gap-6 md:gap-8">
                            {missionsList.map((mission, index) => (
                                <div 
                                    key={index} 
                                    className="group/item flex flex-col md:flex-row items-start gap-6 p-6 md:p-8 rounded-2xl md:rounded-3xl bg-slate-50 border border-slate-100 hover:border-primary/50 hover:bg-white hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 print:transform-none print:shadow-none print:border-slate-200"
                                >
                                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white text-primary flex items-center justify-center font-black text-lg md:text-xl shrink-0 shadow-sm group-hover/item:bg-primary group-hover/item:text-white transition-colors duration-500 border border-slate-100 print:bg-slate-100 print:text-black">
                                        {index + 1}
                                    </div>
                                    <div className="pt-0 md:pt-2 flex-1">
                                        <p className="text-slate-600 group-hover/item:text-slate-900 leading-relaxed transition-colors duration-500 text-base md:text-lg text-justify print:text-black">
                                            {mission}
                                        </p>
                                    </div>
                                </div>
                            ))}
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
                                        <input type="text" defaultValue={language === 'ar' ? 'مهام واختصاصات الوكالة الحضرية للداخلة' : 'Missions et Attributions - Agence Urbaine de Dakhla'} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all" />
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
