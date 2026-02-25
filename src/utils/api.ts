import axios, { AxiosInstance, AxiosError } from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add token to requests
    this.client.interceptors.request.use((config) => {
      const token = localStorage.getItem('authToken');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // Handle responses
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        if (error.response?.status === 401) {
          localStorage.removeItem('authToken');
          localStorage.removeItem('user');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth endpoints
  async register(data: any) {
    return this.client.post('/auth/register', data);
  }

  async login(data: any) {
    return this.client.post('/auth/login', data);
  }

  async getMe() {
    return this.client.get('/auth/me');
  }

  // Vendor endpoints
  async getVendorProfile() {
    return this.client.get('/vendors/profile');
  }

  async updateVendor(data: any) {
    return this.client.put('/vendors/profile', data);
  }

  async getVendorStats() {
    return this.client.get('/vendors/stats');
  }

  // Client endpoints
  async getClients(page = 1, limit = 10) {
    return this.client.get('/clients', { params: { page, limit } });
  }

  async getClient(id: number) {
    return this.client.get(`/clients/${id}`);
  }

  async createClient(data: any) {
    return this.client.post('/clients', data);
  }

  async updateClient(id: number, data: any) {
    return this.client.put(`/clients/${id}`, data);
  }

  async deleteClient(id: number) {
    return this.client.delete(`/clients/${id}`);
  }

  // Package endpoints
  async getPackages() {
    return this.client.get('/packages');
  }

  async getPackage(id: number) {
    return this.client.get(`/packages/${id}`);
  }

  async createPackage(data: any) {
    return this.client.post('/packages', data);
  }

  async updatePackage(id: number, data: any) {
    return this.client.put(`/packages/${id}`, data);
  }

  async deletePackage(id: number) {
    return this.client.delete(`/packages/${id}`);
  }

  // Payment endpoints
  async getPayments() {
    return this.client.get('/payments');
  }

  async getPayment(id: number) {
    return this.client.get(`/payments/${id}`);
  }

  async createPayment(data: any) {
    return this.client.post('/payments', data);
  }

  async updatePayment(id: number, data: any) {
    return this.client.put(`/payments/${id}`, data);
  }

  // Addon endpoints
  async getAddons() {
    return this.client.get('/addons');
  }

  async createAddon(data: any) {
    return this.client.post('/addons', data);
  }

  async updateAddon(id: number, data: any) {
    return this.client.put(`/addons/${id}`, data);
  }

  // Voucher endpoints
  async getVouchers() {
    return this.client.get('/vouchers');
  }

  async createVoucher(data: any) {
    return this.client.post('/vouchers', data);
  }

  // Expense endpoints
  async getExpenses() {
    return this.client.get('/expenses');
  }

  async createExpense(data: any) {
    return this.client.post('/expenses', data);
  }

  // Agenda endpoints
  async getAgendas() {
    return this.client.get('/agendas');
  }

  async createAgenda(data: any) {
    return this.client.post('/agendas', data);
  }

  async updateAgenda(id: number, data: any) {
    return this.client.put(`/agendas/${id}`, data);
  }
}

export const apiClient = new ApiClient();
