import { Response, NextFunction } from 'express';
import { UserRole } from '@prisma/client';
import { AuthRequest } from '../types';
import { UnauthorizedError, ForbiddenError } from '../utils/errors';

/**
 * Role-Based Access Control Middleware Factory
 * Creates a middleware that checks if user has required role
 */
export const requireRole = (...allowedRoles: UserRole[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    try {
      if (!req.user) {
        throw new UnauthorizedError('Authentication required');
      }

      if (!allowedRoles.includes(req.user.role)) {
        throw new ForbiddenError(
          'Insufficient permissions. This action requires admin privileges.'
        );
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

/**
 * Require admin role middleware
 */
export const requireAdmin = requireRole(UserRole.ADMIN);

/**
 * Require user role (any authenticated user)
 */
export const requireUser = requireRole(UserRole.USER, UserRole.ADMIN);

