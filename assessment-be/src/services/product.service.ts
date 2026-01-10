import { Product } from '@prisma/client';
import { prisma } from '../config/database';
import { PaginatedResponse } from '../types';
import { createPaginatedResponse } from '../utils/pagination';

export interface CreateProductDto {
  title: string;
  description: string;
  availability: boolean;
  price: number;
  isAdminProduct: boolean;
  productImageUrl?: string;
  createdBy: string;
}

export interface UpdateProductDto {
  title?: string;
  description?: string;
  availability?: boolean;
  price?: number;
  isAdminProduct?: boolean;
  productImageUrl?: string;
}

export class ProductService {
  async createProduct(data: CreateProductDto): Promise<Product> {
    return await prisma.product.create({
      data,
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async getProducts(
    page: number,
    limit: number,
    skip: number,
    isAdmin: boolean = false
  ): Promise<PaginatedResponse<Product>> {
    const whereClause = isAdmin ? {} : { isAdminProduct: false };

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where: whereClause,
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
        include: {
          creator: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
        },
      }),
      prisma.product.count({ where: whereClause }),
    ]);

    return createPaginatedResponse(products, total, page, limit);
  }

  async getProductById(id: string, isAdmin: boolean = false): Promise<Product | null> {
    const product = await prisma.product.findUnique({
      where: { id },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });

    if (product && product.isAdminProduct && !isAdmin) {
      return null;
    }

    return product;
  }

  async updateProduct(id: string, data: UpdateProductDto): Promise<Product> {
    return await prisma.product.update({
      where: { id },
      data,
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
      },
    });
  }

  async deleteProduct(id: string): Promise<Product> {
    return await prisma.product.delete({
      where: { id },
    });
  }

  async productExists(id: string): Promise<boolean> {
    const product = await prisma.product.findUnique({
      where: { id },
      select: { id: true },
    });
    return !!product;
  }
}

export const productService = new ProductService();

