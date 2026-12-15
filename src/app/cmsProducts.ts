export type CmsProduct = {
  id: string;
  name: string;
  slug: string;
  category?: string;
  collection?: string;
  price?: number | string;
  salePrice?: number | string;
  availableToCustomers?: boolean | string;
  newArrival?: boolean | string;
  bestSeller?: boolean | string;
  featured?: boolean | string;
  topSelling?: boolean | string;
  comboPackage?: boolean | string;
  freeDelivery?: boolean | string;
  preOrder?: boolean | string;
  image?: string;
  galleryImages?: string;
  description?: string;
  seoTitle?: string;
  seoDescription?: string;
  sizes?: string;
  colors?: string;
  status: string;
};

export type CmsCategory = {
  id: string;
  name: string;
  collection?: string;
  path?: string;
  image?: string;
  description?: string;
  countLabel?: string;
  cardSize?: string;
  sortOrder?: number | string;
};

export type CmsLookbookItem = {
  id: string;
  title: string;
  slug: string;
  image: string;
  alt?: string;
  season?: string;
  sortOrder?: number | string;
  layout?: string;
};

export const cmsApiBase = (import.meta.env.VITE_CMS_API_URL || "http://localhost:3000").replace(/\/+$/, "");

export async function loadCmsProducts(signal?: AbortSignal): Promise<CmsProduct[]> {
  const response = await fetch(`${cmsApiBase}/api/public/products`, { signal, cache: "no-store" });
  if (!response.ok) throw new Error("Could not load products from the store.");
  return response.json() as Promise<CmsProduct[]>;
}

export async function loadCmsCategories(signal?: AbortSignal): Promise<CmsCategory[]> {
  const response = await fetch(`${cmsApiBase}/api/public/categories`, { signal, cache: "no-store" });
  if (!response.ok) throw new Error("Could not load categories from the store.");
  return response.json() as Promise<CmsCategory[]>;
}

export async function loadCmsLookbook(signal?: AbortSignal): Promise<CmsLookbookItem[]> {
  const response = await fetch(`${cmsApiBase}/api/public/lookbook`, { signal, cache: "no-store" });
  if (!response.ok) throw new Error("Could not load lookbook items from the store.");
  return response.json() as Promise<CmsLookbookItem[]>;
}

export function cmsProductImage(image?: string) {
  if (!image) return "";
  return image.startsWith("/api/media/") ? `${cmsApiBase}${image}` : image;
}

export function cmsFlag(value: boolean | string | undefined) {
  return value === true || String(value).toLowerCase() === "true";
}

export function collectionKey(value?: string) {
  return String(value ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
