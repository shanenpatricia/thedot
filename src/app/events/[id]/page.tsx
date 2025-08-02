"use client"

import Image from 'next/image';
import { mockEvents } from '@/lib/data';
import { notFound, useParams } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Clock, MapPin, Users, Calendar, HelpCircle, CheckCircle } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { useState, useEffect } from 'react';
import { toast } from '@/hooks/use-toast';


export default function EventDetailPage() {
  const params = useParams();
  const event = mockEvents.find(e => e.id === params.id);
  const [isReserved, setIsReserved] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [formattedDate, setFormattedDate] = useState('');
  const [formattedTime, setFormattedTime] = useState('');

  useEffect(() => {
    if (event) {
      const eventDate = new Date(event.date);
      setFormattedDate(eventDate.toLocaleDateString('en-US', { dateStyle: 'full' }));
      setFormattedTime(eventDate.toLocaleTimeString('en-US', { timeStyle: 'short' }));
    }
  }, [event]);


  if (!event) {
    notFound();
  }
  
  const handleReservation = () => {
    // In a real app, this would involve a payment gateway.
    // For this prototype, we'll simulate a successful payment.
    setShowConfirmation(false);
    setIsReserved(true);
    toast({
        title: "Reservation Confirmed!",
        description: "Your spot is saved. Your deposit will be refunded upon check-in.",
        action: <CheckCircle className="text-green-500" />,
    });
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
              <Badge variant="category" className="mb-2 text-sm">{event.category}</Badge>
              <h1 className="text-4xl font-extrabold font-headline tracking-tight text-primary">{event.title}</h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{formattedDate || 'Loading date...'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  <span>{formattedTime || 'Loading time...'}</span>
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
                 <AlertDialog open={showConfirmation} onOpenChange={setShowConfirmation}>
                  <AlertDialogTrigger asChild>
                    <Button size="lg" className="w-full text-lg bg-accent hover:bg-accent/90" disabled={isReserved}>
                      {isReserved ? 'Reservation Confirmed' : "I'm Going!"}
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Confirm Your Attendance</AlertDialogTitle>
                      <AlertDialogDescription>
                        To secure your spot, a refundable commitment deposit of 
                        <span className="font-bold text-primary"> Rp 25.000 </span> 
                        is required. This will be fully refunded to you upon check-in at the event.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="flex flex-col items-center justify-center py-4">
                        <p className="text-sm text-muted-foreground mb-2">Scan QRIS to pay</p>
                        <Image src="https://placehold.co/200x200.png" alt="QRIS Code" width={200} height={200} data-ai-hint="QR code" />
                    </div>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={handleReservation}>
                        I've Paid
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
                <div className="flex items-start gap-2 text-xs text-muted-foreground mt-3">
                    <HelpCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    <p>A fully refundable deposit is required to prevent no-shows and ensure a great experience for everyone.</p>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardContent className="p-6">
                <h3 className="font-semibold text-lg flex items-center gap-2 mb-4">
                  <Users className="h-5 w-5" />
                  Who Will Join Us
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
