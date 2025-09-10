const { Barber } = require('../models');

class BarberService {
  // Get all barbers
  async getAllBarbers(filters = {}) {
    const whereClause = {};
    
    if (filters.active !== undefined) {
      whereClause.isActive = filters.active;
    }

    const barbers = await Barber.findAll({
      where: whereClause,
      order: [['name', 'ASC']]
    });

    return barbers;
  }

  // Get barber by ID
  async getBarberById(id) {
    const barber = await Barber.findByPk(id);
    if (!barber) {
      throw new Error('Barber not found');
    }
    return barber;
  }

  // Create new barber
  async createBarber(barberData) {
    const { name, email, phone, specialties, experience, bio, avatar } = barberData;

    // Check if barber with same email exists
    const existingBarber = await Barber.findOne({ where: { email } });
    if (existingBarber) {
      throw new Error('Barber with this email already exists');
    }

    const barber = await Barber.create({
      name,
      email,
      phone,
      specialties: Array.isArray(specialties) ? specialties : [specialties],
      experience,
      bio,
      avatar,
      rating: 0,
      isActive: true
    });

    return barber;
  }

  // Update barber
  async updateBarber(id, updateData) {
    const barber = await Barber.findByPk(id);
    if (!barber) {
      throw new Error('Barber not found');
    }

    // Check if email is being updated and already exists
    if (updateData.email && updateData.email !== barber.email) {
      const existingBarber = await Barber.findOne({ 
        where: { email: updateData.email } 
      });
      if (existingBarber) {
        throw new Error('Barber with this email already exists');
      }
    }

    // Handle specialties array
    if (updateData.specialties && !Array.isArray(updateData.specialties)) {
      updateData.specialties = [updateData.specialties];
    }

    await barber.update(updateData);
    return barber;
  }

  // Delete barber
  async deleteBarber(id) {
    const barber = await Barber.findByPk(id);
    if (!barber) {
      throw new Error('Barber not found');
    }

    await barber.destroy();
    return { message: 'Barber deleted successfully' };
  }

  // Get active barbers
  async getActiveBarbers() {
    const barbers = await Barber.findAll({
      where: { isActive: true },
      order: [['rating', 'DESC'], ['name', 'ASC']]
    });

    return barbers;
  }
}

module.exports = new BarberService();