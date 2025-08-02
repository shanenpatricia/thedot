import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Medal } from 'lucide-react';
import { mockEvents } from '@/lib/data';

export default function ProfilePage() {
  const user = {
    name: 'Alex Doe',
    avatarUrl: 'https://placehold.co/128x128.png',
    points: 250,
    level: 'Community Builder',
    eventsCreated: 3,
    eventsAttended: 12,
  };

  const attendedEvents = mockEvents.slice(0, 2);

  return (
    <div className="container max-w-5xl mx-auto py-12 px-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1">
          <Card className="text-center shadow-lg">
            <CardContent className="p-6">
              <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-primary shadow-lg">
                <AvatarImage src={user.avatarUrl} data-ai-hint="user avatar" />
                <AvatarFallback>AD</AvatarFallback>
              </Avatar>
              <h2 className="text-2xl font-bold font-headline">{user.name}</h2>
              <p className="text-muted-foreground">{user.level}</p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <Medal className="h-6 w-6 text-yellow-500" />
                <span className="text-2xl font-bold">{user.points}</span>
                <span className="text-muted-foreground">points</span>
              </div>
              <div className="mt-6 flex justify-around p-4 bg-secondary/30 rounded-lg">
                <div className="text-center">
                  <p className="text-2xl font-bold">{user.eventsCreated}</p>
                  <p className="text-sm text-muted-foreground">Created</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold">{user.eventsAttended}</p>
                  <p className="text-sm text-muted-foreground">Attended</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>A log of your recent engagements in the community.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <h3 className="font-semibold">Recently Attended</h3>
              <ul className="space-y-4">
                {attendedEvents.map(event => (
                  <li key={event.id} className="flex items-start gap-4 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors">
                    <Image src={event.imageUrl} width={80} height={80} alt={event.title} className="rounded-md w-20 h-20 object-cover" data-ai-hint={event.imageHint} />
                    <div>
                      <h4 className="font-semibold">{event.title}</h4>
                      <p className="text-sm text-muted-foreground">{event.location}</p>
                      <p className="text-sm text-muted-foreground">{new Date(event.date).toLocaleDateString()}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
