import { z } from 'zod';
import { 
  insertDoctorSchema, insertRailwaySchema, insertFlightSchema, 
  insertHotelSchema, insertRestaurantSchema, insertContactSchema,
  doctorAppointments, railwayTickets, flightBookings,
  hotelBookings, restaurantReservations, contactMessages
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  doctor: {
    create: {
      method: 'POST' as const,
      path: '/api/doctor' as const,
      input: insertDoctorSchema,
      responses: {
        201: z.custom<typeof doctorAppointments.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/doctor' as const,
      responses: {
        200: z.array(z.custom<typeof doctorAppointments.$inferSelect>())
      }
    }
  },
  railway: {
    create: {
      method: 'POST' as const,
      path: '/api/railway' as const,
      input: insertRailwaySchema,
      responses: {
        201: z.custom<typeof railwayTickets.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/railway' as const,
      responses: {
        200: z.array(z.custom<typeof railwayTickets.$inferSelect>())
      }
    }
  },
  flight: {
    create: {
      method: 'POST' as const,
      path: '/api/flight' as const,
      input: insertFlightSchema,
      responses: {
        201: z.custom<typeof flightBookings.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/flight' as const,
      responses: {
        200: z.array(z.custom<typeof flightBookings.$inferSelect>())
      }
    }
  },
  hotel: {
    create: {
      method: 'POST' as const,
      path: '/api/hotel' as const,
      input: insertHotelSchema,
      responses: {
        201: z.custom<typeof hotelBookings.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/hotel' as const,
      responses: {
        200: z.array(z.custom<typeof hotelBookings.$inferSelect>())
      }
    }
  },
  restaurant: {
    create: {
      method: 'POST' as const,
      path: '/api/restaurant' as const,
      input: insertRestaurantSchema,
      responses: {
        201: z.custom<typeof restaurantReservations.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/restaurant' as const,
      responses: {
        200: z.array(z.custom<typeof restaurantReservations.$inferSelect>())
      }
    }
  },
  contact: {
    create: {
      method: 'POST' as const,
      path: '/api/contact' as const,
      input: insertContactSchema,
      responses: {
        201: z.custom<typeof contactMessages.$inferSelect>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/contact' as const,
      responses: {
        200: z.array(z.custom<typeof contactMessages.$inferSelect>())
      }
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
