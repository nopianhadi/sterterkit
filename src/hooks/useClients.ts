import { useState, useEffect } from 'react';
import { apiClient } from '../utils/api';

export interface Client {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  status: string;
  weddingDate?: string;
  budget?: string;
  progress: number;
}

export const useClients = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchClients = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.getClients();
      setClients(response.data.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch clients');
    } finally {
      setIsLoading(false);
    }
  };

  const createClient = async (data: any) => {
    try {
      const response = await apiClient.createClient(data);
      setClients([...clients, response.data.data]);
      return response.data.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to create client');
    }
  };

  const updateClient = async (id: number, data: any) => {
    try {
      const response = await apiClient.updateClient(id, data);
      setClients(clients.map(c => c.id === id ? response.data.data : c));
      return response.data.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to update client');
    }
  };

  const deleteClient = async (id: number) => {
    try {
      await apiClient.deleteClient(id);
      setClients(clients.filter(c => c.id !== id));
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to delete client');
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  return { clients, isLoading, error, fetchClients, createClient, updateClient, deleteClient };
};
