import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Medal, Menu, PlusCircle, Compass, User, Heart } from 'lucide-react';
import { Logo } from '@/components/logo';

export function Header() {
  const userPoints = 250; // Mock data

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Logo />
          <span className="font-headline hidden sm:inline-block">Connecthedot</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="transition-colors hover:text-primary">Events</Link>
          <Link href="/create-event" className="transition-colors hover:text-primary">Create Event</Link>
          <Link href="/onboarding" className="transition-colors hover:text-primary">Your Interests</Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 border-r pr-4">
            <Medal className="h-5 w-5 text-yellow-500" />
            <span className="font-semibold text-sm">{userPoints} pts</span>
          </div>
          <Link href="/profile">
            <Avatar className="cursor-pointer h-9 w-9">
              <AvatarImage src="https://placehold.co/40x40.png" alt="User" data-ai-hint="user avatar" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
          </Link>
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                <Link href="/" className="flex items-center gap-2 text-lg font-medium p-2 rounded-md hover:bg-secondary">
                  <Compass className="h-5 w-5" /> Events
                </Link>
                <Link href="/create-event" className="flex items-center gap-2 text-lg font-medium p-2 rounded-md hover:bg-secondary">
                   <PlusCircle className="h-5 w-5" /> Create Event
                </Link>
                 <Link href="/onboarding" className="flex items-center gap-2 text-lg font-medium p-2 rounded-md hover:bg-secondary">
                   <Heart className="h-5 w-5" /> Your Interests
                </Link>
                <Link href="/profile" className="flex items-center gap-2 text-lg font-medium p-2 rounded-md hover:bg-secondary">
                   <User className="h-5 w-5" /> Profile
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
