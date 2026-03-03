import mongoose, { Schema } from "mongoose";
import type {
  DoctorAppointment,
  RailwayTicket,
  FlightBooking,
  HotelBooking,
  RestaurantReservation,
  ContactMessage,
} from "@shared/schema";

// Mongoose Schemas
const doctorAppointmentSchema = new Schema<DoctorAppointment>({
  patientName: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  address: { type: String, required: true },
  doctorName: { type: String, required: true },
  department: { type: String, required: true },
  appointmentDate: { type: String, required: true },
  appointmentTime: { type: String, required: true },
  symptoms: { type: String, required: true },
  emergencyContactName: { type: String, required: true },
  emergencyContactNumber: { type: String, required: true },
  insuranceProvider: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const railwayTicketSchema = new Schema<RailwayTicket>({
  passengerName: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  sourceStation: { type: String, required: true },
  destinationStation: { type: String, required: true },
  travelDate: { type: String, required: true },
  trainName: { type: String, required: true },
  classType: { type: String, required: true },
  seatPreference: { type: String, required: true },
  idProofType: { type: String, required: true },
  idProofNumber: { type: String, required: true },
  passengerCount: { type: Number, required: true },
  mealPreference: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const flightBookingSchema = new Schema<FlightBooking>({
  passengerName: { type: String, required: true },
  passportNumber: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  departureCity: { type: String, required: true },
  arrivalCity: { type: String, required: true },
  departureDate: { type: String, required: true },
  returnDate: { type: String, required: true },
  airline: { type: String, required: true },
  seatType: { type: String, required: true },
  baggageWeight: { type: String, required: true },
  mealPreference: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const hotelBookingSchema = new Schema<HotelBooking>({
  guestName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  checkinDate: { type: String, required: true },
  checkoutDate: { type: String, required: true },
  numberOfGuests: { type: Number, required: true },
  roomType: { type: String, required: true },
  bedPreference: { type: String, required: true },
  specialRequests: { type: String, required: true },
  paymentMethod: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const restaurantReservationSchema = new Schema<RestaurantReservation>({
  customerName: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  numberOfGuests: { type: Number, required: true },
  reservationDate: { type: String, required: true },
  reservationTime: { type: String, required: true },
  seatingPreference: { type: String, required: true },
  specialRequest: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const contactMessageSchema = new Schema<ContactMessage>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

// Models
export const DoctorAppointmentModel = mongoose.model<DoctorAppointment>("DoctorAppointment", doctorAppointmentSchema);
export const RailwayTicketModel = mongoose.model<RailwayTicket>("RailwayTicket", railwayTicketSchema);
export const FlightBookingModel = mongoose.model<FlightBooking>("FlightBooking", flightBookingSchema);
export const HotelBookingModel = mongoose.model<HotelBooking>("HotelBooking", hotelBookingSchema);
export const RestaurantReservationModel = mongoose.model<RestaurantReservation>("RestaurantReservation", restaurantReservationSchema);
export const ContactMessageModel = mongoose.model<ContactMessage>("ContactMessage", contactMessageSchema);
