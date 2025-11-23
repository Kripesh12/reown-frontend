export interface Category {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  isActive: boolean;
}

export interface Image {
  id: string;
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
  sortOrder: number;
  isPrimary: boolean;
  fileSize: number | null;
  mimeType: string | null;
}

export interface ImageType {
  id: string;
  createdAt: string;
  updatedAt: string;
  imageUrl: string;
  sortOrder: number;
  isPrimary: boolean;
  fileSize: number | null;
  mimeType: string | null;
}

export interface Seller {
  id: string;
  fullName: string;
}

export interface Product {
  id: string;
  createdAt: string;
  updatedAt: string;
  title: string;
  description: string;
  price: number | string;
  condition: string;
  latitude: number;
  longitude: number;
  viewCount: number;
  status: string;
  category: Category[];
  location: string;
  images: Image[];
  seller: Seller;
}

export interface Comment {
  id: string;
  user: {
    name: string;
    avatar?: string;
  };
  content: string;
  timestamp: string;
}
