import api from '../config/api';

export interface Barber {
  id: string;
  name: string;
  email: string;
  phone: string;
  specialties: string[];
  experience: number;
  rating: number;
  avatar?: string;
  bio?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateBarberData {
  name: string;
  email: string;
  phone: string;
  specialties: string[];
  experience: number;
  bio?: string;
  avatar?: string;
}

export interface UpdateBarberData {
  name?: string;
  email?: string;
  phone?: string;
  specialties?: string[];
  experience?: number;
  bio?: string;
  avatar?: string;
  isActive?: boolean;
}

class BarberService {
  async getBarbers(): Promise<Barber[]> {
    const response = await api.get('/barbers');
    return response.data.data;
  }

  async getBarberById(id: string): Promise<Barber> {
    const response = await api.get(`/barbers/${id}`);
    return response.data.data;
  }

  async createBarber(barberData: CreateBarberData): Promise<Barber> {
    const response = await api.post('/barbers', barberData);
    return response.data.data;
  }

  async updateBarber(id: string, barberData: UpdateBarberData): Promise<Barber> {
    const response = await api.put(`/barbers/${id}`, barberData);
    return response.data.data;
  }

  async deleteBarber(id: string): Promise<void> {
    await api.delete(`/barbers/${id}`);
  }

  async getActiveBarbers(): Promise<Barber[]> {
    const response = await api.get('/barbers?active=true');
    return response.data.data;
  }
}

export default new BarberService();