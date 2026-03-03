import {
  DoctorAppointmentModel,
  RailwayTicketModel,
  FlightBookingModel,
  HotelBookingModel,
  RestaurantReservationModel,
  ContactMessageModel,
} from "./schema";
import type {
  DoctorAppointment,
  RailwayTicket,
  FlightBooking,
  HotelBooking,
  RestaurantReservation,
  ContactMessage,
  InsertDoctorAppointment,
  InsertRailwayTicket,
  InsertFlightBooking,
  InsertHotelBooking,
  InsertRestaurantReservation,
  InsertContactMessage,
} from "@shared/schema";

export interface IStorage {
  // Doctor Appointments
  getDoctorAppointments(): Promise<DoctorAppointment[]>;
  createDoctorAppointment(appointment: InsertDoctorAppointment): Promise<DoctorAppointment>;
  deleteDoctorAppointment(id: string): Promise<boolean>;

  // Railway Tickets
  getRailwayTickets(): Promise<RailwayTicket[]>;
  createRailwayTicket(ticket: InsertRailwayTicket): Promise<RailwayTicket>;
  deleteRailwayTicket(id: string): Promise<boolean>;

  // Flight Bookings
  getFlightBookings(): Promise<FlightBooking[]>;
  createFlightBooking(booking: InsertFlightBooking): Promise<FlightBooking>;
  deleteFlightBooking(id: string): Promise<boolean>;

  // Hotel Bookings
  getHotelBookings(): Promise<HotelBooking[]>;
  createHotelBooking(booking: InsertHotelBooking): Promise<HotelBooking>;
  deleteHotelBooking(id: string): Promise<boolean>;

  // Restaurant Reservations
  getRestaurantReservations(): Promise<RestaurantReservation[]>;
  createRestaurantReservation(reservation: InsertRestaurantReservation): Promise<RestaurantReservation>;
  deleteRestaurantReservation(id: string): Promise<boolean>;

  // Contact Messages
  getContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  deleteContactMessage(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // Doctor Appointments
  async getDoctorAppointments(): Promise<DoctorAppointment[]> {
    return await DoctorAppointmentModel.find().sort({ createdAt: -1 }).lean();
  }

  async createDoctorAppointment(appointment: InsertDoctorAppointment): Promise<DoctorAppointment> {
    const created = await DoctorAppointmentModel.create(appointment);
    return created.toObject() as DoctorAppointment;
  }

  async deleteDoctorAppointment(id: string): Promise<boolean> {
    const result = await DoctorAppointmentModel.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }

  // Railway Tickets
  async getRailwayTickets(): Promise<RailwayTicket[]> {
    return await RailwayTicketModel.find().sort({ createdAt: -1 }).lean();
  }

  async createRailwayTicket(ticket: InsertRailwayTicket): Promise<RailwayTicket> {
    const created = await RailwayTicketModel.create(ticket);
    return created.toObject() as RailwayTicket;
  }

  async deleteRailwayTicket(id: string): Promise<boolean> {
    const result = await RailwayTicketModel.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }

  // Flight Bookings
  async getFlightBookings(): Promise<FlightBooking[]> {
    return await FlightBookingModel.find().sort({ createdAt: -1 }).lean();
  }

  async createFlightBooking(booking: InsertFlightBooking): Promise<FlightBooking> {
    const created = await FlightBookingModel.create(booking);
    return created.toObject() as FlightBooking;
  }

  async deleteFlightBooking(id: string): Promise<boolean> {
    const result = await FlightBookingModel.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }

  // Hotel Bookings
  async getHotelBookings(): Promise<HotelBooking[]> {
    return await HotelBookingModel.find().sort({ createdAt: -1 }).lean();
  }

  async createHotelBooking(booking: InsertHotelBooking): Promise<HotelBooking> {
    const created = await HotelBookingModel.create(booking);
    return created.toObject() as HotelBooking;
  }

  async deleteHotelBooking(id: string): Promise<boolean> {
    const result = await HotelBookingModel.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }

  // Restaurant Reservations
  async getRestaurantReservations(): Promise<RestaurantReservation[]> {
    return await RestaurantReservationModel.find().sort({ createdAt: -1 }).lean();
  }

  async createRestaurantReservation(reservation: InsertRestaurantReservation): Promise<RestaurantReservation> {
    const created = await RestaurantReservationModel.create(reservation);
    return created.toObject() as RestaurantReservation;
  }

  async deleteRestaurantReservation(id: string): Promise<boolean> {
    const result = await RestaurantReservationModel.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }

  // Contact Messages
  async getContactMessages(): Promise<ContactMessage[]> {
    return await ContactMessageModel.find().sort({ createdAt: -1 }).lean();
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const created = await ContactMessageModel.create(message);
    return created.toObject() as ContactMessage;
  }

  async deleteContactMessage(id: string): Promise<boolean> {
    const result = await ContactMessageModel.deleteOne({ _id: id });
    return result.deletedCount > 0;
  }
}

export const storage = new DatabaseStorage();
