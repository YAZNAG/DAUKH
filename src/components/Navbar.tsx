"use client";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown, Phone, Mail, Search } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useLanguageStore } from "@/store/languageStore";
import { useSettingsStore } from "@/store/settingsStore";
import { useRouter } from "next/navigation";

// Fallback nav items used while API loads
const fallbackNavItems: NavItem[] = [
  { label: "Accueil", arLabel: "الرئيسية", href: "/" },
  {
    label: "Présentation", arLabel: "تقديم", href: "/presentation",
    children: [
      { label: "Création", arLabel: "إحداث", href: "/presentation/creation" },
      { label: "Missions et Attributions", arLabel: "مهام واختصاصات", href: "/presentation/missions-et-attributions" },
      { label: "Champs d'action territoriale", arLabel: "مجالات التدخل الترابي", href: "/presentation/champs-d-action-territoriale" },
      { label: "Organisation structurelle", arLabel: "الهيكل التنظيمي", href: "/presentation/organisation-structurelle" },
      { label: "Responsables de l'AUDOE", arLabel: "مسؤولو الوكالة", href: "/presentation/responsables-auoea" },
    ],
  },
  {
    label: "Gestion Urbaine", arLabel: "التدبير الحضري", href: "/gestion-urbaine",
    children: [
      { label: "Procédures d'autorisation", arLabel: "مسطرة الدراسة", href: "/gestion-urbaine/procedures-d-autorisation" },
      { label: "Assistance technique et architecturale", arLabel: "المساعدة التقنية والمعمارية", href: "/gestion-urbaine/assistance-technique-et-architecturale" },
      { label: "Contrôle de chantier", arLabel: "مراقبة الأوراش", href: "/gestion-urbaine/controle-de-chantier" },
    ],
  },
  {
    label: "Planification Urbaine", arLabel: "التخطيط الحضري", href: "/planification-urbaine",
    children: [
      { label: "Documents d'urbanisme", arLabel: "وثائق التعمير", href: "/planification-urbaine/documents-d-urbanisme" },
      { label: "Études urbanistiques", arLabel: "الدراسات العامة", href: "/article/etudes-urbanistiques-et-architecurales" },
    ],
  },
  { label: "Services en Ligne", arLabel: "الخدمات الرقمية", href: "/services-en-ligne",
    children: [
      { label: "Pré-instruction en ligne", arLabel: "المعالجة المسبقة عبر الإنترنت", href: "/services-en-ligne/pre-instruction-en-ligne" },
      { label: "E-Note", arLabel: "الملاحظة الإلكترونية", href: "/services-en-ligne/e-note" },
      { label: "Réclamation en ligne", arLabel: "الشكاوى عبر الإنترنت", href: "https://matnuhpv.chikaya.ma/index.php?page=citoyen.AccueilCitoyen" },
      { label: "Demande d'informations", arLabel: "طلب المعلومات", href: "/services-en-ligne/demande-d-informations" },
      { label: "Documents d'urbanisme en ligne", arLabel: "وثائق التعمير عبر الإنترنت", href: "https://taamir.gov.ma/karazal/" },
      { label: "Bureau d'Ordre Digital", arLabel: "مكتب الضبط الرقمي", href: "https://bodigital.gov.ma/index.php?page=courrier.FormulaireDemande&idOrg=5373&h=fd60a52d4d38a0c07970b3822d7c5286f0424ec50c7b1109e6d87eebbc3419c0" },
      { label: "AJAL", arLabel: "منصة أجل", href: "https://ajal.finances.gov.ma/ajal/login" },
    ],
  },
  {
    label: "Réglementation", arLabel: "النصوص القانونية", href: "/reglementation",
    children: [
      { label: "Dahirs", arLabel: "ظهائر", href: "/reglementation/dahirs" },
      { label: "Décrets", arLabel: "مراسيم", href: "/reglementation/decrets" },
      { label: "Circulaires", arLabel: "دوريات", href: "/reglementation/circulaires" },
      { label: "Arrêtés", arLabel: "قرارات", href: "/reglementation/arretes" },
    ],
  },
  { label: "Actualités", arLabel: "أخبار", href: "/actualites" },
];

