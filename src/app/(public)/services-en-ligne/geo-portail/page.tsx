"use client";

import { useLanguageStore } from "@/store/languageStore";
import { Map, ArrowRight, Layers, MapPin, Search, Globe, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function GeoPortailPage() {
    const { language } = useLanguageStore();
    const isArabic = language === 'ar';

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-primary via-primary/95 to-slate-900 text-white py-24 relative overflow-hidden">
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/20 rounded-full filter blur-[120px] -mr-48 -mt-48" />
                    <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/20 rounded-full filter blur-[100px] -ml-24 -mb-24" />
                </div>
                
                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold text-sm mb-8">
                            <Globe size={16} className="text-secondary animate-pulse" />
                            {isArabic ? 'بوابة المعلومات الجغرافية المكانية' : 'Portail d\'Information Géo-Spatiale'}
                        </div>
                        
                        <h1 className={`text-5xl lg:text-7xl font-bold mb-8 leading-tight ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                            {isArabic ? 'البوابة الجغرافية' : 'Géo-Portail'}
                        </h1>
                        
                        <p className="text-white/80 text-xl lg:text-2xl mb-12 leading-relaxed max-w-2xl">
                            {isArabic 
                                ? 'استكشف تصاميم التهيئة، البيانات العقارية، والمعلومات الجغرافية لجهة الداخلة - وادي الذهب عبر واجهة تفاعلية متطورة.' 
                                : 'Explorez les plans d\'aménagement, les données foncières et les couches géographiques de la région via une interface interactive avancée.'}
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <button className="px-10 py-5 bg-secondary hover:bg-secondary/90 text-white rounded-2xl font-bold text-lg transition-all shadow-2xl shadow-secondary/30 flex items-center gap-3 group">
                                <Map size={24} />
                                {isArabic ? 'فتح الخريطة التفاعلية' : 'Explorer la carte'}
                                <ChevronRight size={20} className={`group-hover:translate-x-1 transition-transform ${isArabic ? 'rotate-180' : ''}`} />
                            </button>
                            <Link href="/services-en-ligne/geo-portail/suivre" className="px-10 py-5 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white rounded-2xl font-bold text-lg transition-all flex items-center gap-3">
                                <Search size={22} />
                                {isArabic ? 'تتبع طلباتي' : 'Suivre mes demandes'}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 -mt-16 relative z-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { icon: Layers, fr: 'Couches thématiques', ar: 'طبقات موضوعاتية', descFr: 'Infrastructure, Réseaux, Zonage', descAr: 'البنية التحتية، الشبكات، التقطيع' },
                        { icon: MapPin, fr: 'Localisation précise', ar: 'تحديد الموقع بدقة', descFr: 'Recherche par coordonnées GPS', descAr: 'البحث بالإحداثيات الجغرافية' },
                        { icon: Search, fr: 'Analyse spatiale', ar: 'تحليل مكاني', descFr: 'Outils de mesure et calcul', descAr: 'أدوات القياس والحساب' },
                        { icon: Globe, fr: 'Données ouvertes', ar: 'بيانات مفتوحة', descFr: 'Accès aux métadonnées publiques', descAr: 'الولوج للمعلومات العامة' }
                    ].map((feature, idx) => (
                        <div key={idx} className={`bg-white p-8 rounded-[32px] shadow-xl shadow-slate-200/50 border border-slate-100 hover:-translate-y-2 transition-all duration-300 ${isArabic ? 'text-right' : 'text-left'}`}>
                            <div className="w-14 h-14 bg-primary/5 text-primary rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                                <feature.icon size={28} />
                            </div>
                            <h3 className={`font-bold text-slate-900 text-lg mb-2 ${isArabic ? 'font-cairo' : 'font-outfit'}`}>{isArabic ? feature.ar : feature.fr}</h3>
                            <p className="text-slate-500 text-sm">{isArabic ? feature.descAr : feature.descFr}</p>
                        </div>
                    ))}
                </div>

                <div className="py-24">
                    <div className="bg-white rounded-[48px] p-8 lg:p-20 shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                            <div className={isArabic ? 'text-right' : 'text-left'}>
                                <h2 className={`text-4xl md:text-5xl font-bold text-slate-900 mb-8 leading-tight ${isArabic ? 'font-cairo' : 'font-outfit'}`}>
                                    {isArabic ? 'تجربة استخدام ذكية وبديهية' : 'Une expérience utilisateur intelligente'}
                                </h2>
                                <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                                    {isArabic 
                                        ? 'توفر البوابة الجغرافية للوكالة الحضرية أدوات متقدمة للمهنيين والمواطنين للوصول إلى المعلومة التعميرية في بضع ثوانٍ، مما يسهل اتخاذ القرارات وإعداد المشاريع.' 
                                        : 'Le Géo-Portail de l\'Agence Urbaine offre des outils avancés aux professionnels et citoyens pour accéder à l\'information urbanistique en quelques secondes, facilitant la prise de décision.'}
                                </p>
                                <ul className="space-y-4 mb-10">
                                    {[
                                        { fr: 'Plans d\'aménagement homologués', ar: 'تصاميم التهيئة المصادق عليها' },
                                        { fr: 'Zones de servitudes et contraintes', ar: 'مناطق الارتفاقات والإكراهات' },
                                        { fr: 'Patrimoine architectural protégé', ar: 'التراث المعماري المحمي' }
                                    ].map((item, idx) => (
                                        <li key={idx} className={`flex items-center gap-3 font-medium text-slate-700 ${isArabic ? 'flex-row-reverse' : ''}`}>
                                            <div className="w-6 h-6 rounded-full bg-secondary/20 text-secondary flex items-center justify-center shrink-0">
                                                <ChevronRight size={14} className={isArabic ? 'rotate-180' : ''} />
                                            </div>
                                            {isArabic ? item.ar : item.fr}
                                        </li>
                                    ))}
                                </ul>
                                <button className="px-8 py-4 bg-primary text-white rounded-2xl font-bold hover:shadow-xl hover:shadow-primary/30 transition-all flex items-center gap-3">
                                    {isArabic ? 'طلب الوصول إلى البيانات' : 'Demander l\'accès aux données'}
                                    <ArrowRight size={18} className={isArabic ? 'rotate-180' : ''} />
                                </button>
                            </div>
                            
                            <div className="relative">
                                {/* Visual representation of a map interface */}
                                <div className="aspect-square bg-slate-100 rounded-[40px] border-8 border-white shadow-2xl relative overflow-hidden">
                                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80')] opacity-40 bg-cover bg-center" />
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
                                    
                                    {/* UI Overlays */}
                                    <div className="absolute top-6 left-6 w-48 h-12 bg-white/90 backdrop-blur-md rounded-xl shadow-lg border border-white/20 flex items-center px-4">
                                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                                            <div className="w-2/3 h-full bg-primary" />
                                        </div>
                                    </div>
                                    <div className="absolute bottom-6 right-6 flex flex-col gap-2">
                                        <div className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-800 font-bold hover:bg-slate-50 cursor-pointer">+</div>
                                        <div className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-800 font-bold hover:bg-slate-50 cursor-pointer">-</div>
                                    </div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                        <MapPin size={48} className="text-secondary drop-shadow-2xl animate-bounce" />
                                    </div>
                                </div>
                                <div className="absolute -z-10 -bottom-10 -left-10 w-full h-full bg-secondary/5 rounded-[40px] rotate-6" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
