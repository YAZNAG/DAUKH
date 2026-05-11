"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Tag,
  Files,
  MessageSquare,
  Globe,
  ChevronLeft,
  X,
  ClipboardList,
  Menu,
  Settings,
} from "lucide-react";

const navItems = [
  {
    label: "Tableau de bord",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    label: "Articles",
    href: "/admin/articles",
    icon: FileText,
  },
  {
    label: "Catégories",
    href: "/admin/categories",
    icon: Tag,
  },
  {
    label: "Navigation",
    href: "/admin/navigation",
    icon: Menu,
  },
  {
    label: "Formulaires",
    href: "/admin/formulaires",
    icon: Files,
  },
  {
    label: "Messages",
    href: "/admin/messages",
    icon: MessageSquare,
  },
  {
    label: "Paramètres",
    href: "/admin/settings",
    icon: Settings,
  },
];

interface AdminSidebarProps {
  isOpen: boolean;
  mobileOpen: boolean;
  onToggle: () => void;
  onMobileClose: () => void;
}

export default function AdminSidebar({
  isOpen,
  mobileOpen,
  onToggle,
  onMobileClose,
}: AdminSidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname.startsWith(href);
  };

  return (
    <aside
      className={`
        fixed lg:relative z-50 h-full
        bg-[#1a1a2e] text-white
        transition-all duration-300 ease-in-out
        flex flex-col
        ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        ${isOpen ? "w-64" : "w-20"}
      `}
    >
      {/* Logo / Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <div className="flex items-center gap-3 overflow-hidden">
          <Image 
            src="/images/au_dakhla_logo.png" 
            alt="Logo" 
            width={40} 
            height={40} 
            className="w-10 h-10 rounded-lg object-contain bg-white p-1 flex-shrink-0"
          />
          {isOpen && (
            <div className="whitespace-nowrap">
              <h1 className="text-sm font-bold tracking-wide font-[var(--font-outfit)]">Administration</h1>
              <p className="text-[10px] text-white/50">AUDOE - Dakhla</p>
            </div>
          )}
        </div>

        {/* Mobile close button */}
        <button
          onClick={onMobileClose}
          className="lg:hidden p-1 rounded-lg hover:bg-white/10 transition-colors"
        >
          <X size={18} />
        </button>

        {/* Desktop collapse toggle */}
        <button
          onClick={onToggle}
          className="hidden lg:flex p-1.5 rounded-lg hover:bg-white/10 transition-colors"
        >
          <ChevronLeft
            size={16}
            className={`transition-transform duration-300 ${!isOpen ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const active = isActive(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onMobileClose}
              className={`
                flex items-center gap-3 px-3 py-2.5 rounded-xl
                transition-all duration-200 group relative
                ${active
                  ? "bg-primary text-white shadow-lg shadow-primary/25"
                  : "text-white/60 hover:text-white hover:bg-white/8"
                }
              `}
            >
              <Icon
                size={20}
                className={`flex-shrink-0 ${active ? "text-white" : "text-white/60 group-hover:text-white"}`}
              />
              {isOpen && (
                <span className="text-sm font-medium whitespace-nowrap">
                  {item.label}
                </span>
              )}
              {!isOpen && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-[#1a1a2e] text-white text-xs rounded-md opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap shadow-lg z-50">
                  {item.label}
                </div>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="p-3 border-t border-white/10 space-y-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-white/60 hover:text-white hover:bg-white/8 transition-all duration-200"
        >
          <Globe size={20} className="flex-shrink-0" />
          {isOpen && (
            <span className="text-sm font-medium whitespace-nowrap">
              Voir le site
            </span>
          )}
        </Link>
      </div>
    </aside>
  );
}
