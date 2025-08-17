import { getEvent } from "@/lib/actions";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Edit, HandHelping, MapPin, Tag } from "lucide-react";
import { format } from 'date-fns';
import { SERVICE_TYPES } from "@/lib/types";
import DeleteEventButton from "./DeleteEventButton";


export default async function EventDetailsPage({ params }: { params: { id: string } }) {
  const event = await getEvent(params.id);

  if (!event) {
    notFound();
  }

  return (
    <Card className="max-w-3xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-3xl text-primary">{event.name}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-2">
                    <Tag className="h-4 w-4" />
                    {event.eventType}
                </CardDescription>
            </div>
            <div className="flex gap-2">
                 <Button asChild variant="outline" size="sm">
                    <Link href={`/events/${event.id}/edit`}>
                        <Edit className="mr-2 h-4 w-4"/>
                        Edit
                    </Link>
                </Button>
                <DeleteEventButton eventId={event.id} />
            </div>
        </div>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-6 mt-4">
        <div className="space-y-4 p-4 bg-muted/50 rounded-lg">
            <h3 className="font-semibold text-lg text-primary">Event Details</h3>
            <div className="flex items-center gap-3">
              <HandHelping className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Service Type</p>
                <p className="font-medium">{SERVICE_TYPES[event.serviceType as keyof typeof SERVICE_TYPES]}</p>
              </div>
            </div>
             <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Date</p>
                <p className="font-medium">{format(new Date(event.date), 'EEEE, MMMM do, yyyy')}</p>
              </div>
            </div>
             <div className="flex items-center gap-3">
              <Clock className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Time</p>
                <p className="font-medium">{event.time}</p>
              </div>
            </div>
             <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Location</p>
                <p className="font-medium">{event.location}</p>
              </div>
            </div>
        </div>
        <div className="bg-primary/5 rounded-lg p-4 flex flex-col items-center justify-center text-center">
            <h3 className="font-semibold text-lg text-primary">Planning an event?</h3>
            <p className="text-sm text-muted-foreground mt-2">Let us handle the details. Contact us for a custom quote for your next big day.</p>
            <Button className="mt-4 bg-accent hover:bg-accent/90">Get a Quote</Button>
        </div>
      </CardContent>
    </Card>
  );
}
