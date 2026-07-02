import { z } from "zod";

import { BookingStatus } from "../domain/booking-status";
import type { Money } from "./api";

export const createBookingSchema = z.object({
  detailerId: z.string().uuid(),
  location: z.object({
    address: z.string().min(5),
    lat: z.number().min(-90).max(90).optional(),
    lng: z.number().min(-180).max(180).optional()
  }),
  notes: z.string().max(1000).optional(),
  scheduledAt: z.string().datetime(),
  serviceId: z.string().uuid()
});

export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export type BookingSummary = {
  id: string;
  clientId: string;
  detailerId: string;
  scheduledAt: string;
  serviceName: string;
  status: BookingStatus;
  total: Money;
};

