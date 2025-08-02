"use client"
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { mockInterests } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function OnboardingPage() {
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [radius, setRadius] = useState(10);

  const toggleInterest = (interest: string) => {
    setSelectedInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  return (
    <div className="container max-w-3xl mx-auto py-12 px-4">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-primary">Your Interests & Hub</CardTitle>
          <CardDescription>
            Tell us what you love and how far you're willing to go for it. This helps us find the best events for you.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Select Your Interests</h3>
            <div className="flex flex-wrap gap-3">
              {mockInterests.map(interest => (
                <button key={interest} onClick={() => toggleInterest(interest)} aria-pressed={selectedInterests.includes(interest)}>
                  <Badge 
                    variant={selectedInterests.includes(interest) ? "default" : "outline"}
                    className={cn(
                      "cursor-pointer text-base px-4 py-2 rounded-full transition-all duration-200 border-2",
                      selectedInterests.includes(interest) 
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'hover:bg-primary/10 hover:border-primary text-foreground'
                    )}
                  >
                    {interest}
                  </Badge>
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-4 pt-4">
            <Label htmlFor="radius" className="text-lg font-semibold">Event Radius</Label>
            <div className="flex items-center gap-4">
              <Slider
                id="radius"
                defaultValue={[radius]}
                onValueChange={(value) => setRadius(value[0])}
                max={50}
                step={1}
                className="flex-1"
              />
              <span className="font-bold text-primary text-lg w-20 text-center bg-primary/10 rounded-md py-1">{radius} km</span>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-lg">Save Preferences</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
