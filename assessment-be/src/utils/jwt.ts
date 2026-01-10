import jwt from 'jsonwebtoken';
import { TokenPayload } from '../types';
import { ENV } from '../config/env.config';
import { JWT_CONSTANTS } from '../config/constants';

export const generateAccessToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, ENV.JWT_ACCESS_SECRET, {
    expiresIn: ENV.JWT_ACCESS_EXPIRY as any,
    algorithm: 'HS256',
    issuer: JWT_CONSTANTS.ISSUER,
  });
};

export const generateRefreshToken = (payload: TokenPayload): string => {
  return jwt.sign(payload, ENV.JWT_REFRESH_SECRET, {
    expiresIn: ENV.JWT_REFRESH_EXPIRY as any,
    algorithm: 'HS256',
    issuer: JWT_CONSTANTS.ISSUER,
  });
};

export const verifyAccessToken = (token: string): TokenPayload => {
  return jwt.verify(token, ENV.JWT_ACCESS_SECRET, {
    algorithms: ['HS256'],
    issuer: JWT_CONSTANTS.ISSUER,
  }) as TokenPayload;
};

export const verifyRefreshToken = (token: string): TokenPayload => {
  return jwt.verify(token, ENV.JWT_REFRESH_SECRET, {
    algorithms: ['HS256'],
    issuer: JWT_CONSTANTS.ISSUER,
  }) as TokenPayload;
};

export const decodeToken = (token: string): TokenPayload | null => {
  try {
    return jwt.decode(token) as TokenPayload;
  } catch {
    return null;
  }
};

