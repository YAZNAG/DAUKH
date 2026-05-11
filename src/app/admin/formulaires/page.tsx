"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { Plus, Settings, Eye, Trash2, FileText, ClipboardList } from "lucide-react";

export default function FormulairesPage() {
  const [forms, setForms] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [tableMissing, setTableMissing] = useState(false);

  useEffect(() => {
    fetchForms();
  }, []);

  const fetchForms = async () => {
    try {
      // Fetch dynamic forms
      const { data: dynamicForms, error } = await supabase
        .from("site_forms")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        const isMissing = error.code === '42P01' || 
                         (error.message && error.message.includes("schema cache")) ||
                         error.code === 'PGRST116';
                         
        if (isMissing) {
          setTableMissing(true);
          console.warn("Table 'forms' not found. Please run the SQL setup script.");
        } else {
          console.error("Error fetching forms:", error.message || error);
        }
      }

      // We'll also manually add the built-in forms
      const builtInForms = [
        { id: "e-note", title: "Note de Renseignements (E-Note)", isBuiltIn: true, description: "Demandes de notes de renseignements en ligne" },
        { id: "pre-instruction", title: "Pré-instruction en Ligne", isBuiltIn: true, description: "Dossiers de pré-instruction soumis" }
      ];

      setForms([...builtInForms, ...(dynamicForms || [])]);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string, isBuiltIn: boolean) => {
    if (isBuiltIn) {
      alert("Vous ne pouvez pas supprimer un formulaire intégré.");
      return;
    }
    
    if (window.confirm("Êtes-vous sûr de vouloir supprimer ce formulaire ?")) {
      await supabase.from("site_forms").delete().eq("id", id);
      fetchForms();
    }
  };

  if (loading) {
    return <div className="p-8 text-center">Chargement...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Formulaires</h1>
          <p className="text-gray-500 mt-1">Gérez vos formulaires dynamiques et les soumissions</p>
        </div>
        <Link
          href="/admin/formulaires/new"
          className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-xl flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          Créer un formulaire
        </Link>
      </div>

      {tableMissing && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-amber-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex gap-3">
            <div className="p-2 bg-amber-100 rounded-lg h-fit text-amber-600">
               <Settings size={20} />
            </div>
            <div>
              <p className="font-bold">Configuration de la base de données requise</p>
              <p className="text-sm opacity-90">Les tables pour les formulaires n'ont pas encore été créées dans votre instance Supabase. Veuillez exécuter le script SQL fourni.</p>
            </div>
          </div>
          <Link 
            href="https://supabase.com/dashboard/project/_/sql" 
            target="_blank"
            className="bg-amber-600 text-white px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap hover:bg-amber-700 transition-colors"
          >
            Aller au SQL Editor
          </Link>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {forms.map((form) => (
          <div key={form.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col">
            <div className="flex items-start justify-between mb-4">
               <div className={`p-3 rounded-xl ${form.isBuiltIn ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                {form.isBuiltIn ? <ClipboardList size={24} /> : <FileText size={24} />}
              </div>
              {!form.isBuiltIn && (
                <button 
                  onClick={() => handleDelete(form.id, false)}
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              )}
            </div>
            
            <h3 className="text-lg font-bold text-gray-800 mb-2">{form.title}</h3>
            <p className="text-sm text-gray-500 flex-grow mb-6">
              {form.description || "Aucune description"}
            </p>

            <div className="flex gap-2">
              <Link
                href={`/admin/formulaires/${form.id}/reponses`}
                className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 py-2.5 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors text-sm"
              >
                <Eye size={18} />
                Voir réponses
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
