import { body } from 'express-validator';

export const createProductValidator = [
  body('title')
    .trim()
    .isLength({ min: 3 })
    .withMessage('Title must be at least 3 characters long'),
  body('description')
    .trim()
    .isLength({ min: 10 })
    .withMessage('Description must be at least 10 characters long'),
  body('availability')
    .isBoolean()
    .withMessage('Availability must be a boolean'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('isAdminProduct')
    .isBoolean()
    .withMessage('isAdminProduct must be a boolean'),
  body('productImageUrl')
    .optional()
    .isURL()
    .withMessage('Product image URL must be a valid URL'),
];

export const updateProductValidator = [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 3 })
    .withMessage('Title must be at least 3 characters long'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10 })
    .withMessage('Description must be at least 10 characters long'),
  body('availability')
    .optional()
    .isBoolean()
    .withMessage('Availability must be a boolean'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Price must be a positive number'),
  body('isAdminProduct')
    .optional()
    .isBoolean()
    .withMessage('isAdminProduct must be a boolean'),
  body('productImageUrl')
    .optional()
    .isURL()
    .withMessage('Product image URL must be a valid URL'),
];

