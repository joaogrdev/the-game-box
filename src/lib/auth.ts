import { setCookie, getCookie, deleteCookie, hasCookie } from 'cookies-next';

const TOKEN_KEY = 'app_token';

export const getToken = (options?: any) => {
  return getCookie(TOKEN_KEY, options);
};

export const setToken = (token: string): void => {
  setCookie(TOKEN_KEY, token, {
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  });
};

export const removeToken = () => deleteCookie(TOKEN_KEY);

export const isAuthenticated = (options?: any) => {
  return hasCookie(TOKEN_KEY, options);
};

export const login = async (username: string, password: string): Promise<void> => {
  //const token = await apiLogin(username, password);
  setToken(TOKEN_KEY);
};

export const logout = (): void => {
  removeToken();
  if (typeof window !== 'undefined') {
    window.location.href = '/';
  }
};
