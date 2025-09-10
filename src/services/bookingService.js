const { Booking, Customer, Barber, Service } = require('../models');
const { Op } = require('sequelize');

class BookingService {
  // Get all bookings
  async getAllBookings(filters = {}) {
    const whereClause = {};
    
    if (filters.status) {
      whereClause.status = filters.status;
    }
    
    if (filters.barberId) {
      whereClause.barberId = filters.barberId;
    }
    
    if (filters.customerId) {
      whereClause.customerId = filters.customerId;
    }

    const bookings = await Booking.findAll({
      where: whereClause,
      include: [
        {
          model: Customer,
          as: 'customer',
          attributes: ['id', 'name', 'email', 'phone']
        },
        {
          model: Barber,
          as: 'barber',
          attributes: ['id', 'name', 'specialties']
        },
        {
          model: Service,
          as: 'service',
          attributes: ['id', 'name', 'price', 'duration']
        }
      ],
      order: [['appointmentDate', 'DESC'], ['appointmentTime', 'DESC']]
    });

    return bookings;
  }

  // Get booking by ID
  async getBookingById(id) {
    const booking = await Booking.findByPk(id, {
      include: [
        {
          model: Customer,
          as: 'customer',
          attributes: ['id', 'name', 'email', 'phone']
        },
        {
          model: Barber,
          as: 'barber',
          attributes: ['id', 'name', 'specialties']
        },
        {
          model: Service,
          as: 'service',
          attributes: ['id', 'name', 'price', 'duration']
        }
      ]
    });

    if (!booking) {
      throw new Error('Booking not found');
    }
    return booking;
  }

  // Create new booking
  async createBooking(bookingData, customerId) {
    const { barberId, serviceId, appointmentDate, appointmentTime, notes } = bookingData;

    // Verify barber exists and is active
    const barber = await Barber.findByPk(barberId);
    if (!barber || !barber.isActive) {
      throw new Error('Barber not found or inactive');
    }

    // Verify service exists and is active
    const service = await Service.findByPk(serviceId);
    if (!service || !service.isActive) {
      throw new Error('Service not found or inactive');
    }

    // Check if time slot is available
    const existingBooking = await Booking.findOne({
      where: {
        barberId,
        appointmentDate,
        appointmentTime,
        status: {
          [Op.not]: 'cancelled'
        }
      }
    });

    if (existingBooking) {
      throw new Error('Time slot is already booked');
    }

    const booking = await Booking.create({
      customerId,
      barberId,
      serviceId,
      appointmentDate,
      appointmentTime,
      notes,
      status: 'pending',
      totalPrice: service.price
    });

    // Return booking with related data
    return await this.getBookingById(booking.id);
  }

  // Update booking
  async updateBooking(id, updateData) {
    const booking = await Booking.findByPk(id);
    if (!booking) {
      throw new Error('Booking not found');
    }

    // If updating appointment time, check availability
    if (updateData.appointmentDate || updateData.appointmentTime) {
      const appointmentDate = updateData.appointmentDate || booking.appointmentDate;
      const appointmentTime = updateData.appointmentTime || booking.appointmentTime;
      
      const existingBooking = await Booking.findOne({
        where: {
          id: { [Op.not]: id },
          barberId: booking.barberId,
          appointmentDate,
          appointmentTime,
          status: {
            [Op.not]: 'cancelled'
          }
        }
      });

      if (existingBooking) {
        throw new Error('Time slot is already booked');
      }
    }

    await booking.update(updateData);
    return await this.getBookingById(id);
  }

  // Cancel booking
  async cancelBooking(id) {
    const booking = await Booking.findByPk(id);
    if (!booking) {
      throw new Error('Booking not found');
    }

    if (booking.status === 'cancelled') {
      throw new Error('Booking is already cancelled');
    }

    await booking.update({ status: 'cancelled' });
    return await this.getBookingById(id);
  }

  // Get available time slots for a barber on a specific date
  async getAvailableSlots(barberId, date) {
    // Define working hours (9 AM to 6 PM)
    const workingHours = [
      '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
      '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
      '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'
    ];

    // Get existing bookings for the date
    const existingBookings = await Booking.findAll({
      where: {
        barberId,
        appointmentDate: date,
        status: {
          [Op.not]: 'cancelled'
        }
      },
      attributes: ['appointmentTime']
    });

    const bookedSlots = existingBookings.map(booking => booking.appointmentTime);
    const availableSlots = workingHours.filter(slot => !bookedSlots.includes(slot));

    return availableSlots;
  }

  // Get user's bookings
  async getUserBookings(customerId) {
    const bookings = await Booking.findAll({
      where: { customerId },
      include: [
        {
          model: Barber,
          as: 'barber',
          attributes: ['id', 'name', 'specialties']
        },
        {
          model: Service,
          as: 'service',
          attributes: ['id', 'name', 'price', 'duration']
        }
      ],
      order: [['appointmentDate', 'DESC'], ['appointmentTime', 'DESC']]
    });

    return bookings;
  }
}

module.exports = new BookingService();