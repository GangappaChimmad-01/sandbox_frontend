import apiClient from './client';

export const dashboardApi = {
  getSummary: async () => {
    const { data } = await apiClient.get('/dashboard/summary');
    return data;
  },
  getApiUsage: async () => {
    const { data } = await apiClient.get('/dashboard/api-usage');
    return data;
  },
};

export const transactionsApi = {
  list: async (params?: { page?: number; limit?: number; type?: string; status?: string }) => {
    const { data } = await apiClient.get('/transactions', { params });
    return data;
  },
  get: async (id: string) => {
    const { data } = await apiClient.get(`/transactions/${id}`);
    return data;
  },
};

export const payoutsApi = {
  list: async (params?: { page?: number; limit?: number; status?: string }) => {
    const { data } = await apiClient.get('/payouts', { params });
    return data;
  },
  get: async (id: string) => {
    const { data } = await apiClient.get(`/payouts/${id}`);
    return data;
  },
};

export const walletsApi = {
  get: async () => {
    const { data } = await apiClient.get('/wallets');
    return data;
  },
};

export const webhooksApi = {
  list: async () => {
    const { data } = await apiClient.get('/webhooks');
    return data;
  },
  create: async (payload: { name: string; url: string; events: string[] }) => {
    const { data } = await apiClient.post('/webhooks', payload);
    return data;
  },
  update: async (id: string, payload: { url?: string; events?: string[]; isActive?: boolean }) => {
    const { data } = await apiClient.patch(`/webhooks/${id}`, payload);
    return data;
  },
  delete: async (id: string) => {
    const { data } = await apiClient.delete(`/webhooks/${id}`);
    return data;
  },
  deliveries: async (id: string) => {
    const { data } = await apiClient.get(`/webhooks/${id}/deliveries`);
    return data;
  },
};

export const apiCredentialsApi = {
  list: async () => {
    const { data } = await apiClient.get('/api-credentials');
    return data;
  },
  create: async (payload: { name: string; description?: string }) => {
    const { data } = await apiClient.post('/api-credentials', payload);
    return data;
  },
  revoke: async (id: string) => {
    const { data } = await apiClient.delete(`/api-credentials/${id}`);
    return data;
  },
};

export const analyticsApi = {
  transactionVolume: async (days = 30) => {
    const { data } = await apiClient.get('/analytics/transaction-volume', { params: { days } });
    return data;
  },
  payoutSuccessRate: async (days = 30) => {
    const { data } = await apiClient.get('/analytics/payout-success-rate', { params: { days } });
    return data;
  },
  webhookReliability: async (days = 30) => {
    const { data } = await apiClient.get('/analytics/webhook-reliability', { params: { days } });
    return data;
  },
};

export const rateLimitApi = {
  get: async () => {
    const { data } = await apiClient.get('/rate-limits');
    return data;
  },
  update: async (payload: { requestsPerMinute: number; requestsPerHour: number }) => {
    const { data } = await apiClient.put('/rate-limits', payload);
    return data;
  },
};
