/**
 * Clean image URLs coming from legacy data migration.
 */
export function cleanImageUrl(url: string | null | undefined): string {
    if (!url) return "";

    let cleaned = url
        .replace(/["'\\]/g, "")
        .replace(/%22|%27/gi, "")
        .replace(/&quot;|&apos;|&#34;|&#39;/gi, "");

    cleaned = cleaned.trim();
    cleaned = cleaned.replace(/(\.(png|jpe?g|gif|webp|svg))\/?$/i, "$1");

    if (cleaned && !cleaned.startsWith("/") && !cleaned.startsWith("http")) {
        cleaned = "/" + cleaned;
    }

    if (!cleaned.startsWith("http")) {
        cleaned = cleaned.replace(/^\/+/, "/");
    }

    return cleaned;
}

/**
 * Cleans plain text fields (title, description) from legacy migration artifacts.
 * Removes backslash-escaped quotes: l\'épreuve → l'épreuve
 * Also removes problematic candidate/architect content patterns
 */
export function cleanTitle(text: string | null | undefined): string {
    if (!text) return "";
    
    let cleaned = text
        .replace(/\\'/g, "'")
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, "\\")
        .trim();
    
    // Remove problematic legacy migration artifacts
    // Pattern: "Some Title','actualites','','<p>Some content</p>"
    cleaned = cleaned.replace(/,\'[^']*\',\'[^']*\',\'\'/g, '');
    
    // Remove candidate/architect specific patterns
    cleaned = cleaned.replace(/Liste des candidats convoqué pour passer l\'épreuve orale pour le poste de : Architecte - Urbaniste.*/gi, '');
    cleaned = cleaned.replace(/Liste des candidats convoqué pour passer l\'épreuve orale.*/gi, '');
    
    // Remove trailing commas and quotes
    cleaned = cleaned.replace(/[,']+$/, '');
    
    // Clean up whitespace
    cleaned = cleaned.trim();
    
    // If after cleaning there's no meaningful content, return empty
    if (cleaned.length < 3) {
        return "";
    }
    
    return cleaned;
}

/**
 * Cleans image paths specifically embedded inside HTML strings.
 * Handles legacy migration artifacts:
 *   - Real backslash+quote:  src=\"images/foo.png\"   (char 92 + char 34)
 *   - URL-encoded quotes:    src="%22images/foo.png%22"
 */
export function cleanHtmlContent(html: string | null | undefined): string {
    if (!html) return "";

    let cleaned = html.replace(/\\"/g, '"').replace(/\\'/g, "'");
    cleaned = cleaned.replace(/\\(["'])/g, "$1");

    // Remove legacy CMS tags like {tab ...} and {/tabs}
    cleaned = cleaned.replace(/\{[a-z/][^}]*\}/gi, "");

    return cleaned.replace(
        /src\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi,
        (_match, doubleQuoted, singleQuoted, unquoted) => {
            const srcValue = doubleQuoted ?? singleQuoted ?? unquoted ?? "";
            const cleanedSrc = cleanImageUrl(srcValue);
            return `src="${cleanedSrc}"`;
        }
    );
}

/**
 * Extracts the first image URL from an HTML string.
 */
export function extractFirstImageUrl(html: string | null | undefined): string | null {
    if (!html) return null;
    
    // Robust regex to handle potential backslashes or different quoting styles from legacy data migration
    const match = html.match(/src\s*=\s*(?:\\?["'])([^"'\\]+)/i);
    return match ? match[1] : null;
}