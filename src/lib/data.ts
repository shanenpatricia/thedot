export type Event = {
  id: string;
  title: string;
  description: string;
  runSheet: string;
  imageUrl: string;
  date: string;
  location: string;
  organizer: {
    name: string;
    avatarUrl: string;
  };
  attendees: { name: string; avatarUrl: string }[];
  category: string;
  imageHint: string;
};

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Jakarta Indie Music Fest',
    description: 'A celebration of the local indie music scene. Featuring live performances from up-and-coming bands, food trucks, and art installations. Come and discover your new favorite artist!',
    runSheet: '6:00 PM: Doors Open\n7:00 PM: Opening Act: The Morning Glories\n8:00 PM: Main Act: Starlight Express\n9:30 PM: Headliner: Archipelago',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'concert crowd',
    date: '2024-08-15T19:00:00Z',
    location: 'Blok M, Jakarta',
    organizer: { name: 'IndieSpace', avatarUrl: 'https://placehold.co/40x40.png' },
    attendees: Array(12).fill(0).map((_, i) => ({ name: `User ${i}`, avatarUrl: `https://placehold.co/40x40.png` })),
    category: 'Music',
  },
  {
    id: '2',
    title: 'Startup Pitch Night Vol. 3',
    description: 'Local entrepreneurs pitch their latest ideas to a panel of investors and a live audience. Networking session with free-flow drinks included after the pitches.',
    runSheet: '7:00 PM: Welcome & Intro\n7:15 PM: Pitch Session 1\n8:00 PM: Intermission\n8:15 PM: Pitch Session 2\n9:00 PM: Networking',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'business presentation',
    date: '2024-08-20T18:30:00Z',
    location: 'SCBD, Jakarta',
    organizer: { name: 'TechHub', avatarUrl: 'https://placehold.co/40x40.png' },
    attendees: Array(25).fill(0).map((_, i) => ({ name: `User ${i}`, avatarUrl: `https://placehold.co/40x40.png` })),
    category: 'Tech',
  },
  {
    id: '3',
    title: 'Contemporary Art Exhibition',
    description: 'Explore thought-provoking works from Jakarta\'s most exciting contemporary artists. The theme for this exhibition is "Urban Metamorphosis".',
    runSheet: '10:00 AM: Gallery Opens\n3:00 PM: Artist Talk with curator\n8:00 PM: Gallery Closes',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'art gallery',
    date: '2024-09-01T10:00:00Z',
    location: 'Kemang, Jakarta',
    organizer: { name: 'ArtConnect', avatarUrl: 'https://placehold.co/40x40.png' },
    attendees: Array(8).fill(0).map((_, i) => ({ name: `User ${i}`, avatarUrl: `https://placehold.co/40x40.png` })),
    category: 'Art & Culture',
  },
  {
    id: '4',
    title: 'Street Food Culinary Tour',
    description: 'A guided tour through the legendary street food stalls of Sabang. Taste the authentic flavors of Jakarta with our expert food guide.',
    runSheet: '5:00 PM: Meet at starting point\n5:30 PM: Stop 1: Satay\n6:15 PM: Stop 2: Martabak\n7:00 PM: Stop 3: Nasi Goreng',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'street food',
    date: '2024-08-25T17:00:00Z',
    location: 'Sabang, Jakarta',
    organizer: { name: 'Jakarta Foodies', avatarUrl: 'https://placehold.co/40x40.png' },
    attendees: Array(15).fill(0).map((_, i) => ({ name: `User ${i}`, avatarUrl: `https://placehold.co/40x40.png` })),
    category: 'Food & Drink',
  },
];

export const mockInterests = [
  'Music', 'Tech', 'Art & Culture', 'Food & Drink', 'Sports', 'Gaming', 'Photography', 'Fashion', 'Health & Wellness', 'Literature', 'Film'
];
