"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { ArrowLeft, Download, Search, Filter } from "lucide-react";
import Link from "next/link";

export default function FormResponsesPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const [form, setForm] = useState<any>(null);
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    setLoading(true);
    try {
      // 1. Get Form Definition (if dynamic)
      let formTitle = "";
      let fields: any[] = [];

      if (id === "e-note") {
        formTitle = "Note de Renseignements";
        fields = [
          { name: "nomComplet", label: "Nom complet" },
          { name: "adresse", label: "Adresse" },
          { name: "cin", label: "CIN" },
          { name: "pourCompteDe", label: "Pour le compte de" },
          { name: "situeA", label: "Localisation" },
          { name: "commune", label: "Commune" },
          { name: "province", label: "Province" },
          { name: "typePropriete", label: "Type Propriété" },
          { name: "referenceFonciere", label: "Titre/Réquisition" },
          { name: "natureProjet", label: "Nature projet" },
          { name: "has_files", label: "Nbr Fichiers" },
          { name: "file_names", label: "Fichiers" }
        ];
      } else if (id === "pre-instruction") {
        formTitle = "Pré-instruction en Ligne";
        fields = [
          { name: "date", label: "Date" },
          { name: "natureProjet", label: "Nature projet" },
          { name: "commune", label: "Commune" },
          { name: "maitreOuvrage", label: "Maitre d'ouvrage" },
          { name: "maitreOeuvre", label: "Maitre d'oeuvre" },
          { name: "montantInvestissement", label: "Montant (Dhs)" },
          { name: "surfaceTerrain", label: "Surface Terrain" },
          { name: "surfaceBatie", label: "Surface Bâtie" },
          { name: "surfacePlanchers", label: "Surface Planchers" },
          { name: "cos", label: "COS" },
          { name: "cus", label: "CUS" },
          { name: "nombreEmplois", label: "Emplois" },
          { name: "consistanceProjet", label: "Consistance" },
          { name: "has_files", label: "Nbr Fichiers" },
          { name: "file_names", label: "Fichiers" }
        ];
      } else {
        const { data: dynamicForm } = await supabase
          .from("site_forms")
          .select("*")
          .eq("id", id)
          .single();
        
        if (dynamicForm) {
          formTitle = dynamicForm.title;
          fields = dynamicForm.fields;
        }
      }

      setForm({ title: formTitle, fields });

      // 2. Get Submissions
      const { data, error: fetchError } = await supabase
        .from("site_submissions")
        .select("*")
        .eq("form_id", id)
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;
      setSubmissions(data || []);
    } catch (err) {
      console.error("Error fetching submissions:", err);
    } finally {
      setLoading(false);
    }
  };

  const filteredSubmissions = submissions.filter((sub) => {
    const searchStr = JSON.stringify(sub.data).toLowerCase();
    return searchStr.includes(searchTerm.toLowerCase());
  });

  const exportToCSV = () => {
    if (filteredSubmissions.length === 0) return;
    
    const headers = ["Date", ...form.fields.map((f: any) => f.label)];
    const rows = filteredSubmissions.map((sub) => [
      new Date(sub.created_at).toLocaleString(),
      ...form.fields.map((f: any) => sub.data[f.name] || "")
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((r) => r.map(v => `"${String(v).replace(/"/g, '""')}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `submissions_${id}_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) return <div className="p-8 text-center">Chargement des données...</div>;
  if (!form) return <div className="p-8 text-center text-red-500">Formulaire non trouvé.</div>;

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/formulaires" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft size={24} className="text-gray-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{form.title}</h1>
            <p className="text-sm text-gray-500">{submissions.length} soumission(s) au total</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 md:w-64">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm"
            />
          </div>
          <button
            onClick={exportToCSV}
            className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors"
          >
            <Download size={18} />
            Exporter CSV
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">Date</th>
                {form.fields.map((field: any) => (
                  <th key={field.name} className="px-6 py-4 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    {field.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredSubmissions.map((sub) => (
                <tr key={sub.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-600 whitespace-nowrap">
                    {new Date(sub.created_at).toLocaleString('fr-FR')}
                  </td>
                  {form.fields.map((field: any) => (
                    <td key={field.name} className="px-6 py-4 text-sm text-gray-800">
                      {field.type === 'file' && sub.data[field.name] ? (
                        <a href={sub.data[field.name]} target="_blank" className="text-primary hover:underline flex items-center gap-1">
                          Voir fichier
                        </a>
                      ) : (
                        sub.data[field.name] || <span className="text-gray-300">-</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
              {filteredSubmissions.length === 0 && (
                <tr>
                  <td colSpan={form.fields.length + 1} className="px-6 py-12 text-center text-gray-500 italic">
                    Aucune réponse trouvée.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
