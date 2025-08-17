import Link from 'next/link';
import { Button } from './ui/button';
import { CalendarDays, PlusCircle } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-card border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center gap-2">
            <CalendarDays className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold tracking-tight text-primary">
              Eventide Planner
            </span>
          </Link>
          <Button asChild>
            <Link href="/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Event
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
