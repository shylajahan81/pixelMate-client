export type UserRole = "admin" | "seller" | "buyer";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: UserRole;
  status?: "active" | "blocked";
  phone?: string;
  bio?: string;
}

export interface Product {
  _id: string;
  name: string;
  category: string;
  shortDescription?: string;
  description?: string;
  price: number;
  discountPrice?: number;
  thumbnail?: string;
  previewImages?: string[];
  sellerId?: string;
  sellerName?: string;
  averageRating?: number;
  totalSales?: number;
  fileType?: string;
  fileSize?: string;
  tags?: string[];
  status?: "pending" | "approved" | "rejected" | "archived";
  rejectionReason?: string;
  updatedAt?: string;
}

export interface ReviewItem {
  _id: string;
  productId: string;
  productName?: string;
  reviewerName: string;
  rating: number;
  comment: string;
  createdAt?: string;
}

export interface CreatorItem {
  _id: string;
  name: string;
  image?: string;
  publishedCount: number;
  storeName?: string;
}