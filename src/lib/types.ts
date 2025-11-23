export interface ProductCategory {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  isActive: boolean;
}

export interface ProductImage {
  id: string;
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
  sortOrder: number;
  isPrimary: boolean;
  fileSize: number | null;
  mimeType: string | null;
}

export type ProductCondition = "new" | "like_new" | "good" | "fair" | "poor";
export type ProductStatus = "active" | "inactive" | "sold" | "draft";

export interface Product {
  id: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  description: string;
  price: string;
  condition: ProductCondition;
  latitude: string;
  longitude: string;
  location: string;
  status: ProductStatus;
  viewCount: number;
  category: ProductCategory[];
  images: ProductImage[];
}

export function getPrimaryImageUrl(p: Product): string {
  const sorted = [...(p.images ?? [])].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
  return (
    sorted.find((img) => img.isPrimary)?.imageUrl || sorted[0]?.imageUrl || ""
  );
}

export function getAllImageUrls(p: Product): string[] {
  return [...(p.images ?? [])]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((i) => i.imageUrl);
}

export function getPrimaryCategoryName(p: Product): string {
  return p?.category?.[0]?.name ?? "Uncategorized";
}

export function getAllCategoryNames(p: Product): string[] {
  return (p?.category ?? []).map((c) => c.name);
}

export function getPriceNumber(p: Product): number {
  const n = Number(p.price);
  return Number.isFinite(n) ? n : 0;
}

export function getLatLng(p: Product): { lat: number; lng: number } | null {
  const lat = Number(p.latitude);
  const lng = Number(p.longitude);
  return Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null;
}
