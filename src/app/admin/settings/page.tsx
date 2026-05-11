"use client";

import { useState, useEffect } from "react";
import { Save, Upload, Loader2 } from "lucide-react";
import Image from "next/image";

interface Settings {
  siteName_fr: string;
  siteName_ar: string;
  siteDescription_fr: string;
  siteDescription_ar: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress_fr: string;
  contactAddress_ar: string;
  socialFacebook: string;
  socialTwitter: string;
  socialLinkedIn: string;
  socialInstagram: string;
  logoUrl: string;
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        setSettings(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Erreur lors du chargement des paramètres.");
        setLoading(false);
      });
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!settings) return;
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    
    setUploading(true);
    setError("");
    
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      
      if (settings) {
        setSettings({ ...settings, logoUrl: data.url });
      }
    } catch (err: any) {
      setError(err.message || "Erreur lors du téléchargement de l'image.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async () => {
    if (!settings) return;
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });

      if (!res.ok) throw new Error("Erreur lors de la sauvegarde.");
      setSuccess("Paramètres sauvegardés avec succès !");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err: any) {
      setError(err.message || "Erreur.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="animate-spin text-primary w-8 h-8" />
      </div>
    );
  }

  if (!settings) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Paramètres Généraux</h1>
          <p className="text-sm text-slate-500 mt-1">Gérez les informations de contact, logo et réseaux sociaux</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 bg-[#0e4a8a] text-white rounded-xl hover:bg-[#0e4a8a]/90 transition-colors disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
          Enregistrer
        </button>
      </div>

      {error && (
        <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-emerald-50 text-emerald-600 p-4 rounded-xl border border-emerald-100">
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {/* Identité visuelle */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4">Identité Visuelle</h2>
          <div className="flex flex-col md:flex-row items-start gap-8">
            <div className="flex flex-col items-center gap-4">
              <div className="w-32 h-32 rounded-xl border-2 border-dashed border-slate-200 flex items-center justify-center bg-slate-50 overflow-hidden relative">
                {settings.logoUrl ? (
                  <Image src={settings.logoUrl} alt="Logo" fill className="object-contain p-2" />
                ) : (
                  <span className="text-slate-400 text-sm">Aucun logo</span>
                )}
              </div>
              <label className="relative cursor-pointer group">
                <input type="file" className="hidden" accept="image/*" onChange={handleLogoUpload} disabled={uploading} />
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg group-hover:bg-slate-200 transition-colors">
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  <span className="text-sm font-medium">Changer le logo</span>
                </div>
              </label>
            </div>
            <div className="flex-1 space-y-4 w-full">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Nom du site (FR)</label>
                  <input
                    type="text"
                    name="siteName_fr"
                    value={settings.siteName_fr}
                    onChange={handleChange}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700" dir="rtl">اسم الموقع (AR)</label>
                  <input
                    type="text"
                    name="siteName_ar"
                    value={settings.siteName_ar}
                    onChange={handleChange}
                    dir="rtl"
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all font-cairo"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Description (FR)</label>
                  <textarea
                    name="siteDescription_fr"
                    value={settings.siteDescription_fr}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700" dir="rtl">الوصف (AR)</label>
                  <textarea
                    name="siteDescription_ar"
                    value={settings.siteDescription_ar}
                    onChange={handleChange}
                    rows={3}
                    dir="rtl"
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all font-cairo resize-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4">Informations de Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                name="contactEmail"
                value={settings.contactEmail}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Téléphone</label>
              <input
                type="text"
                name="contactPhone"
                value={settings.contactPhone}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Adresse (FR)</label>
              <textarea
                name="contactAddress_fr"
                value={settings.contactAddress_fr}
                onChange={handleChange}
                rows={2}
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all resize-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700" dir="rtl">العنوان (AR)</label>
              <textarea
                name="contactAddress_ar"
                value={settings.contactAddress_ar}
                onChange={handleChange}
                rows={2}
                dir="rtl"
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all font-cairo resize-none"
              />
            </div>
          </div>
        </div>

        {/* Réseaux sociaux */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
          <h2 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-4">Réseaux Sociaux</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Lien Facebook</label>
              <input
                type="url"
                name="socialFacebook"
                value={settings.socialFacebook}
                onChange={handleChange}
                placeholder="https://facebook.com/..."
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Lien Twitter (X)</label>
              <input
                type="url"
                name="socialTwitter"
                value={settings.socialTwitter}
                onChange={handleChange}
                placeholder="https://twitter.com/..."
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Lien LinkedIn</label>
              <input
                type="url"
                name="socialLinkedIn"
                value={settings.socialLinkedIn}
                onChange={handleChange}
                placeholder="https://linkedin.com/..."
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Lien Instagram</label>
              <input
                type="url"
                name="socialInstagram"
                value={settings.socialInstagram}
                onChange={handleChange}
                placeholder="https://instagram.com/..."
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0e4a8a]/20 focus:border-[#0e4a8a] transition-all"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
