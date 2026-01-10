import { Response, NextFunction } from 'express';
import { AuthRequest } from '../types';
import { verifyAccessToken } from '../utils/jwt';
import { prisma } from '../config/database';
import { UnauthorizedError } from '../utils/errors';
import { getAccessTokenCookie } from '../utils/cookies.util';
import { ERROR_MESSAGES } from '../config/constants';

export const authenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = getAccessTokenCookie(req);

    if (!token) {
      throw new UnauthorizedError(ERROR_MESSAGES.UNAUTHORIZED);
    }

    try {
      const decoded = verifyAccessToken(token);

      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: { id: true, email: true, name: true, role: true },
      });

      if (!user) {
        throw new UnauthorizedError('User not found');
      }

      req.user = user;
      next();
    } catch (error) {
      if (error instanceof UnauthorizedError) {
        throw error;
      }
      throw new UnauthorizedError(ERROR_MESSAGES.INVALID_TOKEN);
    }
  } catch (error) {
    next(error);
  }
};

export const optionalAuthenticate = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const token = getAccessTokenCookie(req);

    if (!token) {
      return next();
    }

    try {
      const decoded = verifyAccessToken(token);

      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: { id: true, email: true, name: true, role: true },
      });

      if (user) {
        req.user = user;
      }
    } catch (error) {
      // Continue without user
    }

    next();
  } catch (error) {
    next(error);
  }
};

