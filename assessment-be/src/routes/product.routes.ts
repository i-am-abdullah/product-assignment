import { Router } from 'express';
import { productController } from '../controllers/product.controller';
import {
  createProductValidator,
  updateProductValidator,
} from '../validators/product.validator';
import { validate } from '../middleware/validator.middleware';
import { authenticate, optionalAuthenticate } from '../middleware/auth.middleware';
import { requireAdmin } from '../middleware/rbac.middleware';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

/**
 * @route   POST /api/products
 * @desc    Create a new product (Admin only)
 * @access  Private (Admin)
 */
router.post(
  '/',
  authenticate,
  requireAdmin,
  createProductValidator,
  validate,
  asyncHandler(productController.createProduct.bind(productController))
);

/**
 * @route   GET /api/products
 * @desc    Get all products with pagination
 * @access  Public (with optional authentication for RBAC filtering)
 */
router.get('/', optionalAuthenticate, asyncHandler(productController.getProducts.bind(productController)));

/**
 * @route   GET /api/products/:id
 * @desc    Get product by ID
 * @access  Public (with optional authentication for RBAC filtering)
 */
router.get('/:id', optionalAuthenticate, asyncHandler(productController.getProductById.bind(productController)));

/**
 * @route   PUT /api/products/:id
 * @desc    Update product (Admin only)
 * @access  Private (Admin)
 */
router.put(
  '/:id',
  authenticate,
  requireAdmin,
  updateProductValidator,
  validate,
  asyncHandler(productController.updateProduct.bind(productController))
);

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete product (Admin only)
 * @access  Private (Admin)
 */
router.delete(
  '/:id',
  authenticate,
  requireAdmin,
  asyncHandler(productController.deleteProduct.bind(productController))
);

export default router;

