/**
 * Article categories matching https://audakhla.ma/
 * Content-based categories for articles (not navigation sections).
 */

export interface Category {
  id: number;
  title: string;
  titleAr: string;
  slug: string;
  color: string;
  bgColor: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 1,
    title: "Actualités",
    titleAr: "أخبار",
    slug: "actualites",
    color: "text-blue-700",
    bgColor: "bg-blue-50",
  },
  {
    id: 2,
    title: "Avis et Annonces",
    titleAr: "إعلانات",
    slug: "avis-et-annonces",
    color: "text-amber-700",
    bgColor: "bg-amber-50",
  },
  {
    id: 3,
    title: "Échos de la presse",
    titleAr: "أصداء الصحافة",
    slug: "echos-de-la-presse",
    color: "text-emerald-700",
    bgColor: "bg-emerald-50",
  },
];

/**
 * Get a category by its ID
 */
export function getCategoryById(id: number | null | undefined): Category | null {
  if (!id) return null;
  return CATEGORIES.find((c) => c.id === id) || null;
}

/**
 * Get a category by its slug
 */
export function getCategoryBySlug(slug: string): Category | null {
  return CATEGORIES.find((c) => c.slug === slug) || null;
}
