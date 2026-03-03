import { z } from "zod";

// Validation Schemas - These work in both browser and Node.js
export const insertDoctorSchema = z.object({
  patientName: z.string().min(1),
  age: z.number().min(1),
  gender: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email(),
  address: z.string().min(1),
  doctorName: z.string().min(1),
  department: z.string().min(1),
  appointmentDate: z.string(),
  appointmentTime: z.string(),
  symptoms: z.string().min(1),
  emergencyContactName: z.string().min(1),
  emergencyContactNumber: z.string().min(1),
  insuranceProvider: z.string().min(1),
});

export const insertRailwaySchema = z.object({
  passengerName: z.string().min(1),
  age: z.number().min(1),
  gender: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email(),
  sourceStation: z.string().min(1),
  destinationStation: z.string().min(1),
  travelDate: z.string(),
  trainName: z.string().min(1),
  classType: z.string().min(1),
  seatPreference: z.string().min(1),
  idProofType: z.string().min(1),
  idProofNumber: z.string().min(1),
  passengerCount: z.number().min(1),
  mealPreference: z.string().min(1),
});

export const insertFlightSchema = z.object({
  passengerName: z.string().min(1),
  passportNumber: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email(),
  departureCity: z.string().min(1),
  arrivalCity: z.string().min(1),
  departureDate: z.string(),
  returnDate: z.string(),
  airline: z.string().min(1),
  seatType: z.string().min(1),
  baggageWeight: z.string().min(1),
  mealPreference: z.string().min(1),
});

export const insertHotelSchema = z.object({
  guestName: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email(),
  checkinDate: z.string(),
  checkoutDate: z.string(),
  numberOfGuests: z.number().min(1),
  roomType: z.string().min(1),
  bedPreference: z.string().min(1),
  specialRequests: z.string().min(1),
  paymentMethod: z.string().min(1),
});

export const insertRestaurantSchema = z.object({
  customerName: z.string().min(1),
  phone: z.string().min(1),
  email: z.string().email(),
  numberOfGuests: z.number().min(1),
  reservationDate: z.string(),
  reservationTime: z.string(),
  seatingPreference: z.string().min(1),
  specialRequest: z.string().min(1),
});

export const insertContactSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  subject: z.string().min(1),
  message: z.string().min(1),
});

// Type aliases for insert operations
export type InsertDoctorAppointment = z.infer<typeof insertDoctorSchema>;
export type InsertRailwayTicket = z.infer<typeof insertRailwaySchema>;
export type InsertFlightBooking = z.infer<typeof insertFlightSchema>;
export type InsertHotelBooking = z.infer<typeof insertHotelSchema>;
export type InsertRestaurantReservation = z.infer<typeof insertRestaurantSchema>;
export type InsertContactMessage = z.infer<typeof insertContactSchema>;

// Document types for responses
export interface DoctorAppointment extends InsertDoctorAppointment {
  _id?: string;
  createdAt?: Date;
}

export interface RailwayTicket extends InsertRailwayTicket {
  _id?: string;
  createdAt?: Date;
}

export interface FlightBooking extends InsertFlightBooking {
  _id?: string;
  createdAt?: Date;
}

export interface HotelBooking extends InsertHotelBooking {
  _id?: string;
  createdAt?: Date;
}

export interface RestaurantReservation extends InsertRestaurantReservation {
  _id?: string;
  createdAt?: Date;
}

export interface ContactMessage extends InsertContactMessage {
  _id?: string;
  createdAt?: Date;
}
