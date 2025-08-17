import { z } from "zod";
import type { Timestamp } from "firebase/firestore";

export const eventSchema = z.object({
  name: z.string().min(3, { message: "Name must be at least 3 characters long." }),
  serviceType: z.enum(["garden-rental", "balloon-decoration"], { required_error: "Please select a service type." }),
  eventType: z.string().min(1, { message: "Please select an event type." }),
  date: z.string({ required_error: "A date is required." }),
  time: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: "Invalid time format. Please use HH:MM." }),
  location: z.string().min(3, { message: "Location must be at least 3 characters." }),
});

export type EventFormData = z.infer<typeof eventSchema>;

export type Event = EventFormData & {
  id: string;
  eventTimestamp: Timestamp;
};

export const EVENT_TYPES = ["Baptism", "Birthday", "Wedding", "Anniversary", "Corporate Event", "Graduation Party", "Other"];

export const SERVICE_TYPES = {
    "garden-rental": "Garden Rental",
    "balloon-decoration": "Balloon Decoration"
};
