export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  availability: boolean;
  isAdminProduct: boolean;
  productImageUrl: string | null;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  creator?: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}
