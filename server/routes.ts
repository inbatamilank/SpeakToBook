import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // --- Doctor Appointments ---
  app.get(api.doctor.list.path, async (_req, res) => {
    const appointments = await storage.getDoctorAppointments();
    res.json(appointments);
  });

  app.post(api.doctor.create.path, async (req, res) => {
    try {
      const input = api.doctor.create.input.parse(req.body);
      const appointment = await storage.createDoctorAppointment(input);
      res.status(201).json(appointment);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // --- Railway Tickets ---
  app.get(api.railway.list.path, async (_req, res) => {
    const tickets = await storage.getRailwayTickets();
    res.json(tickets);
  });

  app.post(api.railway.create.path, async (req, res) => {
    try {
      const input = api.railway.create.input.parse(req.body);
      const ticket = await storage.createRailwayTicket(input);
      res.status(201).json(ticket);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // --- Flight Bookings ---
  app.get(api.flight.list.path, async (_req, res) => {
    const bookings = await storage.getFlightBookings();
    res.json(bookings);
  });

  app.post(api.flight.create.path, async (req, res) => {
    try {
      const input = api.flight.create.input.parse(req.body);
      const booking = await storage.createFlightBooking(input);
      res.status(201).json(booking);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // --- Hotel Bookings ---
  app.get(api.hotel.list.path, async (_req, res) => {
    const bookings = await storage.getHotelBookings();
    res.json(bookings);
  });

  app.post(api.hotel.create.path, async (req, res) => {
    try {
      const input = api.hotel.create.input.parse(req.body);
      const booking = await storage.createHotelBooking(input);
      res.status(201).json(booking);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // --- Restaurant Reservations ---
  app.get(api.restaurant.list.path, async (_req, res) => {
    const reservations = await storage.getRestaurantReservations();
    res.json(reservations);
  });

  app.post(api.restaurant.create.path, async (req, res) => {
    try {
      const input = api.restaurant.create.input.parse(req.body);
      const reservation = await storage.createRestaurantReservation(input);
      res.status(201).json(reservation);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // --- Contact Messages ---
  app.get(api.contact.list.path, async (_req, res) => {
    const messages = await storage.getContactMessages();
    res.json(messages);
  });

  app.post(api.contact.create.path, async (req, res) => {
    try {
      const input = api.contact.create.input.parse(req.body);
      const message = await storage.createContactMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      res.status(500).json({ message: "Internal server error" });
    }
  });

  return httpServer;
}
