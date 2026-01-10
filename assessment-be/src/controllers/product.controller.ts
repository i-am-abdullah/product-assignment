import { Response } from 'express';
import { AuthRequest, PaginationQuery } from '../types';
import { productService } from '../services/product.service';
import { sendSuccess } from '../utils/response';
import { parsePaginationQuery } from '../utils/pagination';
import { UnauthorizedError, NotFoundError } from '../utils/errors';

export class ProductController {
  async createProduct(req: AuthRequest, res: Response): Promise<void> {
    if (!req.user) {
      throw new UnauthorizedError('User not authenticated');
    }

    const { title, description, availability, price, isAdminProduct, productImageUrl } =
      req.body;

    const product = await productService.createProduct({
      title,
      description,
      availability,
      price,
      isAdminProduct,
      productImageUrl,
      createdBy: req.user.id,
    });

    sendSuccess(res, 'Product created successfully', product, 201);
  }

  async getProducts(req: AuthRequest, res: Response): Promise<void> {
    const query = req.query as PaginationQuery;
    const { page, limit, skip } = parsePaginationQuery(query);

    const isAdmin = req.user?.role === 'ADMIN';

    const paginatedProducts = await productService.getProducts(page, limit, skip, isAdmin);

    sendSuccess(res, 'Products fetched successfully', paginatedProducts);
  }

  async getProductById(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;

    const isAdmin = req.user?.role === 'ADMIN';

    const product = await productService.getProductById(id, isAdmin);

    if (!product) {
      throw new NotFoundError('Product not found');
    }

    sendSuccess(res, 'Product fetched successfully', product);
  }

  async updateProduct(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;
    const updateData = req.body;

    const exists = await productService.productExists(id);
    if (!exists) {
      throw new NotFoundError('Product not found');
    }

    const product = await productService.updateProduct(id, updateData);

    sendSuccess(res, 'Product updated successfully', product);
  }

  async deleteProduct(req: AuthRequest, res: Response): Promise<void> {
    const { id } = req.params;

    const exists = await productService.productExists(id);
    if (!exists) {
      throw new NotFoundError('Product not found');
    }

    await productService.deleteProduct(id);

    sendSuccess(res, 'Product deleted successfully');
  }
}

export const productController = new ProductController();

