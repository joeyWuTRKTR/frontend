import axios from 'axios';
import type { AiFeedback, JournalEntry, TrendData } from '../types';

const api = axios.create({ baseURL: '/api/v1' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('email');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authApi = {
  register: (email: string, password: string) =>
    api.post<{ token: string; email: string }>('/auth/register', { email, password }),
  login: (email: string, password: string) =>
    api.post<{ token: string; email: string }>('/auth/login', { email, password }),
};

export const journalApi = {
  analyze: (text: string, tags: string[]) =>
    api.post<{ journalId: number; feedback: AiFeedback }>('/journal/analyze', { text, tags }),
  getJournals: () =>
    api.get<JournalEntry[]>('/journal'),
  getTrends: () =>
    api.get<TrendData>('/journal/trends'),
};
