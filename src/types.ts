export type TableStatus = 'Available' | 'Reserved' | 'Occupied';

export type TableZone = 'Main Dining' | 'Garden Terrace' | 'Window Alcove' | 'Private Vault';

export interface Table {
  id: string;
  number: string;
  capacity: number;
  zone: TableZone;
  status: TableStatus;
  currentGuest?: string;
  timeSlot?: string;
}

export type ReservationStatus = 'Confirmed' | 'Seated' | 'Completed' | 'Cancelled';

export interface Reservation {
  id: string;
  guestName: string;
  guestPhone: string;
  guestEmail: string;
  tableNumber: string;
  partySize: number;
  date: string;
  time: string;
  status: ReservationStatus;
  specialNotes?: string;
  isVip?: boolean;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  isVip: boolean;
  totalVisits: number;
  lastVisit: string;
  preferredTable: string;
  dietaryNotes: string;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface TableBill {
  id: string;
  tableNumber: string;
  guestName: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: 'Open' | 'Settled';
  openedAt: string;
  date: string;
  settledAt?: string;
}
