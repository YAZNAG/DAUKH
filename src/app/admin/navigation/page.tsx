"use client";

import { useEffect, useState, useCallback } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Eye,
  EyeOff,
  Save,
  X,
  Menu,
  ArrowUp,
  ArrowDown,
  Link2,
} from "lucide-react";

interface NavMenuItem {
  id: number;
  label: string;
  label_ar: string;
  href: string;
  parent_id: number | null;
  sort_order: number;
  is_external: boolean;
  is_visible: boolean;
}

interface FormData {
  id?: number;
  label: string;
  label_ar: string;
  href: string;
  parent_id: number | null;
  is_external: boolean;
  is_visible: boolean;
}

const defaultForm: FormData = {
  label: "",
  label_ar: "",
  href: "",
  parent_id: null,
  is_external: false,
  is_visible: true,
};

export default function NavigationPage() {
  const [items, setItems] = useState<NavMenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<FormData>(defaultForm);
  const [expandedParents, setExpandedParents] = useState<Set<number>>(new Set());

  const fetchItems = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/nav-menu");
      const data = await res.json();
      if (Array.isArray(data)) {
        setItems(data);
        // Expand all parents by default
        const parentIds = new Set<number>();
        data.forEach((item: NavMenuItem) => {
          if (item.parent_id) parentIds.add(item.parent_id);
        });
        setExpandedParents(parentIds);
      }
    } catch (err) {
      console.error("Failed to fetch nav items:", err);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  // Group items: top-level + children
  const topLevelItems = items
    .filter((i) => !i.parent_id)
    .sort((a, b) => a.sort_order - b.sort_order);

  const getChildren = (parentId: number) =>
    items.filter((i) => i.parent_id === parentId).sort((a, b) => a.sort_order - b.sort_order);

  const toggleExpand = (id: number) => {
    setExpandedParents((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const openNewModal = (parentId: number | null = null) => {
    setForm({ ...defaultForm, parent_id: parentId });
    setIsModalOpen(true);
  };

  const openEditModal = (item: NavMenuItem) => {
    setForm({
      id: item.id,
      label: item.label,
      label_ar: item.label_ar,
      href: item.href,
      parent_id: item.parent_id,
      is_external: item.is_external,
      is_visible: item.is_visible,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.label.trim()) return;

    setSaving(true);
    try {
      if (form.id) {
        // Update via API
        const res = await fetch("/api/nav-menu", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: form.id,
            label: form.label,
            label_ar: form.label_ar,
            href: form.href,
            parent_id: form.parent_id,
            is_external: form.is_external,
            is_visible: form.is_visible,
          }),
        });
        if (!res.ok) throw new Error((await res.json()).error);
      } else {
        // Create via API
        const res = await fetch("/api/nav-menu", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            label: form.label,
            label_ar: form.label_ar,
            href: form.href,
            parent_id: form.parent_id,
            is_external: form.is_external,
            is_visible: form.is_visible,
          }),
        });
        if (!res.ok) throw new Error((await res.json()).error);
      }

      setIsModalOpen(false);
      fetchItems();
    } catch (error: any) {
      alert("Erreur: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  const deleteItem = async (id: number, hasChildren: boolean) => {
    const msg = hasChildren
      ? "Cet élément a des sous-menus. Supprimer l'élément et tous ses sous-menus ?"
      : "Voulez-vous vraiment supprimer cet élément ?";
    if (!confirm(msg)) return;

    try {
      const res = await fetch(`/api/nav-menu?id=${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error((await res.json()).error);
      fetchItems();
    } catch (error: any) {
      alert("Erreur: " + error.message);
    }
  };

  const toggleVisibility = async (id: number, current: boolean) => {
    try {
      await fetch("/api/nav-menu", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, is_visible: !current }),
      });
      fetchItems();
    } catch (err) {
      console.error(err);
    }
  };

  const moveItem = async (id: number, direction: "up" | "down", parentId: number | null) => {
    const siblings = items
      .filter((i) => (parentId ? i.parent_id === parentId : !i.parent_id))
      .sort((a, b) => a.sort_order - b.sort_order);

    const idx = siblings.findIndex((s) => s.id === id);
    if (idx < 0) return;
    if (direction === "up" && idx === 0) return;
    if (direction === "down" && idx === siblings.length - 1) return;

    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    const currentItem = siblings[idx];
    const swapItem = siblings[swapIdx];

    // Swap sort_orders via API
    try {
      await Promise.all([
        fetch("/api/nav-menu", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: currentItem.id, sort_order: swapItem.sort_order }),
        }),
        fetch("/api/nav-menu", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: swapItem.id, sort_order: currentItem.sort_order }),
        }),
      ]);
      fetchItems();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 font-[var(--font-outfit)]">
            Navigation du site
          </h2>
          <p className="text-sm text-gray-400 mt-1">
            {items.length} élément{items.length !== 1 ? "s" : ""} au total
          </p>
        </div>
        <button
          onClick={() => openNewModal(null)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl font-medium text-sm hover:shadow-lg hover:shadow-primary/25 transition-all duration-200 hover:-translate-y-0.5 self-start"
        >
          <Plus size={18} />
          Nouvel élément
        </button>
      </div>

      {/* Menu Tree */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm">
        {loading ? (
          <div className="px-6 py-16 text-center">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          </div>
        ) : topLevelItems.length === 0 ? (
          <div className="px-6 py-16 text-center text-gray-400 text-sm">
            Aucun élément de navigation
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {topLevelItems.map((item, idx) => {
              const children = getChildren(item.id);
              const isExpanded = expandedParents.has(item.id);

              return (
                <div key={item.id}>
                  {/* Parent item */}
                  <div
                    className={`px-4 sm:px-6 py-4 flex items-center gap-3 hover:bg-gray-50/50 transition-colors group ${
                      !item.is_visible ? "opacity-50" : ""
                    }`}
                  >
                    {/* Expand toggle */}
                    <button
                      onClick={() => children.length > 0 && toggleExpand(item.id)}
                      className={`p-1 rounded transition-colors ${
                        children.length > 0
                          ? "hover:bg-gray-100 text-gray-400 cursor-pointer"
                          : "text-transparent cursor-default"
                      }`}
                    >
                      {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </button>

                    {/* Item info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-semibold text-gray-900">{item.label}</span>
                        {item.label_ar && (
                          <span className="text-sm text-gray-400 font-cairo" dir="rtl">
                            {item.label_ar}
                          </span>
                        )}
                        {item.is_external && (
                          <ExternalLink size={12} className="text-gray-400" />
                        )}
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <Link2 size={10} className="text-gray-300" />
                        <span className="text-xs text-gray-400 font-mono truncate">{item.href}</span>
                      </div>
                    </div>

                    {/* Children count badge */}
                    {children.length > 0 && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary/10 text-primary">
                        {children.length} sous-menu{children.length > 1 ? "s" : ""}
                      </span>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => moveItem(item.id, "up", null)}
                        disabled={idx === 0}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all disabled:opacity-30"
                        title="Monter"
                      >
                        <ArrowUp size={14} />
                      </button>
                      <button
                        onClick={() => moveItem(item.id, "down", null)}
                        disabled={idx === topLevelItems.length - 1}
                        className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all disabled:opacity-30"
                        title="Descendre"
                      >
                        <ArrowDown size={14} />
                      </button>
                      <button
                        onClick={() => toggleVisibility(item.id, item.is_visible)}
                        className={`p-1.5 rounded-lg transition-all ${
                          item.is_visible
                            ? "hover:bg-emerald-50 text-emerald-500"
                            : "hover:bg-amber-50 text-amber-500"
                        }`}
                        title={item.is_visible ? "Masquer" : "Afficher"}
                      >
                        {item.is_visible ? <Eye size={14} /> : <EyeOff size={14} />}
                      </button>
                      <button
                        onClick={() => openNewModal(item.id)}
                        className="p-1.5 rounded-lg hover:bg-primary/10 text-gray-400 hover:text-primary transition-all"
                        title="Ajouter un sous-menu"
                      >
                        <Plus size={14} />
                      </button>
                      <button
                        onClick={() => openEditModal(item)}
                        className="p-1.5 rounded-lg hover:bg-primary/10 text-gray-400 hover:text-primary transition-all"
                        title="Modifier"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => deleteItem(item.id, children.length > 0)}
                        className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all"
                        title="Supprimer"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>

                  {/* Children */}
                  {isExpanded && children.length > 0 && (
                    <div className="bg-gray-50/30 border-t border-gray-100">
                      {children.map((child, childIdx) => (
                        <div
                          key={child.id}
                          className={`pl-10 sm:pl-14 pr-4 sm:pr-6 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors group border-b border-gray-50 last:border-0 ${
                            !child.is_visible ? "opacity-50" : ""
                          }`}
                        >
                          <div className="w-4 h-4 border-l-2 border-b-2 border-gray-200 rounded-bl-lg -mt-3 flex-shrink-0" />

                          {/* Child info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-sm font-medium text-gray-700">{child.label}</span>
                              {child.label_ar && (
                                <span className="text-xs text-gray-400 font-cairo" dir="rtl">
                                  {child.label_ar}
                                </span>
                              )}
                              {child.is_external && (
                                <ExternalLink size={11} className="text-gray-400" />
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 mt-0.5">
                              <Link2 size={10} className="text-gray-300" />
                              <span className="text-xs text-gray-400 font-mono truncate">{child.href}</span>
                            </div>
                          </div>

                          {/* Child actions */}
                          <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                            <button
                              onClick={() => moveItem(child.id, "up", item.id)}
                              disabled={childIdx === 0}
                              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all disabled:opacity-30"
                              title="Monter"
                            >
                              <ArrowUp size={13} />
                            </button>
                            <button
                              onClick={() => moveItem(child.id, "down", item.id)}
                              disabled={childIdx === children.length - 1}
                              className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-all disabled:opacity-30"
                              title="Descendre"
                            >
                              <ArrowDown size={13} />
                            </button>
                            <button
                              onClick={() => toggleVisibility(child.id, child.is_visible)}
                              className={`p-1.5 rounded-lg transition-all ${
                                child.is_visible
                                  ? "hover:bg-emerald-50 text-emerald-500"
                                  : "hover:bg-amber-50 text-amber-500"
                              }`}
                              title={child.is_visible ? "Masquer" : "Afficher"}
                            >
                              {child.is_visible ? <Eye size={13} /> : <EyeOff size={13} />}
                            </button>
                            <button
                              onClick={() => openEditModal(child)}
                              className="p-1.5 rounded-lg hover:bg-primary/10 text-gray-400 hover:text-primary transition-all"
                              title="Modifier"
                            >
                              <Pencil size={13} />
                            </button>
                            <button
                              onClick={() => deleteItem(child.id, false)}
                              className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all"
                              title="Supprimer"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden border border-gray-100">
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Menu size={18} className="text-primary" />
                {form.id ? "Modifier l'élément" : "Nouvel élément"}
                {form.parent_id && (
                  <span className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded-full font-medium">
                    Sous-menu
                  </span>
                )}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 p-1">
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Labels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Label (Français) <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.label}
                    onChange={(e) => setForm((p) => ({ ...p, label: e.target.value }))}
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-base font-medium text-gray-900 bg-gray-50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all shadow-inner placeholder:text-gray-400"
                    placeholder="Ex: Présentation"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Label (العربية)
                  </label>
                  <input
                    type="text"
                    value={form.label_ar}
                    onChange={(e) => setForm((p) => ({ ...p, label_ar: e.target.value }))}
                    dir="rtl"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-base font-medium text-gray-900 font-cairo bg-gray-50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all text-right shadow-inner placeholder:text-gray-400"
                    placeholder="تقديم"
                  />
                </div>
              </div>

              {/* URL */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Lien (URL) <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.href}
                  onChange={(e) => setForm((p) => ({ ...p, href: e.target.value }))}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-base font-medium text-gray-900 font-mono bg-gray-50 focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/20 outline-none transition-all shadow-inner placeholder:text-gray-400"
                  placeholder="/presentation ou https://..."
                />
              </div>

              {/* Parent select */}
              {!form.id && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">
                    Parent
                  </label>
                  <select
                    value={form.parent_id || ""}
                    onChange={(e) =>
                      setForm((p) => ({
                        ...p,
                        parent_id: e.target.value ? parseInt(e.target.value) : null,
                      }))
                    }
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl text-base font-medium text-gray-900 focus:border-primary outline-none transition-all bg-gray-50 cursor-pointer shadow-inner"
                  >
                    <option value="">— Élément principal (top-level) —</option>
                    {topLevelItems.map((ti) => (
                      <option key={ti.id} value={ti.id}>
                        ↳ {ti.label}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Toggles */}
              <div className="flex flex-wrap gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_external}
                    onChange={(e) => setForm((p) => ({ ...p, is_external: e.target.checked }))}
                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary/20"
                  />
                  <span className="text-sm text-gray-600 flex items-center gap-1">
                    <ExternalLink size={13} /> Lien externe
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.is_visible}
                    onChange={(e) => setForm((p) => ({ ...p, is_visible: e.target.checked }))}
                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary/20"
                  />
                  <span className="text-sm text-gray-600 flex items-center gap-1">
                    <Eye size={13} /> Visible
                  </span>
                </label>
              </div>

              {/* Submit */}
              <div className="pt-2 flex gap-3 border-t border-gray-100 mt-6 justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-xl transition-all shadow-lg shadow-primary/20 disabled:opacity-50 inline-flex items-center gap-2"
                >
                  <Save size={14} />
                  {saving ? "Enregistrement..." : "Enregistrer"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
