import { api } from '@/lib/api-client';
import type { LoginRequest, SignupRequest, AuthResponse, User } from '@/types/auth';

export const authService = {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    
    if (response.success && response.data) {
      this.setUserData(response.data.user);
      return response.data;
    }
    
    throw new Error(response.message || 'Login failed');
  },

  async signup(userData: SignupRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', userData);
    
    if (response.success && response.data) {
      this.setUserData(response.data.user);
      return response.data;
    }
    
    throw new Error(response.message || 'Signup failed');
  },

  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.clearUserData();
    }
  },

  async getProfile(): Promise<User> {
    const response = await api.get<User>('/auth/profile');
    
    if (response.success && response.data) {
      return response.data;
    }
    
    throw new Error(response.message || 'Failed to fetch profile');
  },

  setUserData(user: User): void {
    if (typeof window === 'undefined') return;
    localStorage.setItem('user', JSON.stringify(user));
  },

  clearUserData(): void {
    if (typeof window === 'undefined') return;
    localStorage.removeItem('user');
  },

  getStoredUser(): User | null {
    if (typeof window === 'undefined') return null;
    
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    return !!this.getStoredUser();
  },
};


