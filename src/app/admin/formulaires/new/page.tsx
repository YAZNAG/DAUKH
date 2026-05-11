"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Plus, Trash2, ArrowLeft, Save, GripVertical } from "lucide-react";
import Link from "next/link";
import { toast } from "react-hot-toast";

type FormField = {
  id: string;
  name: string;
  label: string;
  type: "text" | "email" | "textarea" | "select" | "file";
  required: boolean;
  options?: string; // Comma separated options for select
};

export default function NewFormPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fields, setFields] = useState<FormField[]>([
    { id: "1", name: "nom", label: "Nom complet", type: "text", required: true },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addField = () => {
    setFields([
      ...fields,
      {
        id: Math.random().toString(36).substr(2, 9),
        name: `champ_${fields.length + 1}`,
        label: "",
        type: "text",
        required: true,
      },
    ]);
  };

  const removeField = (id: string) => {
    setFields(fields.filter((f) => f.id !== id));
  };

  const updateField = (id: string, key: keyof FormField, value: any) => {
    setFields(fields.map((f) => (f.id === id ? { ...f, [key]: value } : f)));
  };

  const handleSave = async () => {
    if (!title) {
        toast.error("Veuillez saisir un titre pour le formulaire");
        return;
    }

    // slugify
    const slug = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "");

    setIsSubmitting(true);
    try {
        const { error } = await supabase.from("site_forms").insert({
            title,
            description,
            slug,
            fields,
            is_active: true
        });

        if (error) throw error;
        toast.success("Formulaire créé avec succès");
        router.push("/admin/formulaires");
    } catch (err: any) {
        console.error(err);
        toast.error("Erreur, assurez-vous d'avoir exécuté le script SQL.");
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex items-center gap-4">
        <Link href="/admin/formulaires" className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <ArrowLeft size={24} className="text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Nouveau Formulaire</h1>
          <p className="text-gray-500">Créez un formulaire personnalisé</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Titre du formulaire *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            placeholder="Ex: Demande de stage"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2 rounded-xl border border-gray-200 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary min-h-[100px]"
            placeholder="Courte description de l'objectif de ce formulaire"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-800">Champs du formulaire</h2>
          <button
            onClick={addField}
            className="flex items-center gap-2 text-primary hover:text-primary/90 font-medium px-4 py-2 rounded-xl hover:bg-primary/5 transition-colors"
          >
            <Plus size={20} />
            Ajouter un champ
          </button>
        </div>

        <div className="space-y-4">
          {fields.map((field, index) => (
            <div key={field.id} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex gap-4 items-start relative group">
              <div className="mt-2 text-gray-300">
                <GripVertical size={20} />
              </div>
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="col-span-1 lg:col-span-2">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Libellé (Label)</label>
                  <input
                    type="text"
                    value={field.label}
                    onChange={(e) => updateField(field.id, "label", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                    placeholder="Ex: Votre message"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-500 mb-1">Type de champ</label>
                  <select
                    value={field.type}
                    onChange={(e) => updateField(field.id, "type", e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="text">Texte court</option>
                    <option value="textarea">Texte long</option>
                    <option value="email">Email</option>
                    <option value="select">Menu déroulant (Select)</option>
                    <option value="file">Fichier (Pièce jointe)</option>
                  </select>
                </div>
                <div className="flex items-end justify-between lg:justify-start gap-4 h-[60px] pb-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={field.required}
                      onChange={(e) => updateField(field.id, "required", e.target.checked)}
                      className="rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-medium text-gray-700">Obligatoire</span>
                  </label>
                </div>

                {/* Additional options for SELECT type */}
                {field.type === "select" && (
                  <div className="col-span-1 lg:col-span-4 mt-2">
                    <label className="block text-xs font-medium text-gray-500 mb-1">
                      Options (Séparées par des virgules)
                    </label>
                    <input
                      type="text"
                      value={field.options || ""}
                      onChange={(e) => updateField(field.id, "options", e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="Ex: Option 1, Option 2, Option 3"
                    />
                  </div>
                )}
                
                {/* Advanced: name attribute */}
                <div className="col-span-1 lg:col-span-4 mt-1 border-t border-gray-100 pt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <label className="block text-xs font-medium text-gray-500 mb-1">ID Technique (nom du champ en base)</label>
                    <input
                      type="text"
                      value={field.name}
                      onChange={(e) => updateField(field.id, "name", e.target.value.replace(/[^a-zA-Z0-9_]/g, '_').toLowerCase())}
                      className="w-full lg:w-1/2 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-900 text-xs bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                      placeholder="nom_du_champ"
                    />
                </div>
              </div>
              <button
                onClick={() => removeField(field.id)}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors self-start mt-6"
                title="Supprimer le champ"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}

          {fields.length === 0 && (
            <div className="text-center p-8 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
              <p className="text-gray-500">Aucun champ ajouté. Cliquez sur "Ajouter un champ" pour commencer.</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
        <Link
          href="/admin/formulaires"
          className="px-6 py-2.5 rounded-xl text-gray-600 hover:bg-gray-100 font-medium transition-colors"
        >
          Annuler
        </Link>
        <button
          onClick={handleSave}
          disabled={isSubmitting}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-primary/25 disabled:opacity-50"
        >
          {isSubmitting ? "Enregistrement..." : (
            <>
              <Save size={20} />
              Enregistrer
            </>
          )}
        </button>
      </div>

    </div>
  );
}
