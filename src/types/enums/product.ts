export const ProductCondition = {
  NEW: "new",
  LIKE_NEW: "like_new",
  EXCELLENT: "excellent",
  GOOD: "good",
  FAIR: "fair",
  POOR: "poor",
} as const;

export type ProductCondition =
  (typeof ProductCondition)[keyof typeof ProductCondition];

export const ProductStatus = {
  DRAFT: "draft",
  ACTIVE: "active",
  SOLD: "sold",
  INACTIVE: "inactive",
  DELETED: "deleted",
} as const;

export type ProductStatus = (typeof ProductStatus)[keyof typeof ProductStatus];
