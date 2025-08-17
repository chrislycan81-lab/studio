import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getEvents } from '@/lib/actions';
import { Calendar, Clock, MapPin, PlusCircle, Tag, HandHelping } from 'lucide-react';
import { format } from 'date-fns';
import { SERVICE_TYPES } from '@/lib/types';

export default async function Home() {
  const events = await getEvents();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-primary">Upcoming Events</h1>
        <Button asChild>
          <Link href="/new">
            <PlusCircle className="mr-2 h-4 w-4" />
            New Event
          </Link>
        </Button>
      </div>

      {events.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((event) => (
            <Card key={event.id} className="flex flex-col">
              <CardHeader>
                <CardTitle className="text-primary">{event.name}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-1">
                  <Tag className="h-4 w-4" />
                  {event.eventType}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <HandHelping className="h-4 w-4 text-primary" />
                  <span>{SERVICE_TYPES[event.serviceType as keyof typeof SERVICE_TYPES]}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span>{format(new Date(event.date), 'EEEE, MMMM do, yyyy')}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>{event.location}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" className="w-full">
                  <Link href={`/events/${event.id}`}>View Details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
          <h2 className="text-xl font-semibold">No Events Scheduled</h2>
          <p className="text-muted-foreground mt-2">Get started by creating a new event.</p>
          <Button asChild className="mt-4">
            <Link href="/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              Create New Event
            </Link>
          </Button>
        </div>
      )}
    </div>
  );
}
