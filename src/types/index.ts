export type Role = 'USER' | 'ADMIN' | 'SUPERADMIN';
export type UserStatus = 'ACTIVE' | 'SUSPENDED';

export const LOCATIONS = ['Delhi', 'Noida', 'Ghaziabad', 'Faridabad', 'Gurugram'] as const;
export type Location = typeof LOCATIONS[number];

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: Role;
  status: UserStatus;
  avatar?: string;
  createdAt: string;
}

export type PropertyPurpose = 'BUY' | 'RENT';
export type PropertyType = 'FLAT' | 'HOUSE' | 'PLOT' | 'OFFICE' | 'SHOP' | 'COMMERCIAL';
export type PropertyCategory = 'RESIDENTIAL' | 'COMMERCIAL';

export interface Property {
  id: string;
  title: string;
  slug: string;
  purpose: PropertyPurpose;
  category: PropertyCategory;
  type: PropertyType;
  location: Location;
  locality: string;
  price: number;
  priceLabel: string; // e.g. "₹85 Lac", "₹25,000/mo"
  bedrooms?: number;
  bathrooms?: number;
  area: number; // sq ft
  furnished?: 'Furnished' | 'Semi-Furnished' | 'Unfurnished';
  constructionStatus?: 'READY_TO_MOVE' | 'UNDER_CONSTRUCTION' | 'NEW_LAUNCH';
  postedByType?: 'OWNER' | 'BUILDER' | 'DEALER';
  description: string;
  amenities: string[];
  images: string[];
  featured: boolean;
  verified: boolean;
  ownerName: string;
  ownerPhone: string;
  postedBy: string; // userId
  createdAt: string;
  status: 'AVAILABLE' | 'SOLD' | 'RENTED';
}

export interface InteriorService {
  id: string;
  title: string;
  category: string;
  priceRange: string;
  description: string;
  image: string;
  rating: number;
  reviews: number;
  provider: string;
  location: Location | 'All';
}

export interface HomeService {
  id: string;
  name: string;
  category: 'Plumber' | 'Electrician' | 'Car Driver' | 'Carpenter' | 'Painter' | 'AC Repair' | 'Cleaning' | 'Pest Control';
  description: string;
  price: number;
  priceLabel: string;
  image: string;
  rating: number;
  reviews: number;
  providerName: string;
  phone: string;
  location: Location | 'All';
  available: boolean;
}

export interface ServiceProvider {
  id: string;
  name: string;
  service: string;
  phone: string;
  email: string;
  location: Location;
  experience: string;
  description: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

export interface Material {
  id: string;
  name: string;
  category: 'Tiles' | 'Marble' | 'Doors' | 'Bathroom Fittings' | 'Paint' | 'Lighting' | 'Hardware';
  price: number;
  priceLabel: string;
  unit: string;
  description: string;
  image: string;
  brand: string;
  inStock: boolean;
  rating: number;
}

export interface HomeStay {
  id: string;
  title: string;
  type: 'Entire Home' | 'Private Room' | 'Villa' | 'Studio';
  location: Location;
  locality: string;
  pricePerNight: number;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  description: string;
  amenities: string[];
  images: string[];
  rating: number;
  reviews: number;
  hostName: string;
  featured: boolean;
}

export interface ShiftService {
  id: string;
  title: string;
  type: 'Home Shifting' | 'Office Shifting' | 'Vehicle Transport' | 'Local Delivery';
  description: string;
  priceLabel: string;
  image: string;
  features: string[];
  rating: number;
  reviews: number;
}

export interface SafetyProduct {
  id: string;
  name: string;
  category: 'Fire Safety' | 'CCTV & Security' | 'Door Locks' | 'Alarms' | 'Safety Gear';
  price: number;
  priceLabel: string;
  description: string;
  image: string;
  brand: string;
  inStock: boolean;
  rating: number;
}

export interface Booking {
  id: string;
  type: 'service' | 'homestay' | 'interior' | 'shift';
  itemId: string;
  itemName: string;
  userId: string;
  userName: string;
  userPhone: string;
  location: Location;
  date: string;
  notes?: string;
  status: 'PENDING' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED';
  createdAt: string;
}

export interface Inquiry {
  id: string;
  propertyId: string;
  propertyTitle: string;
  userId: string;
  userName: string;
  userPhone: string;
  userEmail: string;
  message: string;
  createdAt: string;
  status: 'NEW' | 'CONTACTED' | 'CLOSED';
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userPhone: string;
  address: string;
  location: Location;
  items: { itemId: string; name: string; price: number; qty: number; image: string; type: 'material' | 'safety' }[];
  total: number;
  status: 'PLACED' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
  createdAt: string;
}

export interface ListingRequest {
  id: string;
  kind: 'property' | 'service' | 'interior' | 'material' | 'homestay';
  title: string;
  description: string;
  location: Location;
  price: string;
  contactName: string;
  contactPhone: string;
  userId: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: string;
}

export interface Visit {
  id: string;
  userId: string;
  userName: string;
  date: string; // YYYY-MM-DD
  createdAt: string;
}

export type PlanName = 'PLATINUM' | 'DIAMOND' | 'GOLD';

export interface Subscription {
  id: string;
  userId: string;
  userName: string;
  phone: string;
  plan: PlanName;
  service: string; // service category
  location: Location | 'All';
  active: boolean;
  createdAt: string;
}

export interface Lead {
  id: string;
  inquiryId: string;
  propertyId: string;
  propertyTitle: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  assignedToUserId: string;
  assignedToName: string;
  plan: PlanName;
  createdAt: string;
  status: 'NEW' | 'CONTACTED' | 'CLOSED';
}

