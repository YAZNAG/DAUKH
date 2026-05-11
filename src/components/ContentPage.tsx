import { supabase } from "@/lib/supabase";
import { cleanHtmlContent } from "@/lib/utils";
import { cookies } from "next/headers";
import { translations, TranslationKey } from "@/lib/translations";

interface ContentPageProps {
    title: string;
    subtitle?: string;
    slug?: string;
    categorySlug?: string;
    fallbackContent?: string;
    children?: React.ReactNode;
}

export default async function ContentPage({ title, subtitle, slug, categorySlug, fallbackContent, children }: ContentPageProps) {
    const cookieStore = await cookies();
    const language = (cookieStore.get("lang")?.value || "fr") as "fr" | "ar";

    const t = (key: TranslationKey) => {
        return translations[language][key] || translations['fr'][key] || key;
    };

    let content = fallbackContent || "";

    // Try to fetch from Supabase by slug
    if (slug) {
        const { data } = await supabase
            .from("articles")
            .select("content_intro, content_full")
            .eq("slug", slug)
            .single();

        if (data) {
            content = (data.content_full || data.content_intro || fallbackContent || "");
        }
    }

    // Clean raw HTML to fix inner img src=%22 tags
    const finalHtml = cleanHtmlContent(content);

    return (
        <div className="min-h-screen bg-white" dir={language === 'ar' ? 'rtl' : 'ltr'}>
            <div className="bg-gradient-to-br from-primary via-primary to-primary/80 text-white py-24 relative overflow-visible">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                    <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/40 rounded-full filter blur-[100px]"></div>
                    <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/30 rounded-full filter blur-[100px]"></div>
                </div>
                <div className="container mx-auto px-4 lg:px-8 relative z-10">
                    <h1 className={`text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 ${language === 'ar' ? 'font-cairo' : 'font-outfit'}`}>{title}</h1>
                    {subtitle && <p className="text-white/90 text-lg md:text-xl max-w-2xl leading-relaxed font-medium">{subtitle}</p>}
                </div>
            </div>

            <div className="container mx-auto px-4 lg:px-8 py-10 md:py-20 -mt-10 relative z-20">
                <div className="bg-white rounded-2xl md:rounded-[2.5rem] shadow-2xl shadow-slate-200/60 border border-slate-100 p-6 md:p-10 lg:p-20 max-w-7xl mx-auto overflow-visible">
                    {finalHtml && (
                        <div
                            className={`prose prose-slate md:prose-xl max-w-none prose-headings:text-slate-900 prose-headings:font-extrabold prose-headings:font-outfit prose-p:text-slate-600 prose-p:leading-relaxed prose-a:text-primary prose-ul:list-disc prose-ul:ps-6 prose-li:text-slate-600 ${language === 'ar' ? 'rtl font-cairo text-right' : 'ltr'}`} dangerouslySetInnerHTML={{ __html: finalHtml }}
                        />
                    )}
                    {children}
                    {!finalHtml && !children && (
                        <div className="text-center py-20">
                            <p className="text-slate-400 text-xl italic font-medium">
                                {language === 'ar' ? "محتوى هذه الصفحة سيكون متاحاً قريباً." : "Le contenu de cette page sera bientôt disponible."}
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>

    );
}
