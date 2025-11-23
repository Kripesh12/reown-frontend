export interface Comments {
  id: string;
  createdAt: string;
  updatedAt: string;
  message: string;
  authorType: "buyer" | "seller";
  product: {
    id: string;
    title: string;
    price: string;
  };
  buyer: {
    id: string;
    fullName: string;
    profileImage: string | null;
  } | null;
  seller: {
    id: string;
    fullName: string;
    profileImage: string | null;
  } | null;
  replies: Comment[];
}