interface NavItem {
  label: string;
  arLabel: string;
  href: string;
  isExternal?: boolean;
  children?: NavItem[];
}

interface DbNavMenuItem {
  id: number;
  label: string;
  label_ar: string;
  href: string;
  parent_id: number | null;
  sort_order: number;
  is_external: boolean;
  is_visible: boolean;
}

/**
 * Transform flat records into nested NavItem tree
 */
function buildNavTree(dbItems: DbNavMenuItem[]): NavItem[] {
  const topLevel = dbItems
    .filter((i) => !i.parent_id && i.is_visible)
    .sort((a, b) => a.sort_order - b.sort_order);

  return topLevel.map((item) => {
    const children = dbItems
      .filter((c) => c.parent_id === item.id && c.is_visible)
      .sort((a, b) => a.sort_order - b.sort_order)
      .map((c) => ({
        label: c.label,
        arLabel: c.label_ar || c.label,
        href: c.href,
        isExternal: c.is_external,
      }));

    return {
      label: item.label,
      arLabel: item.label_ar || item.label,
      href: item.href,
      isExternal: item.is_external,
      children: children.length > 0 ? children : undefined,
    };
  });
}

export default function Navbar() {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { language, setLanguage, t } = useLanguageStore();
  const { settings } = useSettingsStore();
  const [navItems, setNavItems] = useState<NavItem[]>(fallbackNavItems);


  // Fetch nav items from API (file-based)
  useEffect(() => {
    const fetchNavItems = async () => {
      try {
        const res = await fetch("/api/nav-menu");
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            const tree = buildNavTree(data as DbNavMenuItem[]);
            if (tree.length > 0) {
              setNavItems(tree);
            }
          }
        }
      } catch {
        // Keep fallback nav items
      }
    };

    fetchNavItems();
  }, []);

  const handleLanguageChange = (lang: 'fr' | 'ar') => {
    setLanguage(lang);
    router.refresh();
  };

  return (
    <>
      <div className="bg-slate-900 text-slate-100 py-2 text-sm">
        <div className="container mx-auto px-4 lg:px-8 flex justify-between items-center">
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"><Phone size={14} /> <span dir="ltr">{settings?.contactPhone || "+212 (0) 5 28 93 75 17"}</span></span>
            <span className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"><Mail size={14} /> {settings?.contactEmail || "contact@audakhla.ma"}</span>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => handleLanguageChange('fr')}
              className={`transition-colors ${language === 'fr' ? 'text-white font-semibold underline decoration-secondary underline-offset-4' : 'hover:text-white'}`}
            >
              Français
            </button>
            <button
              onClick={() => handleLanguageChange('ar')}
              className={`transition-colors ${language === 'ar' ? 'text-white font-semibold underline decoration-secondary underline-offset-4' : 'hover:text-white'}`}
            >
              العربية
            </button>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all duration-300">
        <div className="container mx-auto px-4 lg:px-8 py-4 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src={settings?.logoUrl || "/images/au_dakhla_logo.png"}
              alt={settings?.siteName_fr || "Agence Urbaine de Dakhla"}
              width={100}
              height={100}
              className="w-25 h-15 rounded-xl object-contain"
              priority
            />

          </Link>

          <nav className="hidden lg:flex items-center gap-1 font-medium text-sm">
            {navItems.map((item) => (
              <div key={item.label} className="relative group"
                onMouseEnter={() => item.children && setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}>
                <Link href={item.href}
                  target={item.isExternal ? "_blank" : undefined}
                  rel={item.isExternal ? "noopener noreferrer" : undefined}
                  className="px-3 py-2 rounded-lg text-slate-700 hover:text-primary hover:bg-slate-50 transition-all flex items-center gap-1">
                  {language === 'ar' ? item.arLabel : item.label}
                  {item.children && <ChevronDown size={14} className="opacity-50" />}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className={`absolute top-full pt-1 z-50 ${language === 'ar' ? 'right-0' : 'left-0'}`}>
                    <div className="bg-white rounded-xl shadow-xl shadow-slate-200/50 border border-slate-100 py-2 min-w-[240px]">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href}
                          target={child.isExternal || child.href.startsWith('http') ? "_blank" : undefined}
                          rel={child.isExternal || child.href.startsWith('http') ? "noopener noreferrer" : undefined}
                          className="block px-4 py-2.5 text-slate-600 hover:bg-slate-50 hover:text-primary transition-colors text-sm text-start">
                          {language === 'ar' ? child.arLabel : child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            <div className="flex items-center mx-2 lg:mx-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    setIsSearchOpen(false);
                    router.push(`/recherche?q=${encodeURIComponent(searchQuery.trim())}`);
                  }
                }}
                className={`flex items-center overflow-hidden transition-all duration-300 ease-in-out ${isSearchOpen ? 'w-48 opacity-100 mx-2' : 'w-0 opacity-0 mx-0 pointer-events-none'}`}
              >
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'ar' ? "بحث..." : "Recherche..."}
                  className="w-full bg-slate-100 text-slate-700 text-sm px-4 py-2 rounded-full border-none focus:ring-2 focus:ring-primary/20 outline-none placeholder:text-slate-400"
                  dir={language === 'ar' ? "rtl" : "ltr"}
                />
              </form>
              <button
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-slate-600 hover:text-primary hover:bg-slate-100 rounded-full transition-all shrink-0"
                aria-label="Recherche"
              >
                {isSearchOpen ? <X size={20} /> : <Search size={20} />}
              </button>
            </div>
          </nav>

          <button className="lg:hidden text-slate-900 p-2 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {mobileOpen && (
          <div className="lg:hidden border-t border-slate-100 bg-white/95 backdrop-blur-md max-h-[80vh] overflow-y-auto">
            <nav className="container mx-auto px-4 py-4 space-y-1">
              {navItems.map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between">
                    <Link href={item.href}
                      target={item.isExternal ? "_blank" : undefined}
                      rel={item.isExternal ? "noopener noreferrer" : undefined}
                      className="block py-3 px-4 text-slate-700 hover:text-primary hover:bg-slate-50 rounded-lg transition-colors font-medium flex-grow text-start"
                      onClick={() => !item.children && setMobileOpen(false)}>
                      {language === 'ar' ? item.arLabel : item.label}
                    </Link>
                    {item.children && (
                      <button className="p-3 text-slate-400 hover:text-primary"
                        onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}>
                        <ChevronDown size={16} className={`transition-transform ${openDropdown === item.label ? "rotate-180" : ""}`} />
                      </button>
                    )}
                  </div>
                  {item.children && openDropdown === item.label && (
                    <div className={`mx-4 px-4 ${language === 'ar' ? 'border-r-2 mr-4 ml-0 pr-4 pl-0' : 'border-l-2 ml-4 mr-0 pl-4 pr-0'} border-slate-100 space-y-1 mb-2`}>
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href}
                          target={child.isExternal || child.href.startsWith('http') ? "_blank" : undefined}
                          rel={child.isExternal || child.href.startsWith('http') ? "noopener noreferrer" : undefined}
                          className="block py-2 px-3 text-sm text-slate-500 hover:text-primary hover:bg-slate-50 rounded-lg transition-colors text-start"
                          onClick={() => setMobileOpen(false)}>
                          {language === 'ar' ? child.arLabel : child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (searchQuery.trim()) {
                    setMobileOpen(false);
                    router.push(`/recherche?q=${encodeURIComponent(searchQuery.trim())}`);
                  }
                }}
                className="flex items-center gap-2 w-full mt-4 px-4 py-2 bg-slate-100 rounded-xl transition-all border border-transparent focus-within:border-primary/20 focus-within:bg-white"
              >
                <Search size={18} className="text-slate-500 shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'ar' ? "بحث..." : "Recherche..."}
                  className="w-full bg-transparent border-none outline-none text-slate-700 py-1"
                  dir={language === 'ar' ? "rtl" : "ltr"}
                />
              </form>
            </nav>
          </div>
        )}
      </header>

    </>
  );
}
