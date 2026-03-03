import { db } from "./db";
import {
  doctorAppointments,
  railwayTickets,
  flightBookings,
  hotelBookings,
  restaurantReservations,
  contactMessages,
  type DoctorAppointment,
  type RailwayTicket,
  type FlightBooking,
  type HotelBooking,
  type RestaurantReservation,
  type ContactMessage,
  type InsertDoctorAppointment,
  type InsertRailwayTicket,
  type InsertFlightBooking,
  type InsertHotelBooking,
  type InsertRestaurantReservation,
  type InsertContactMessage,
} from "@shared/schema";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  // Doctor Appointments
  getDoctorAppointments(): Promise<DoctorAppointment[]>;
  createDoctorAppointment(appointment: InsertDoctorAppointment): Promise<DoctorAppointment>;

  // Railway Tickets
  getRailwayTickets(): Promise<RailwayTicket[]>;
  createRailwayTicket(ticket: InsertRailwayTicket): Promise<RailwayTicket>;

  // Flight Bookings
  getFlightBookings(): Promise<FlightBooking[]>;
  createFlightBooking(booking: InsertFlightBooking): Promise<FlightBooking>;

  // Hotel Bookings
  getHotelBookings(): Promise<HotelBooking[]>;
  createHotelBooking(booking: InsertHotelBooking): Promise<HotelBooking>;

  // Restaurant Reservations
  getRestaurantReservations(): Promise<RestaurantReservation[]>;
  createRestaurantReservation(reservation: InsertRestaurantReservation): Promise<RestaurantReservation>;

  // Contact Messages
  getContactMessages(): Promise<ContactMessage[]>;
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
}

export class DatabaseStorage implements IStorage {
  // Doctor Appointments
  async getDoctorAppointments(): Promise<DoctorAppointment[]> {
    return await db.select().from(doctorAppointments).orderBy(desc(doctorAppointments.id));
  }

  async createDoctorAppointment(appointment: InsertDoctorAppointment): Promise<DoctorAppointment> {
    const [created] = await db.insert(doctorAppointments).values(appointment).returning();
    return created;
  }

  // Railway Tickets
  async getRailwayTickets(): Promise<RailwayTicket[]> {
    return await db.select().from(railwayTickets).orderBy(desc(railwayTickets.id));
  }

  async createRailwayTicket(ticket: InsertRailwayTicket): Promise<RailwayTicket> {
    const [created] = await db.insert(railwayTickets).values(ticket).returning();
    return created;
  }

  // Flight Bookings
  async getFlightBookings(): Promise<FlightBooking[]> {
    return await db.select().from(flightBookings).orderBy(desc(flightBookings.id));
  }

  async createFlightBooking(booking: InsertFlightBooking): Promise<FlightBooking> {
    const [created] = await db.insert(flightBookings).values(booking).returning();
    return created;
  }

  // Hotel Bookings
  async getHotelBookings(): Promise<HotelBooking[]> {
    return await db.select().from(hotelBookings).orderBy(desc(hotelBookings.id));
  }

  async createHotelBooking(booking: InsertHotelBooking): Promise<HotelBooking> {
    const [created] = await db.insert(hotelBookings).values(booking).returning();
    return created;
  }

  // Restaurant Reservations
  async getRestaurantReservations(): Promise<RestaurantReservation[]> {
    return await db.select().from(restaurantReservations).orderBy(desc(restaurantReservations.id));
  }

  async createRestaurantReservation(reservation: InsertRestaurantReservation): Promise<RestaurantReservation> {
    const [created] = await db.insert(restaurantReservations).values(reservation).returning();
    return created;
  }

  // Contact Messages
  async getContactMessages(): Promise<ContactMessage[]> {
    return await db.select().from(contactMessages).orderBy(desc(contactMessages.id));
  }

  async createContactMessage(message: InsertContactMessage): Promise<ContactMessage> {
    const [created] = await db.insert(contactMessages).values(message).returning();
    return created;
  }
}

export const storage = new DatabaseStorage();
