"use client";

import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, Bell, LogOut } from "lucide-react";

const pageTitles: Record<string, string> = {
  "/admin": "Tableau de bord",
  "/admin/articles": "Articles",
  "/admin/articles/new": "Nouvel article",
  "/admin/categories": "Catégories",
  "/admin/pages": "Pages",
  "/admin/messages": "Messages",
  "/admin/formulaires": "Formulaires",
};

interface AdminTopbarProps {
  onMenuToggle: () => void;
}

export default function AdminTopbar({ onMenuToggle }: AdminTopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin-login");
    router.refresh();
  };

  // Find the most specific matching title
  const getPageTitle = () => {
    if (!pathname) return "Administration";
    const sorted = Object.keys(pageTitles).sort(
      (a, b) => b.length - a.length
    );
    for (const path of sorted) {
      if (pathname === path || pathname.startsWith(path + "/")) {
        return pageTitles[path];
      }
    }
    return "Administration";
  };

  // Check if editing
  const isEditing = pathname?.includes("/edit") ?? false;
  const title = isEditing ? "Modifier" : getPageTitle();

  return (
    <header className="bg-white border-b border-gray-200/80 px-4 md:px-6 lg:px-8 py-4 flex items-center justify-between sticky top-0 z-30 backdrop-blur-sm bg-white/95">
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-xl hover:bg-gray-100 transition-colors"
        >
          <Menu size={20} className="text-gray-600" />
        </button>

        <div>
          <h1 className="text-xl font-bold text-gray-900 font-[var(--font-outfit)]">
            {title}
          </h1>
          <p className="text-xs text-gray-400 hidden sm:block">
            Agence Urbaine de Dakhla - Oued Eddahab
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <Bell size={20} className="text-gray-500" />
          </button>
          
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 py-4 z-50">
              <div className="px-4 pb-3 border-b border-gray-50 flex justify-between items-center">
                <span className="text-sm font-bold text-gray-900">Notifications</span>
              </div>
              <div className="py-2">
                <button 
                   onClick={() => {
                     setShowNotifications(false);
                     router.push('/admin/messages');
                   }}
                   className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-start gap-3 transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Bell size={14} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Voir les messages</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">Cliquez pour voir les messages</p>
                  </div>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Admin avatar */}
        <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
            <span className="text-white text-xs font-bold">AD</span>
          </div>
          <span className="text-sm font-medium text-gray-700 hidden md:block">
            Admin
          </span>
          <button
            onClick={handleLogout}
            className="p-2 rounded-xl hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
            title="Se déconnecter"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
