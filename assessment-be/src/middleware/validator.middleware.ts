import { Request, Response, NextFunction } from 'express';
import { validationResult, ValidationError } from 'express-validator';
import { sendError } from '../utils/response';

/**
 * Validation middleware
 * Checks for validation errors from express-validator
 */
export const validate = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const errorMessages = errors
      .array()
      .map((error: ValidationError) => {
        const field = error.type === 'field' ? (error as any).path : 'field';
        return `${field}: ${error.msg}`;
      })
      .join(', ');

    sendError(res, 'Validation failed', 400, errorMessages);
    return;
  }

  next();
};

