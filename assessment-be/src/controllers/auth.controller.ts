import { Response } from 'express';
import { AuthRequest } from '../types';
import { authService } from '../services/auth.service';
import { sendSuccess } from '../utils/response';
import { UnauthorizedError } from '../utils/errors';
import { setAuthCookies, clearAuthCookies, getRefreshTokenCookie } from '../utils/cookies.util';
import { SUCCESS_MESSAGES, HTTP_STATUS } from '../config/constants';

export class AuthController {
  async register(req: AuthRequest, res: Response): Promise<void> {
    const { email, password, name, role } = req.body;
    const result = await authService.register(email, password, name, role);
    
    setAuthCookies(res, result.tokens.accessToken, result.tokens.refreshToken);
    sendSuccess(res, SUCCESS_MESSAGES.REGISTER_SUCCESS, { user: result.user }, HTTP_STATUS.CREATED);
  }

  async login(req: AuthRequest, res: Response): Promise<void> {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    
    setAuthCookies(res, result.tokens.accessToken, result.tokens.refreshToken);
    sendSuccess(res, SUCCESS_MESSAGES.LOGIN_SUCCESS, { user: result.user });
  }

  async refreshToken(req: AuthRequest, res: Response): Promise<void> {
    const refreshToken = getRefreshTokenCookie(req);

    if (!refreshToken) {
      throw new UnauthorizedError('Refresh token not found');
    }

    const tokens = await authService.refreshToken(refreshToken);
    setAuthCookies(res, tokens.accessToken, tokens.refreshToken);
    sendSuccess(res, SUCCESS_MESSAGES.TOKEN_REFRESHED);
  }

  async logout(req: AuthRequest, res: Response): Promise<void> {
    if (!req.user) {
      throw new UnauthorizedError('User not authenticated');
    }

    await authService.logout(req.user.id);
    clearAuthCookies(res);
    sendSuccess(res, SUCCESS_MESSAGES.LOGOUT_SUCCESS);
  }

  async getProfile(req: AuthRequest, res: Response): Promise<void> {
    if (!req.user) {
      throw new UnauthorizedError('User not authenticated');
    }

    sendSuccess(res, SUCCESS_MESSAGES.PROFILE_FETCHED, req.user);
  }
}

export const authController = new AuthController();

