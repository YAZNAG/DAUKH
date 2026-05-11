import type { Metadata, Viewport } from "next";
import { Inter, Outfit, Cairo } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo" });

const SITE_URL = "https://www.audakhla.ma";
const SITE_NAME = "Agence Urbaine de Dakhla - Oued Eddahab";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0e4a8a",
};

export const metadata: Metadata = {
  // ─── Core ───
  title: {
    default: "Agence Urbaine de Dakhla - Oued Eddahab - Agence Urbaine OUED EDDAHAB - AOUSSERD",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Portail Officiel de l'Agence Urbaine de Dakhla - Oued Eddahab. Gestion urbaine, planification, services en ligne et actualités.",
  keywords: [
    "Agence Urbaine Dakhla",
    "Oued Eddahab",
    "Aousserd",
    "urbanisme Dakhla",
    "planification urbaine",
    "gestion urbaine",
    "autorisation de construire",
    "audakhla",
    "audakhla.ma",
    "Audakhla",
    "permis de construire Dakhla",
    "services en ligne",
    "agence urbaine dakhla",
    "agence",
    "Agence",
    "e-services urbanisme",
    "documents d'urbanisme",
    "note de renseignement",
    "note de renseignement urbanisme",
    "note de renseignement urbanisme dakhla",
    "note de renseignement urbanisme dakhla oued eddahab",
    "note de renseignement urbanisme dakhla oued eddahab aousserd",
    "plan d'aménagement",
    "الوكالة الحضرية للداخلة",
    "الوكالة الحضرية",
    "الوكالة الحضرية للداخلة وادي الذهب",
    "الوكالة الحضرية للداخلة وادي الذهب أوسرد",
    "الوكالة الحضرية أوسرد",
    "الوكالة الحضرية للداخلة أوسرد",
    "وادي الذهب",
    "الداخلة",
    "الداخلة أوسرد",
    "الداخلة وادي الذهب",
    "أوسرد",
    "التعمير",
    "رخصة البناء",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  metadataBase: new URL(SITE_URL),

  // ─── Icons ───
  icons: {
    icon: "/images/au_dakhla_logo.png",
    shortcut: "/images/au_dakhla_logo.png",
    apple: "/images/au_dakhla_logo.png",
  },

  // ─── Open Graph (Facebook, LinkedIn, WhatsApp) ───
  openGraph: {
    type: "website",
    locale: "fr_MA",
    alternateLocale: "ar_MA",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Agence Urbaine de Dakhla - Oued Eddahab - Agence Urbaine OUED EDDAHAB - AOUSSERD",
    description:
      "Portail Officiel de l'Agence Urbaine de Dakhla - Oued Eddahab. Gestion urbaine, planification, services en ligne et actualités.",
    images: [
      {
        url: "/images/au_dakhla_logo.png",
        width: 1200,
        height: 630,
        alt: "Agence Urbaine de Dakhla - Oued Eddahab",
      },
    ],
  },

  // ─── Twitter Card ───
  twitter: {
    card: "summary_large_image",
    title: "Agence Urbaine de Dakhla - Oued Eddahab",
    description:
      "Portail Officiel de l'Agence Urbaine de Dakhla - Oued Eddahab. Gestion urbaine, planification et services en ligne.",
    images: ["/images/au_dakhla_logo.png"],
  },

  // ─── Alternates ───
  alternates: {
    canonical: SITE_URL,
    languages: {
      "fr-MA": SITE_URL,
      "ar-MA": SITE_URL,
    },
  },

  // ─── Robots ───
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ─── Category ───
  category: "government",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${outfit.variable} ${cairo.variable} scroll-smooth`}>
      <body suppressHydrationWarning className="antialiased text-slate-800 bg-slate-50">
        {children}
      </body>
    </html>
  );
}
