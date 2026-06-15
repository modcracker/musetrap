export interface Room {
  id: string;
  name: string;
  type: string; // Suite, Collab Arena, Set
  capacity: number; // Max performers
  sqft: number;
  equipment: string[];
  pricePerHour: number;
  featured: boolean;
  bookings: number;
  imageUrl: string;
  description: string;
}

export const MOCK_ROOM_TYPES = [
  'All', 'Collab Arena', 'Ensemble Suite', 'Production Penthouse', 'High-Speed Set'
];

export const MOCK_ROOMS: Room[] = [
  {
    id: 'r1',
    name: 'The Collab Arena',
    type: 'Collab Arena',
    capacity: 12,
    sqft: 1200,
    equipment: ['Multi-Cam Array', 'Surround Lighting', 'Live Switchboard', 'Private Greenroom'],
    pricePerHour: 250,
    featured: true,
    bookings: 120,
    imageUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=800',
    description: 'Manhattan\'s premier hub for high-capacity adult ensemble sets. Optimized for live group interactions and multi-source audience cross-pollination.'
  },
  {
    id: 'r2',
    name: 'Volt Collective Suite',
    type: 'Ensemble Suite',
    capacity: 6,
    sqft: 600,
    equipment: ['High-Bandwidth Fiber', 'Motion Graphics Deck', 'Custom Ensemble Lighting'],
    pricePerHour: 150,
    featured: false,
    bookings: 340,
    imageUrl: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800',
    description: 'The preferred nest for high-density duos and trios. Built for synchronized adult broadcast efficiency.'
  },
  {
    id: 'r3',
    name: 'Skyline Live Deck',
    type: 'Production Penthouse',
    capacity: 8,
    sqft: 900,
    equipment: ['4K Streaming Rack', 'Luxury Open-Plan Set', 'Retractable Glass Walls'],
    pricePerHour: 300,
    featured: true,
    bookings: 85,
    imageUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=800',
    description: 'High-production rooftop set for elite adult collectives. Maximize reach through group visual storytelling.'
  }
];

export const MOCK_STATS = {
  activeModels: 840,
  studiosAvailable: 8,
  hoursBookedToday: 156,
  supportLevel: 'Live On-Site'
};
