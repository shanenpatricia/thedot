import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock, MapPin, Users } from 'lucide-react';
import type { Event } from '@/lib/data';

interface EventCardProps {
  event: Event;
}

export function EventCard({ event }: EventCardProps) {
  return (
    <Link href={`/events/${event.id}`} className="block group">
      <Card className="overflow-hidden transition-all h-full flex flex-col group-hover:shadow-lg group-hover:-translate-y-1 duration-300 ease-in-out">
        <CardHeader className="p-0">
          <div className="overflow-hidden">
            <Image
              src={event.imageUrl}
              alt={event.title}
              width={600}
              height={400}
              className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={event.imageHint}
            />
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <Badge variant="secondary" className="mb-2">{event.category}</Badge>
          <CardTitle className="text-xl font-headline mb-2 leading-tight">{event.title}</CardTitle>
          <div className="flex items-center text-sm text-muted-foreground mb-1">
            <Clock className="h-4 w-4 mr-2" />
            {new Date(event.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mr-2" />
            {event.location}
          </div>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center bg-secondary/30">
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-2 text-muted-foreground" />
            <span className="text-sm font-medium">{event.attendees.length} going</span>
          </div>
          <div className="flex -space-x-2 overflow-hidden">
            {event.attendees.slice(0, 3).map((attendee, index) => (
              <Avatar key={index} className="h-8 w-8 border-2 border-background">
                <AvatarImage src={attendee.avatarUrl} data-ai-hint="user avatar" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
            ))}
            {event.attendees.length > 3 && (
              <Avatar className="h-8 w-8 border-2 border-background">
                <AvatarFallback>+{event.attendees.length - 3}</AvatarFallback>
              </Avatar>
            )}
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
