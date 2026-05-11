"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import {
  MessageSquare,
  Mail,
  Clock,
  Trash2,
  Eye,
  X,
} from "lucide-react";

interface Message {
  id: string | number;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
  is_read?: boolean;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = async () => {
    setLoading(true);
    setError(null);

    // 1. Fetch from site_submissions (unified structure)
    const { data: siteData, error: siteError } = await supabase
      .from("site_submissions")
      .select("*")
      .eq("form_id", "contact")
      .order("created_at", { ascending: false });

    const formattedSiteMessages: Message[] = (siteData || []).map((s: any) => ({
      id: s.id,
      name: s.data.nom || s.data.name || "Anonyme",
      email: s.data.email || "",
      subject: s.data.sujet || s.data.subject || "",
      message: s.data.message || "",
      created_at: s.created_at,
    }));

    // 2. Try to fetch from old tables for compatibility
    let { data: legacyData } = await supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false });

    if (!legacyData) {
        let { data: msgData } = await supabase
          .from("messages")
          .select("*")
          .order("created_at", { ascending: false });
        legacyData = msgData;
    }

    const legacyMessages: Message[] = (legacyData || []).map((m: any) => ({
        ...m,
        id: m.id.toString(), // Ensure ID is consistent string/number
    }));

    const allMessages = [...formattedSiteMessages, ...legacyMessages].sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    setMessages(allMessages);
    setLoading(false);
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const deleteMessage = async (id: string | number) => {
    if (!confirm("Supprimer ce message ?")) return;

    // Try all possible tables
    let result = await supabase
      .from("site_submissions")
      .delete()
      .eq("id", id);
      
    if (result.error || result.count === 0) {
        result = await supabase
          .from("contact_submissions")
          .delete()
          .eq("id", id);
    }
    
    if (result.error || result.count === 0) {
        result = await supabase.from("messages").delete().eq("id", id);
    }

    fetchMessages();
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 font-[var(--font-outfit)]">
          Messages
        </h2>
        <p className="text-sm text-gray-400 mt-1">
          Soumissions du formulaire de contact
        </p>
      </div>

      {error ? (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center">
          <MessageSquare
            size={32}
            className="mx-auto text-amber-400 mb-3"
          />
          <p className="text-sm text-amber-700 font-medium">{error}</p>
          <p className="text-xs text-amber-500 mt-2">
            La table doit contenir les colonnes : id, name, email, subject,
            message, created_at
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm">
          {loading ? (
            <div className="px-6 py-16 text-center">
              <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          ) : messages.length === 0 ? (
            <div className="px-6 py-16 text-center text-gray-400">
              <Mail size={32} className="mx-auto text-gray-300 mb-3" />
              <p className="text-sm">Aucun message reçu</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className="px-6 py-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors group cursor-pointer"
                  onClick={() => setSelectedMessage(msg)}
                >
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-xs font-bold">
                        {(msg.name || "?").charAt(0).toUpperCase()}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {msg.name || "Anonyme"}
                        </h3>
                        <span className="text-xs text-gray-400 hidden sm:inline">
                          &lt;{msg.email}&gt;
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 truncate mt-0.5">
                        {msg.subject || msg.message?.substring(0, 80)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 flex-shrink-0">
                    <span className="text-xs text-gray-400 hidden sm:flex items-center gap-1">
                      <Clock size={12} />
                      {new Date(msg.created_at).toLocaleDateString("fr-FR", {
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteMessage(msg.id);
                      }}
                      className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Message Detail Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 font-[var(--font-outfit)]">
                Message
              </h3>
              <button
                onClick={() => setSelectedMessage(null)}
                className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <X size={18} className="text-gray-400" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  De
                </p>
                <p className="text-sm text-gray-900 font-medium">
                  {selectedMessage.name}
                </p>
                <p className="text-xs text-gray-500">{selectedMessage.email}</p>
              </div>
              {selectedMessage.subject && (
                <div>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    Sujet
                  </p>
                  <p className="text-sm text-gray-900">
                    {selectedMessage.subject}
                  </p>
                </div>
              )}
              <div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
                  Message
                </p>
                <p className="text-sm text-gray-700 whitespace-pre-wrap bg-gray-50 rounded-xl p-4 border border-gray-100">
                  {selectedMessage.message}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-400">
                  Reçu le{" "}
                  {new Date(selectedMessage.created_at).toLocaleDateString(
                    "fr-FR",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    }
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
