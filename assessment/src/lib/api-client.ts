import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';

interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

let isRefreshing = false;
let refreshPromise: Promise<any> | null = null;
let loadingCallback: ((isLoading: boolean) => void) | null = null;

export const setTokenRefreshLoadingCallback = (callback: (isLoading: boolean) => void) => {
  loadingCallback = callback;
};

const clearAuthAndRedirect = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('user');
    window.location.href = '/auth/login';
  }
};

const createApiClient = (): AxiosInstance => {
  const client = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3002/api',
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true,
  });

  client.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => config,
    (error) => Promise.reject(error)
  );
  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError<ApiResponse>) => {
      const originalRequest = error.config;

      if (error.response?.status === 401 && originalRequest) {
        if (originalRequest.url?.includes('/auth/login') || 
            originalRequest.url?.includes('/auth/register')) {
          return Promise.reject(error);
        }

        if (originalRequest.url?.includes('/auth/refresh')) {
          clearAuthAndRedirect();
          return Promise.reject(error);
        }

        if (isRefreshing && refreshPromise) {
          try {
            await refreshPromise;
            return client(originalRequest);
          } catch (refreshError) {
            return Promise.reject(refreshError);
          }
        }

        isRefreshing = true;
        if (loadingCallback) loadingCallback(true);

        refreshPromise = (async () => {
          try {
            const response = await client.post<ApiResponse>('/auth/refresh');

            if (response.data.success) {
              if (loadingCallback) loadingCallback(false);
              return client(originalRequest);
            } else {
              throw new Error('Token refresh failed');
            }
          } catch (refreshError) {
            clearAuthAndRedirect();
            throw refreshError;
          } finally {
            isRefreshing = false;
            refreshPromise = null;
            if (loadingCallback) loadingCallback(false);
          }
        })();

        return refreshPromise;
      }

      if (error.response?.status === 429) {
        const message = error.response.data?.message || 'Too many requests. Please try again later.';
        return Promise.reject(new Error(message));
      }

      const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
      return Promise.reject(new Error(errorMessage));
    }
  );

  return client;
};

export const apiClient = createApiClient();

export const apiRequest = async <T = any>(
  method: 'GET' | 'POST' | 'PUT' | 'DELETE',
  url: string,
  data?: any
): Promise<ApiResponse<T>> => {
  try {
    const response = await apiClient.request<ApiResponse<T>>({ method, url, data });
    return response.data;
  } catch (error) {
    if (error instanceof Error) throw error;
    throw new Error('An unexpected error occurred');
  }
};

export const api = {
  get: <T = any>(url: string) => apiRequest<T>('GET', url),
  post: <T = any>(url: string, data?: any) => apiRequest<T>('POST', url, data),
  put: <T = any>(url: string, data?: any) => apiRequest<T>('PUT', url, data),
  delete: <T = any>(url: string) => apiRequest<T>('DELETE', url),
};

export default apiClient;


