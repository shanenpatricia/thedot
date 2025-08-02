"use client"

import Image from 'next/image';
import { mockEvents } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock, MapPin, Users, Calendar } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

type PageProps = {
  params: { id: string };
};

export default function EventDetailPage({ params }: PageProps) {
  const event = mockEvents.find(e => e.id === params.id);

  if (!event) {
    notFound();
  }

  return (
    <div className="bg-secondary/30">
      <div className="container max-w-6xl mx-auto py-12 px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden shadow-lg">
                <Image 
                  src={event.imageUrl}
                  alt={event.title}
                  width={800}
                  height={500}
                  className="w-full h-auto object-cover aspect-video"
                  data-ai-hint={event.imageHint}
                />
            </Card>
            <div className="mt-8">
              <Badge variant="secondary" className="mb-2 text-sm">{event.category}</Badge>
              <h1 className="text-4xl font-extrabold font-headline tracking-tight text-primary">{event.title}</h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{new Date(event.date).toLocaleDateString('en-US', { dateStyle: 'full' })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span>{new Date(event.date).toLocaleTimeString('en-US', { timeStyle: 'short' })}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{event.location}</span>
                </div>
              </div>
            </div>
            <Separator className="my-8" />
            <div className="prose prose-lg max-w-none text-foreground prose-headings:font-headline prose-headings:text-primary">
              <h2 className="text-2xl font-bold">About this event</h2>
              <p>{event.description}</p>
              
              <h2 className="text-2xl font-bold mt-8">Run-Sheet</h2>
              <pre className="bg-secondary/50 p-4 rounded-lg whitespace-pre-wrap font-sans text-sm">{event.runSheet}</pre>
            </div>
          </div>

          <div className="lg:col-span-1 space-y-6">
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <Button size="lg" className="w-full text-lg bg-accent hover:bg-accent/90">
                  I'm Going!
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg flex items-center gap-2 mb-4">
                  <Users className="h-5 w-5" />
                  Committed ({event.attendees.length})
                </h3>
                <div className="flex flex-wrap gap-2">
                  {event.attendees.map((attendee, index) => (
                    <Avatar key={index} className="h-10 w-10">
                      <AvatarImage src={attendee.avatarUrl} data-ai-hint="user avatar" />
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg mb-4">Hosted by</h3>
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={event.organizer.avatarUrl} data-ai-hint="organization logo"/>
                    <AvatarFallback>{event.organizer.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{event.organizer.name}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
