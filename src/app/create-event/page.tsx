"use client"

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { Calendar as CalendarIcon, MapPin, Check } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';


export default function CreateEventPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [date, setDate] = useState<Date | undefined>(new Date());

  const templates = [
    { id: 'template1', src: 'https://placehold.co/600x400.png', hint: 'abstract art' },
    { id: 'template2', src: 'https://placehold.co/600x400.png', hint: 'concert crowd' },
    { id: 'template3', src: 'https://placehold.co/600x400.png', hint: 'tech conference' },
  ];

  return (
    <div className="container max-w-4xl mx-auto py-12 px-4">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-primary">Create Your Event</CardTitle>
          <CardDescription>
            Fill in the details and choose a poster to get started.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-2">
            <Label htmlFor="title">Event Title</Label>
            <Input id="title" placeholder="e.g., Jakarta Indie Music Fest" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant={"outline"}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !date && "text-muted-foreground"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {date ? format(date, "PPP") : <span>Pick a date</span>}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>
            <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input id="location" placeholder="e.g., Blok M, Jakarta" className="pl-10"/>
                </div>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Tell everyone about your event." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="run-sheet">Run-Sheet (Optional)</Label>
            <Textarea id="run-sheet" placeholder="6:00 PM: Doors Open..." />
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Choose a Poster Template</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {templates.map(template => (
                <div 
                  key={template.id} 
                  className={cn(
                    "relative rounded-lg overflow-hidden cursor-pointer border-4 transition-all",
                    selectedTemplate === template.id ? 'border-primary' : 'border-transparent'
                  )}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <Image src={template.src} alt="Event Poster Template" width={300} height={200} className="w-full h-full object-cover" data-ai-hint={template.hint} />
                  {selectedTemplate === template.id && (
                    <div className="absolute inset-0 bg-primary/50 flex items-center justify-center">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <Check className="w-6 h-6 text-primary" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-lg">Publish Event</Button>
        </CardContent>
      </Card>
    </div>
  );
}
