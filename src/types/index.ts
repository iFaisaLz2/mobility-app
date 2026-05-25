export interface Vehicle {
  id: string;
  name: string;
  type: 'scooter' | 'bike' | 'moped';
  battery: number;
  distance: number;
  lat: number;
  lng: number;
  pricePerMin: number;
  image: string;
}

export interface Trip {
  id: string;
  vehicleId: string;
  vehicleName: string;
  startTime: string;
  endTime?: string;
  duration: number;
  distance: number;
  cost: number;
  status: 'completed' | 'active' | 'cancelled';
  route: { lat: number; lng: number }[];
}

export interface PaymentMethod {
  id: string;
  type: 'card' | 'apple_pay' | 'google_pay';
  label: string;
  last4?: string;
  isDefault: boolean;
}

export interface User {
  name: string;
  email: string;
  avatar: string;
  membership: 'free' | 'plus' | 'premium';
  totalTrips: number;
  totalDistance: number;
  co2Saved: number;
}
