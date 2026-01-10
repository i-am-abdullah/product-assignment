import { Response, Request } from 'express';
import { COOKIE_NAMES, COOKIE_MAX_AGE } from '../config/constants';
import { ENV } from '../config/env.config';

const COOKIE_OPTIONS = {
  accessToken: {
    httpOnly: true,
    secure: ENV.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    maxAge: COOKIE_MAX_AGE.ACCESS_TOKEN,
  },
  refreshToken: {
    httpOnly: true,
    secure: ENV.NODE_ENV === 'production',
    sameSite: 'strict' as const,
    maxAge: COOKIE_MAX_AGE.REFRESH_TOKEN,
  },
};

export const setAccessTokenCookie = (res: Response, token: string): void => {
  res.cookie(COOKIE_NAMES.ACCESS_TOKEN, token, COOKIE_OPTIONS.accessToken);
};

export const setRefreshTokenCookie = (res: Response, token: string): void => {
  res.cookie(COOKIE_NAMES.REFRESH_TOKEN, token, COOKIE_OPTIONS.refreshToken);
};

export const setAuthCookies = (
  res: Response,
  accessToken: string,
  refreshToken: string
): void => {
  setAccessTokenCookie(res, accessToken);
  setRefreshTokenCookie(res, refreshToken);
};

export const getAccessTokenCookie = (req: Request): string | undefined => {
  return req.cookies?.[COOKIE_NAMES.ACCESS_TOKEN];
};

export const getRefreshTokenCookie = (req: Request): string | undefined => {
  return req.cookies?.[COOKIE_NAMES.REFRESH_TOKEN];
};

export const clearAccessTokenCookie = (res: Response): void => {
  res.clearCookie(COOKIE_NAMES.ACCESS_TOKEN, {
    httpOnly: true,
    secure: ENV.NODE_ENV === 'production',
    sameSite: 'strict',
  });
};

export const clearRefreshTokenCookie = (res: Response): void => {
  res.clearCookie(COOKIE_NAMES.REFRESH_TOKEN, {
    httpOnly: true,
    secure: ENV.NODE_ENV === 'production',
    sameSite: 'strict',
  });
};

export const clearAuthCookies = (res: Response): void => {
  clearAccessTokenCookie(res);
  clearRefreshTokenCookie(res);
};

