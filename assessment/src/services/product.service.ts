import { api } from '@/lib/api-client';

export interface CreateProductPayload {
  title: string;
  description: string;
  availability: boolean;
  price: number;
  isAdminProduct: boolean;
  productImageUrl?: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  availability: boolean;
  price: number;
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

export interface PaginatedProductsResponse {
  data: Product[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const productService = {
  async createProduct(payload: CreateProductPayload): Promise<Product> {
    const response = await api.post<Product>('/products', payload);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error(response.message || 'Failed to create product');
  },

  async getProducts(page: number = 1, limit: number = 10): Promise<PaginatedProductsResponse> {
    const response = await api.get<PaginatedProductsResponse>(`/products?page=${page}&limit=${limit}`);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error(response.message || 'Failed to fetch products');
  },

  async getProductById(id: string): Promise<Product> {
    const response = await api.get<Product>(`/products/${id}`);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error(response.message || 'Failed to fetch product');
  },

  async updateProduct(id: string, payload: Partial<CreateProductPayload>): Promise<Product> {
    const response = await api.put<Product>(`/products/${id}`, payload);
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error(response.message || 'Failed to update product');
  },

  async deleteProduct(id: string): Promise<void> {
    const response = await api.delete(`/products/${id}`);
    
    if (!response.success) {
      throw new Error(response.message || 'Failed to delete product');
    }
  },
};


