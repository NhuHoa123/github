import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import apiClient from '@/lib/api';

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function TestAPI() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(false);
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    price: 0,
    duration: 30,
    category: 'haircut'
  });

  // Fetch services from backend
  const fetchServices = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getServices();
      console.log('Services response:', response);
      setServices(response.data || response);
      toast.success('Đã tải danh sách dịch vụ');
    } catch (error) {
      console.error('Error fetching services:', error);
      toast.error('Lỗi khi tải danh sách dịch vụ: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Add new service
  const addService = async () => {
    if (!newService.name || !newService.description || newService.price <= 0) {
      toast.error('Vui lòng điền đầy đủ thông tin');
      return;
    }

    try {
      setLoading(true);
      const response = await apiClient.createService(newService);
      console.log('Add service response:', response);
      
      // Reset form
      setNewService({
        name: '',
        description: '',
        price: 0,
        duration: 30,
        category: 'haircut'
      });
      
      // Refresh services list
      await fetchServices();
      toast.success('Đã thêm dịch vụ mới');
    } catch (error) {
      console.error('Error adding service:', error);
      toast.error('Lỗi khi thêm dịch vụ: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Delete service
  const deleteService = async (id: string) => {
    try {
      setLoading(true);
      await apiClient.deleteService(id);
      await fetchServices();
      toast.success('Đã xóa dịch vụ');
    } catch (error) {
      console.error('Error deleting service:', error);
      toast.error('Lỗi khi xóa dịch vụ: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Test API connection
  const testConnection = async () => {
    try {
      const response = await apiClient.healthCheck();
      console.log('Health check response:', response);
      toast.success('Kết nối API thành công!');
    } catch (error) {
      console.error('API connection failed:', error);
      toast.error('Lỗi kết nối API: ' + error.message);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div className="container mx-auto p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Test API Integration</h1>
        <div className="space-x-2">
          <Button onClick={testConnection} variant="outline">
            Test Connection
          </Button>
          <Button onClick={fetchServices} disabled={loading}>
            Refresh Services
          </Button>
        </div>
      </div>

      {/* Add Service Form */}
      <Card>
        <CardHeader>
          <CardTitle>Thêm Dịch Vụ Mới</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              placeholder="Tên dịch vụ"
              value={newService.name}
              onChange={(e) => setNewService({...newService, name: e.target.value})}
            />
            <Input
              placeholder="Mô tả"
              value={newService.description}
              onChange={(e) => setNewService({...newService, description: e.target.value})}
            />
            <Input
              type="number"
              placeholder="Giá (VND)"
              value={newService.price}
              onChange={(e) => setNewService({...newService, price: parseInt(e.target.value) || 0})}
            />
            <Input
              type="number"
              placeholder="Thời gian (phút)"
              value={newService.duration}
              onChange={(e) => setNewService({...newService, duration: parseInt(e.target.value) || 30})}
            />
          </div>
          <Button onClick={addService} disabled={loading} className="w-full">
            {loading ? 'Đang thêm...' : 'Thêm Dịch Vụ'}
          </Button>
        </CardContent>
      </Card>

      {/* Services List */}
      <Card>
        <CardHeader>
          <CardTitle>Danh Sách Dịch Vụ ({services.length})</CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="text-center py-4">Đang tải...</div>
          ) : services.length === 0 ? (
            <div className="text-center py-4 text-muted-foreground">
              Chưa có dịch vụ nào
            </div>
          ) : (
            <div className="space-y-2">
              {services.map((service) => (
                <div key={service.id} className="flex justify-between items-center p-3 border rounded">
                  <div>
                    <h3 className="font-medium">{service.name}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                    <p className="text-sm">
                      Giá: {service.price?.toLocaleString('vi-VN')} VND | 
                      Thời gian: {service.duration} phút
                    </p>
                  </div>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => deleteService(service.id)}
                    disabled={loading}
                  >
                    Xóa
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}