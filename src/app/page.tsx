import { EventCard } from '@/components/event-card';
import { mockEvents } from '@/lib/data';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { SlidersHorizontal, Search } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export default function Home() {
  return (
    <div className="container max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold font-headline tracking-tight text-primary">
          Discover What's Next
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Find and create hyperlocal events that match your vibe.
        </p>
      </div>

      <div className="mb-8 p-4 bg-card border rounded-lg shadow-sm flex flex-col md:flex-row items-center gap-4">
        <div className="relative w-full md:flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search events, music, art..." className="pl-10" />
        </div>
        <div className="w-full md:w-auto flex items-center gap-4">
          <Select>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="music">Music</SelectItem>
              <SelectItem value="tech">Tech</SelectItem>
              <SelectItem value="art">Art & Culture</SelectItem>
              <SelectItem value="food">Food & Drink</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="ghost" size="icon">
            <SlidersHorizontal className="h-5 w-5" />
            <span className="sr-only">Filters</span>
          </Button>
        </div>
        <Button className="w-full md:w-auto bg-accent hover:bg-accent/90 text-white">
          Find Events
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {mockEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
