import type { Vehicle, Trip, PaymentMethod, User } from '../types';

export const vehicles: Vehicle[] = [
  { id: 'v1', name: 'Scooter Pro', type: 'scooter', battery: 92, distance: 0.1, lat: 40.7128, lng: -74.006, pricePerMin: 0.25, image: '🛴' },
  { id: 'v2', name: 'City Bike', type: 'bike', battery: 78, distance: 0.3, lat: 40.7138, lng: -74.007, pricePerMin: 0.15, image: '🚲' },
  { id: 'v3', name: 'Moped X', type: 'moped', battery: 65, distance: 0.5, lat: 40.7118, lng: -74.005, pricePerMin: 0.35, image: '🛵' },
  { id: 'v4', name: 'Scooter Lite', type: 'scooter', battery: 45, distance: 0.2, lat: 40.7148, lng: -74.008, pricePerMin: 0.20, image: '🛴' },
  { id: 'v5', name: 'E-Bike Plus', type: 'bike', battery: 88, distance: 0.4, lat: 40.7108, lng: -74.004, pricePerMin: 0.18, image: '🚲' },
  { id: 'v6', name: 'Scooter Max', type: 'scooter', battery: 31, distance: 0.7, lat: 40.7158, lng: -74.009, pricePerMin: 0.30, image: '🛴' },
];

export const trips: Trip[] = [
  { id: 't1', vehicleId: 'v1', vehicleName: 'Scooter Pro', startTime: '2026-05-25T10:30:00', endTime: '2026-05-25T10:55:00', duration: 25, distance: 3.2, cost: 6.25, status: 'completed', route: [] },
  { id: 't2', vehicleId: 'v2', vehicleName: 'City Bike', startTime: '2026-05-24T18:00:00', endTime: '2026-05-24T18:40:00', duration: 40, distance: 5.1, cost: 6.00, status: 'completed', route: [] },
  { id: 't3', vehicleId: 'v3', vehicleName: 'Moped X', startTime: '2026-05-23T14:15:00', endTime: '2026-05-23T14:45:00', duration: 30, distance: 4.8, cost: 10.50, status: 'completed', route: [] },
  { id: 't4', vehicleId: 'v1', vehicleName: 'Scooter Pro', startTime: '2026-05-22T09:00:00', endTime: '2026-05-22T09:20:00', duration: 20, distance: 2.5, cost: 5.00, status: 'completed', route: [] },
  { id: 't5', vehicleId: 'v5', vehicleName: 'E-Bike Plus', startTime: '2026-05-21T16:30:00', endTime: '2026-05-21T17:10:00', duration: 40, distance: 6.3, cost: 7.20, status: 'completed', route: [] },
];

export const paymentMethods: PaymentMethod[] = [
  { id: 'pm1', type: 'card', label: 'Visa', last4: '4242', isDefault: true },
  { id: 'pm2', type: 'card', label: 'Mastercard', last4: '8888', isDefault: false },
  { id: 'pm3', type: 'apple_pay', label: 'Apple Pay', isDefault: false },
];

export const user: User = {
  name: 'Alex Johnson',
  email: 'alex@example.com',
  avatar: 'AJ',
  membership: 'plus',
  totalTrips: 47,
  totalDistance: 156.3,
  co2Saved: 42.8,
};
