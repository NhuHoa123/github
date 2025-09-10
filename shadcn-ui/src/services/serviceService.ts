import api from '../config/api';

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateServiceData {
  name: string;
  description: string;
  price: number;
  duration: number;
  category: string;
}

export interface UpdateServiceData {
  name?: string;
  description?: string;
  price?: number;
  duration?: number;
  category?: string;
  isActive?: boolean;
}

class ServiceService {
  async getServices(): Promise<Service[]> {
    const response = await api.get('/services');
    return response.data.data;
  }

  async getServiceById(id: string): Promise<Service> {
    const response = await api.get(`/services/${id}`);
    return response.data.data;
  }

  async createService(serviceData: CreateServiceData): Promise<Service> {
    const response = await api.post('/services', serviceData);
    return response.data.data;
  }

  async updateService(id: string, serviceData: UpdateServiceData): Promise<Service> {
    const response = await api.put(`/services/${id}`, serviceData);
    return response.data.data;
  }

  async deleteService(id: string): Promise<void> {
    await api.delete(`/services/${id}`);
  }

  async getActiveServices(): Promise<Service[]> {
    const response = await api.get('/services?active=true');
    return response.data.data;
  }

  async getServicesByCategory(category: string): Promise<Service[]> {
    const response = await api.get(`/services?category=${category}`);
    return response.data.data;
  }
}

export default new ServiceService();