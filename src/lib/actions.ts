"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "./firebase";
import { collection, addDoc, getDocs, getDoc, doc, updateDoc, deleteDoc, query, where, Timestamp, orderBy } from "firebase/firestore";
import { eventSchema, type Event, type EventFormData } from "./types";

// --- DATA FETCHING ACTIONS ---

export async function getEvents(): Promise<Event[]> {
  try {
    const eventsCollection = collection(db, "events");
    const q = query(eventsCollection, orderBy("eventTimestamp", "asc"));
    const eventSnapshot = await getDocs(q);
    const eventList = eventSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    } as Event));
    return eventList;
  } catch (error) {
    console.error("Error fetching events: ", error);
    return [];
  }
}

export async function getEvent(id: string): Promise<Event | null> {
  try {
    const eventDocRef = doc(db, "events", id);
    const eventDoc = await getDoc(eventDocRef);
    if (eventDoc.exists()) {
      return { id: eventDoc.id, ...eventDoc.data() } as Event;
    }
    return null;
  } catch (error) {
    console.error("Error fetching event: ", error);
    return null;
  }
}

// --- MUTATION ACTIONS ---

type FormState = {
  message: string;
  success: boolean;
};

async function checkAvailability(date: string, time: string, currentEventId?: string): Promise<{ available: boolean, message: string }> {
  const eventTimestamp = Timestamp.fromDate(new Date(`${date}T${time}:00`));
  const eventDate = eventTimestamp.toDate();

  const dayOfWeek = eventDate.getDay();
  if (dayOfWeek === 1) { // Monday
    return { available: false, message: "Events cannot be scheduled on Mondays." };
  }

  const hours = eventDate.getHours();
  if (hours < 12 || hours >= 23) {
    return { available: false, message: "Events can only be scheduled between 12:00 and 23:00." };
  }

  const q = query(collection(db, "events"), where("eventTimestamp", "==", eventTimestamp));
  const querySnapshot = await getDocs(q);

  let isConflict = false;
  querySnapshot.forEach(doc => {
    if (doc.id !== currentEventId) {
      isConflict = true;
    }
  });

  if (isConflict) {
    return { available: false, message: "The selected date and time are already booked." };
  }

  return { available: true, message: "" };
}

export async function createEvent(prevState: FormState, formData: FormData): Promise<FormState> {
  const rawFormData = Object.fromEntries(formData.entries());
  const validatedFields = eventSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    return {
      message: `Validation Error: ${validatedFields.error.flatten().fieldErrors[Object.keys(validatedFields.error.flatten().fieldErrors)[0]]![0]}`,
      success: false,
    };
  }
  
  const { data } = validatedFields;
  
  const availability = await checkAvailability(data.date, data.time);
  if (!availability.available) {
    return { message: `Availability Error: ${availability.message}`, success: false };
  }
  
  try {
    const eventTimestamp = Timestamp.fromDate(new Date(`${data.date}T${data.time}:00`));
    await addDoc(collection(db, "events"), {
      ...data,
      eventTimestamp,
    });
  } catch (error) {
    console.error("Error creating event: ", error);
    return { message: "Database Error: Failed to create event.", success: false };
  }
  
  revalidatePath("/");
  redirect("/");
}

export async function updateEvent(id: string, prevState: FormState, formData: FormData): Promise<FormState> {
    const rawFormData = Object.fromEntries(formData.entries());
    const validatedFields = eventSchema.safeParse(rawFormData);

    if (!validatedFields.success) {
      return {
        message: `Validation Error: ${validatedFields.error.flatten().fieldErrors[Object.keys(validatedFields.error.flatten().fieldErrors)[0]]![0]}`,
        success: false,
      };
    }
    
    const { data } = validatedFields;

    const availability = await checkAvailability(data.date, data.time, id);
    if (!availability.available) {
      return { message: `Availability Error: ${availability.message}`, success: false };
    }

    try {
        const eventDocRef = doc(db, "events", id);
        const eventTimestamp = Timestamp.fromDate(new Date(`${data.date}T${data.time}:00`));
        await updateDoc(eventDocRef, {
          ...data,
          eventTimestamp
        });
    } catch (error) {
        console.error("Error updating event: ", error);
        return { message: "Database Error: Failed to update event.", success: false };
    }

    revalidatePath(`/`);
    revalidatePath(`/events/${id}`);
    redirect(`/events/${id}`);
}


export async function deleteEvent(id: string) {
    try {
        await deleteDoc(doc(db, "events", id));
    } catch (error) {
        console.error("Error deleting event: ", error);
        return { message: "Database Error: Failed to delete event." };
    }
    revalidatePath("/");
    redirect("/");
}
