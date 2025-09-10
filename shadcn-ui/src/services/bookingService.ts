import api from '../config/api';

export interface Booking {
  id: string;
  customerId: string;
  barberId: string;
  serviceId: string;
  appointmentDate: string;
  appointmentTime: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes?: string;
  totalPrice: number;
  createdAt: string;
  updatedAt: string;
  customer?: {
    id: string;
    name: string;
    email: string;
    phone: string;
  };
  barber?: {
    id: string;
    name: string;
    specialties: string[];
  };
  service?: {
    id: string;
    name: string;
    price: number;
    duration: number;
  };
}

export interface CreateBookingData {
  barberId: string;
  serviceId: string;
  appointmentDate: string;
  appointmentTime: string;
  notes?: string;
}

export interface UpdateBookingData {
  appointmentDate?: string;
  appointmentTime?: string;
  status?: string;
  notes?: string;
}

class BookingService {
  async getBookings(): Promise<Booking[]> {
    const response = await api.get('/bookings');
    return response.data.data;
  }

  async getBookingById(id: string): Promise<Booking> {
    const response = await api.get(`/bookings/${id}`);
    return response.data.data;
  }

  async createBooking(bookingData: CreateBookingData): Promise<Booking> {
    const response = await api.post('/bookings', bookingData);
    return response.data.data;
  }

  async updateBooking(id: string, bookingData: UpdateBookingData): Promise<Booking> {
    const response = await api.put(`/bookings/${id}`, bookingData);
    return response.data.data;
  }

  async deleteBooking(id: string): Promise<void> {
    await api.delete(`/bookings/${id}`);
  }

  async getAvailableSlots(barberId: string, date: string): Promise<string[]> {
    const response = await api.get(`/bookings/available-slots?barberId=${barberId}&date=${date}`);
    return response.data.data;
  }

  async getUserBookings(): Promise<Booking[]> {
    const response = await api.get('/bookings/user');
    return response.data.data;
  }
}

export default new BookingService();