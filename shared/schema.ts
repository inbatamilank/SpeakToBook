import { pgTable, text, serial, integer, date, time } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// 1. Doctor Appointment
export const doctorAppointments = pgTable("doctor_appointments", {
  id: serial("id").primaryKey(),
  patientName: text("patient_name").notNull(),
  age: integer("age").notNull(),
  gender: text("gender").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  address: text("address").notNull(),
  doctorName: text("doctor_name").notNull(),
  department: text("department").notNull(),
  appointmentDate: date("appointment_date").notNull(),
  appointmentTime: time("appointment_time").notNull(),
  symptoms: text("symptoms").notNull(),
  emergencyContactName: text("emergency_contact_name").notNull(),
  emergencyContactNumber: text("emergency_contact_number").notNull(),
  insuranceProvider: text("insurance_provider").notNull(),
});

// 2. Railway Ticket
export const railwayTickets = pgTable("railway_tickets", {
  id: serial("id").primaryKey(),
  passengerName: text("passenger_name").notNull(),
  age: integer("age").notNull(),
  gender: text("gender").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  sourceStation: text("source_station").notNull(),
  destinationStation: text("destination_station").notNull(),
  travelDate: date("travel_date").notNull(),
  trainName: text("train_name").notNull(),
  classType: text("class_type").notNull(),
  seatPreference: text("seat_preference").notNull(),
  idProofType: text("id_proof_type").notNull(),
  idProofNumber: text("id_proof_number").notNull(),
  passengerCount: integer("passenger_count").notNull(),
  mealPreference: text("meal_preference").notNull(),
});

// 3. Flight Booking
export const flightBookings = pgTable("flight_bookings", {
  id: serial("id").primaryKey(),
  passengerName: text("passenger_name").notNull(),
  passportNumber: text("passport_number").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  departureCity: text("departure_city").notNull(),
  arrivalCity: text("arrival_city").notNull(),
  departureDate: date("departure_date").notNull(),
  returnDate: date("return_date").notNull(),
  airline: text("airline").notNull(),
  seatType: text("seat_type").notNull(),
  baggageWeight: text("baggage_weight").notNull(),
  mealPreference: text("meal_preference").notNull(),
});

// 4. Hotel Booking
export const hotelBookings = pgTable("hotel_bookings", {
  id: serial("id").primaryKey(),
  guestName: text("guest_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  checkinDate: date("checkin_date").notNull(),
  checkoutDate: date("checkout_date").notNull(),
  numberOfGuests: integer("number_of_guests").notNull(),
  roomType: text("room_type").notNull(),
  bedPreference: text("bed_preference").notNull(),
  specialRequests: text("special_requests").notNull(),
  paymentMethod: text("payment_method").notNull(),
});

// 5. Restaurant Reservation
export const restaurantReservations = pgTable("restaurant_reservations", {
  id: serial("id").primaryKey(),
  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),
  email: text("email").notNull(),
  numberOfGuests: integer("number_of_guests").notNull(),
  reservationDate: date("reservation_date").notNull(),
  reservationTime: time("reservation_time").notNull(),
  seatingPreference: text("seating_preference").notNull(),
  specialRequest: text("special_request").notNull(),
});

// 6. Contact Us
export const contactMessages = pgTable("contact_messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  subject: text("subject").notNull(),
  message: text("message").notNull(),
});

// Insert schemas
export const insertDoctorSchema = createInsertSchema(doctorAppointments).omit({ id: true });
export const insertRailwaySchema = createInsertSchema(railwayTickets).omit({ id: true });
export const insertFlightSchema = createInsertSchema(flightBookings).omit({ id: true });
export const insertHotelSchema = createInsertSchema(hotelBookings).omit({ id: true });
export const insertRestaurantSchema = createInsertSchema(restaurantReservations).omit({ id: true });
export const insertContactSchema = createInsertSchema(contactMessages).omit({ id: true });

// Types
export type DoctorAppointment = typeof doctorAppointments.$inferSelect;
export type RailwayTicket = typeof railwayTickets.$inferSelect;
export type FlightBooking = typeof flightBookings.$inferSelect;
export type HotelBooking = typeof hotelBookings.$inferSelect;
export type RestaurantReservation = typeof restaurantReservations.$inferSelect;
export type ContactMessage = typeof contactMessages.$inferSelect;

export type InsertDoctorAppointment = z.infer<typeof insertDoctorSchema>;
export type InsertRailwayTicket = z.infer<typeof insertRailwaySchema>;
export type InsertFlightBooking = z.infer<typeof insertFlightSchema>;
export type InsertHotelBooking = z.infer<typeof insertHotelSchema>;
export type InsertRestaurantReservation = z.infer<typeof insertRestaurantSchema>;
export type InsertContactMessage = z.infer<typeof insertContactSchema>;
