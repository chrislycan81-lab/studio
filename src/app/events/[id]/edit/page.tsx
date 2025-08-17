import EventForm from "@/components/EventForm";
import { getEvent } from "@/lib/actions";
import { notFound } from "next/navigation";

export default async function EditEventPage({ params }: { params: { id: string } }) {
  const event = await getEvent(params.id);

  if (!event) {
    notFound();
  }

  return <EventForm event={event} />;
}
