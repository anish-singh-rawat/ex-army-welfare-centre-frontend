import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

const TOKEN_KEY = 'eawc_token';

export function getApiBaseUrl() {
  return process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000';
}

export const api = axios.create({
  baseURL: `${getApiBaseUrl()}/api`,
  timeout: 20000,
});

api.interceptors.request.use(async (config) => {
  const token = await SecureStore.getItemAsync(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const message =
      error?.response?.data?.message ||
      (error.message === 'Network Error'
        ? 'Cannot reach server. Check your connection.'
        : 'Something went wrong. Please try again.');
    return Promise.reject(new Error(message));
  }
);

export const tokenStore = {
  key: TOKEN_KEY,
  get: () => SecureStore.getItemAsync(TOKEN_KEY),
  set: (token: string) => SecureStore.setItemAsync(TOKEN_KEY, token),
  clear: () => SecureStore.deleteItemAsync(TOKEN_KEY),
};
