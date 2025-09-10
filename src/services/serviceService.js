const { Service } = require('../models');

class ServiceService {
  // Get all services
  async getAllServices(filters = {}) {
    const whereClause = {};
    
    if (filters.active !== undefined) {
      whereClause.isActive = filters.active;
    }
    
    if (filters.category) {
      whereClause.category = filters.category;
    }

    const services = await Service.findAll({
      where: whereClause,
      order: [['name', 'ASC']]
    });

    return services;
  }

  // Get service by ID
  async getServiceById(id) {
    const service = await Service.findByPk(id);
    if (!service) {
      throw new Error('Service not found');
    }
    return service;
  }

  // Create new service
  async createService(serviceData) {
    const { name, description, price, duration, category } = serviceData;

    // Check if service with same name exists
    const existingService = await Service.findOne({ where: { name } });
    if (existingService) {
      throw new Error('Service with this name already exists');
    }

    const service = await Service.create({
      name,
      description,
      price,
      duration,
      category,
      isActive: true
    });

    return service;
  }

  // Update service
  async updateService(id, updateData) {
    const service = await Service.findByPk(id);
    if (!service) {
      throw new Error('Service not found');
    }

    // Check if name is being updated and already exists
    if (updateData.name && updateData.name !== service.name) {
      const existingService = await Service.findOne({ 
        where: { name: updateData.name } 
      });
      if (existingService) {
        throw new Error('Service with this name already exists');
      }
    }

    await service.update(updateData);
    return service;
  }

  // Delete service
  async deleteService(id) {
    const service = await Service.findByPk(id);
    if (!service) {
      throw new Error('Service not found');
    }

    await service.destroy();
    return { message: 'Service deleted successfully' };
  }

  // Get services by category
  async getServicesByCategory(category) {
    const services = await Service.findAll({
      where: { 
        category,
        isActive: true 
      },
      order: [['name', 'ASC']]
    });

    return services;
  }
}

module.exports = new ServiceService();