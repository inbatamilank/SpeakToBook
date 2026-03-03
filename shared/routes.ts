import { z } from 'zod';
import { 
  insertDoctorSchema, insertRailwaySchema, insertFlightSchema, 
  insertHotelSchema, insertRestaurantSchema, insertContactSchema,
  type DoctorAppointment, type RailwayTicket, type FlightBooking,
  type HotelBooking, type RestaurantReservation, type ContactMessage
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
        201: z.custom<DoctorAppointment>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/doctor' as const,
      responses: {
        200: z.array(z.custom<DoctorAppointment>())
      }
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/doctor/:id' as const,
      responses: {
        200: z.object({ success: z.boolean() }),
        404: errorSchemas.internal,
      }
    }
  },
  railway: {
    create: {
      method: 'POST' as const,
      path: '/api/railway' as const,
      input: insertRailwaySchema,
      responses: {
        201: z.custom<RailwayTicket>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/railway' as const,
      responses: {
        200: z.array(z.custom<RailwayTicket>())
      }
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/railway/:id' as const,
      responses: {
        200: z.object({ success: z.boolean() }),
        404: errorSchemas.internal,
      }
    }
  },
  flight: {
    create: {
      method: 'POST' as const,
      path: '/api/flight' as const,
      input: insertFlightSchema,
      responses: {
        201: z.custom<FlightBooking>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/flight' as const,
      responses: {
        200: z.array(z.custom<FlightBooking>())
      }
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/flight/:id' as const,
      responses: {
        200: z.object({ success: z.boolean() }),
        404: errorSchemas.internal,
      }
    }
  },
  hotel: {
    create: {
      method: 'POST' as const,
      path: '/api/hotel' as const,
      input: insertHotelSchema,
      responses: {
        201: z.custom<HotelBooking>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/hotel' as const,
      responses: {
        200: z.array(z.custom<HotelBooking>())
      }
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/hotel/:id' as const,
      responses: {
        200: z.object({ success: z.boolean() }),
        404: errorSchemas.internal,
      }
    }
  },
  restaurant: {
    create: {
      method: 'POST' as const,
      path: '/api/restaurant' as const,
      input: insertRestaurantSchema,
      responses: {
        201: z.custom<RestaurantReservation>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/restaurant' as const,
      responses: {
        200: z.array(z.custom<RestaurantReservation>())
      }
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/restaurant/:id' as const,
      responses: {
        200: z.object({ success: z.boolean() }),
        404: errorSchemas.internal,
      }
    }
  },
  contact: {
    create: {
      method: 'POST' as const,
      path: '/api/contact' as const,
      input: insertContactSchema,
      responses: {
        201: z.custom<ContactMessage>(),
        400: errorSchemas.validation,
      }
    },
    list: {
      method: 'GET' as const,
      path: '/api/contact' as const,
      responses: {
        200: z.array(z.custom<ContactMessage>())
      }
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/contact/:id' as const,
      responses: {
        200: z.object({ success: z.boolean() }),
        404: errorSchemas.internal,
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
