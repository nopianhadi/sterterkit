import { useState, useEffect } from 'react';
import { apiClient } from '../utils/api';

export interface Package {
  id: number;
  name: string;
  description?: string;
  basePrice: number | string;
  currency: string;
  features: string[];
  tiers: any[];
  images: string[];
  isActive: boolean;
}

export const usePackages = () => {
  const [packages, setPackages] = useState<Package[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPackages = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiClient.getPackages();
      setPackages(response.data.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch packages');
    } finally {
      setIsLoading(false);
    }
  };

  const createPackage = async (data: any) => {
    try {
      const response = await apiClient.createPackage(data);
      setPackages([...packages, response.data.data]);
      return response.data.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to create package');
    }
  };

  const updatePackage = async (id: number, data: any) => {
    try {
      const response = await apiClient.updatePackage(id, data);
      setPackages(packages.map(p => p.id === id ? response.data.data : p));
      return response.data.data;
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to update package');
    }
  };

  const deletePackage = async (id: number) => {
    try {
      await apiClient.deletePackage(id);
      setPackages(packages.filter(p => p.id !== id));
    } catch (err: any) {
      throw new Error(err.response?.data?.message || 'Failed to delete package');
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  return { packages, isLoading, error, fetchPackages, createPackage, updatePackage, deletePackage };
};
