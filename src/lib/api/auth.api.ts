import apiClient from './client';

export const authApi = {
  login: async (email: string, password: string) => {
    const { data } = await apiClient.post('/auth/login', { email, password });
    return data;
  },
  register: async (email: string, password: string, firstName: string, lastName: string) => {
    const { data } = await apiClient.post('/auth/register', {
      email, password, firstName, lastName,
    });
    return data;
  },
  logout: async (refreshToken: string) => {
    const { data } = await apiClient.post('/auth/logout', { refreshToken });
    return data;
  },
  me: async () => {
    const { data } = await apiClient.get('/auth/me');
    return data;
  },
  changePassword: async (currentPassword: string, newPassword: string) => {
    const { data } = await apiClient.post('/auth/change-password', {
      currentPassword, newPassword,
    });
    return data;
  },
};
