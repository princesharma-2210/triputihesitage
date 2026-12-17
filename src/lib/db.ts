import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';
import { User, Property, InteriorService, HomeService, ServiceProvider, Material, HomeStay, ShiftService, SafetyProduct, Booking, Inquiry, Order, ListingRequest, Visit, Subscription, Lead } from '@/types';

export interface DB {
  users: User[];
  properties: Property[];
  interiorServices: InteriorService[];
  homeServices: HomeService[];
  serviceProviders: ServiceProvider[];
  materials: Material[];
  homeStays: HomeStay[];
  shiftServices: ShiftService[];
  safetyProducts: SafetyProduct[];
  bookings: Booking[];
  inquiries: Inquiry[];
  orders: Order[];
  listingRequests: ListingRequest[];
  visits: Visit[];
  subscriptions: Subscription[];
  leads: Lead[];
}

import os from 'os';

const DATA_DIR = process.env.VERCEL ? path.join(os.tmpdir(), 'trupti-data') : path.join(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'store.json');

function seed(): DB {
  const hash = (p: string) => bcrypt.hashSync(p, 10);
  const now = new Date().toISOString();
  const users: User[] = [
    { id: 'u1', name: 'Super Admin', email: 'superadmin@trupti.com', phone: '9999000001', password: hash('super123'), role: 'SUPERADMIN', status: 'ACTIVE', createdAt: now },
    { id: 'u2', name: 'Admin User', email: 'admin@trupti.com', phone: '9999000002', password: hash('admin123'), role: 'ADMIN', status: 'ACTIVE', createdAt: now },
    { id: 'u3', name: 'Rahul Sharma', email: 'user@trupti.com', phone: '9999000003', password: hash('user123'), role: 'USER', status: 'ACTIVE', createdAt: now },
  ];

  const properties: Property[] = [
    { id: 'p1', title: 'Luxury 3 BHK Flat in Dwarka', slug: 'luxury-3bhk-flat-dwarka-delhi', purpose: 'BUY', category: 'RESIDENTIAL', type: 'FLAT', location: 'Delhi', locality: 'Dwarka Sector 12', price: 12500000, priceLabel: '₹1.25 Cr', bedrooms: 3, bathrooms: 2, area: 1650, furnished: 'Semi-Furnished', description: 'Spacious 3 BHK with park facing balcony, modular kitchen, covered parking and 24x7 security. Near metro station.', amenities: ['Lift', 'Parking', 'Power Backup', 'Park', 'Security', 'Gym'], images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80'], featured: true, verified: true, ownerName: 'Amit Verma', ownerPhone: '9811000001', postedBy: 'u2', createdAt: now, status: 'AVAILABLE' },
    { id: 'p2', title: 'Modern 2 BHK for Rent in Noida', slug: 'modern-2bhk-rent-noida-sector-62', purpose: 'RENT', category: 'RESIDENTIAL', type: 'FLAT', location: 'Noida', locality: 'Sector 62', price: 28000, priceLabel: '₹28,000/mo', bedrooms: 2, bathrooms: 2, area: 1150, furnished: 'Furnished', description: 'Fully furnished 2 BHK near IT park, ready to move. Includes AC, bed, wardrobe and modular kitchen.', amenities: ['Lift', 'Parking', 'Power Backup', 'Security', 'Club House'], images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80','https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200&q=80'], featured: true, verified: true, ownerName: 'Neha Gupta', ownerPhone: '9811000002', postedBy: 'u2', createdAt: now, status: 'AVAILABLE' },
    { id: 'p3', title: 'Independent House in Indirapuram', slug: 'independent-house-indirapuram-ghaziabad', purpose: 'BUY', category: 'RESIDENTIAL', type: 'HOUSE', location: 'Ghaziabad', locality: 'Indirapuram', price: 18500000, priceLabel: '₹1.85 Cr', bedrooms: 4, bathrooms: 3, area: 2400, furnished: 'Semi-Furnished', description: 'Beautiful independent house with terrace garden, servant room and ample parking. Peaceful neighbourhood.', amenities: ['Parking', 'Garden', 'Power Backup', 'Security'], images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80','https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80'], featured: true, verified: true, ownerName: 'Suresh Kumar', ownerPhone: '9811000003', postedBy: 'u2', createdAt: now, status: 'AVAILABLE' },
    { id: 'p4', title: 'Premium Plot in Greater Faridabad', slug: 'premium-plot-greater-faridabad', purpose: 'BUY', category: 'RESIDENTIAL', type: 'PLOT', location: 'Faridabad', locality: 'Sector 86', price: 6500000, priceLabel: '₹65 Lac', area: 1800, description: 'RERA approved residential plot in a gated township with wide roads, park and clubhouse facilities.', amenities: ['Gated Community', 'Park', 'Wide Road', 'RERA Approved'], images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&q=80','https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=1200&q=80'], featured: false, verified: true, ownerName: 'Rakesh Yadav', ownerPhone: '9811000004', postedBy: 'u2', createdAt: now, status: 'AVAILABLE' },
    { id: 'p5', title: 'Fully Furnished Office Space in Cyber City', slug: 'office-space-cyber-city-gurugram', purpose: 'RENT', category: 'COMMERCIAL', type: 'OFFICE', location: 'Gurugram', locality: 'Cyber City', price: 150000, priceLabel: '₹1.5 Lac/mo', area: 3200, furnished: 'Furnished', description: 'Grade A office space with 40 workstations, conference room, pantry and reception. Prime location.', amenities: ['Lift', 'Parking', 'Power Backup', 'Security', 'Cafeteria', 'AC'], images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80','https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80'], featured: true, verified: true, ownerName: 'CorpSpace Ltd', ownerPhone: '9811000005', postedBy: 'u2', createdAt: now, status: 'AVAILABLE' },
    { id: 'p6', title: '2 BHK Affordable Flat in Raj Nagar Extension', slug: '2bhk-flat-raj-nagar-extension-ghaziabad', purpose: 'BUY', category: 'RESIDENTIAL', type: 'FLAT', location: 'Ghaziabad', locality: 'Raj Nagar Extension', price: 4800000, priceLabel: '₹48 Lac', bedrooms: 2, bathrooms: 2, area: 1050, furnished: 'Unfurnished', description: 'Affordable 2 BHK in a well-connected society with schools, hospitals and market nearby.', amenities: ['Lift', 'Parking', 'Power Backup', 'Park'], images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200&q=80','https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80'], featured: false, verified: true, ownerName: 'Pooja Singh', ownerPhone: '9811000006', postedBy: 'u2', createdAt: now, status: 'AVAILABLE' },
    { id: 'p7', title: 'Commercial Shop in Sector 18 Noida', slug: 'commercial-shop-sector-18-noida', purpose: 'BUY', category: 'COMMERCIAL', type: 'SHOP', location: 'Noida', locality: 'Sector 18', price: 9500000, priceLabel: '₹95 Lac', area: 450, description: 'High-footfall retail shop in prime market area. Ideal for showroom, clinic or restaurant.', amenities: ['Parking', 'Power Backup', 'Main Road'], images: ['https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80','https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=1200&q=80'], featured: true, verified: true, ownerName: 'Vikas Jain', ownerPhone: '9811000007', postedBy: 'u2', createdAt: now, status: 'AVAILABLE' },
    { id: 'p8', title: '3 BHK Builder Floor in South Delhi', slug: '3bhk-builder-floor-saket-delhi', purpose: 'RENT', category: 'RESIDENTIAL', type: 'FLAT', location: 'Delhi', locality: 'Saket', price: 55000, priceLabel: '₹55,000/mo', bedrooms: 3, bathrooms: 3, area: 1800, furnished: 'Semi-Furnished', description: 'Premium builder floor with terrace access, modular kitchen and reserved parking in a posh locality.', amenities: ['Parking', 'Power Backup', 'Terrace', 'Security'], images: ['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80','https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1200&q=80'], featured: false, verified: true, ownerName: 'Manish Arora', ownerPhone: '9811000008', postedBy: 'u2', createdAt: now, status: 'AVAILABLE' },
    { id: 'p9', title: 'Luxury Villa in DLF Phase 2', slug: 'luxury-villa-dlf-phase-2-gurugram', purpose: 'BUY', category: 'RESIDENTIAL', type: 'HOUSE', location: 'Gurugram', locality: 'DLF Phase 2', price: 65000000, priceLabel: '₹6.5 Cr', bedrooms: 5, bathrooms: 5, area: 4500, furnished: 'Furnished', description: 'Ultra luxury villa with private pool, lawn, home theatre and smart home automation.', amenities: ['Pool', 'Garden', 'Parking', 'Security', 'Gym', 'Smart Home'], images: ['https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80','https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&q=80'], featured: true, verified: true, ownerName: 'Luxury Homes', ownerPhone: '9811000009', postedBy: 'u2', createdAt: now, status: 'AVAILABLE' },
    { id: 'p10', title: 'Office for Sale in Nehru Place', slug: 'office-sale-nehru-place-delhi', purpose: 'BUY', category: 'COMMERCIAL', type: 'OFFICE', location: 'Delhi', locality: 'Nehru Place', price: 22000000, priceLabel: '₹2.2 Cr', area: 1200, furnished: 'Semi-Furnished', description: 'Ready-to-move office space in Delhi\'s prime commercial hub. Excellent connectivity and parking.', amenities: ['Lift', 'Parking', 'Power Backup', 'Security'], images: ['https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200&q=80','https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=1200&q=80'], featured: false, verified: true, ownerName: 'Anil Mehta', ownerPhone: '9811000010', postedBy: 'u2', createdAt: now, status: 'AVAILABLE' },
  ];

  const interiorServices: InteriorService[] = [
    { id: 'i1', title: 'Turnkey Interior - Complete Home Package', category: 'Turnkey Interior', priceRange: '₹3.5L - ₹12L', description: 'End-to-end turnkey home interior with design, modular furniture, false ceiling, painting and execution.', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80', rating: 4.8, reviews: 126, provider: 'Trupti Interiors', location: 'All' },
    { id: 'i2', title: 'Modular Kitchen Design', category: 'Modular Kitchen', priceRange: '₹1.2L - ₹4.5L', description: 'Modern modular kitchens with premium hardware, soft-close fittings and smart storage.', image: 'https://images.unsplash.com/photo-1556911220-bffba0dcb6e7?w=1200&q=80', rating: 4.7, reviews: 98, provider: 'KitchenCraft', location: 'All' },
    { id: 'i3', title: 'Luxury Living Room Interior', category: 'Living Room Interior', priceRange: '₹1.5L - ₹6L', description: 'TV unit, wall panels, lighting, sofa layout and decor styling for a premium living room.', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80', rating: 4.9, reviews: 84, provider: 'Urban Nest', location: 'Delhi' },
    { id: 'i4', title: 'Commercial & Office Interior Setup', category: 'Commercial Interior', priceRange: '₹2L - ₹15L', description: 'Ergonomic office and commercial interiors, workstations, meeting rooms and branding walls.', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=80', rating: 4.6, reviews: 52, provider: 'WorkSpace Pro', location: 'Gurugram' },
    { id: 'i5', title: 'Custom Modular Wardrobe', category: 'Modular Wardrobe', priceRange: '₹45K - ₹2.5L', description: 'Sliding and hinged wardrobes with custom storage, mirrors, loft units and premium finishes.', image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200&q=80', rating: 4.7, reviews: 76, provider: 'WardrobeWorks', location: 'All' },
    { id: 'i6', title: 'Bedroom Interior Design', category: 'Bedroom Interior', priceRange: '₹80K - ₹4L', description: 'Complete bedroom makeover with bed back panel, wardrobe, side tables, lighting and soft furnishing.', image: 'https://images.unsplash.com/photo-1616593969747-4797dc75033e?w=1200&q=80', rating: 4.8, reviews: 65, provider: 'DreamSpace', location: 'Noida' },
    { id: 'i7', title: 'False Ceiling & Cove Lighting', category: 'False Ceiling', priceRange: '₹35K - ₹1.6L', description: 'Pop and gypsum false ceilings with cove lighting, profile lights and designer patterns.', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80', rating: 4.6, reviews: 58, provider: 'CeilingCraft', location: 'All' },
    { id: 'i8', title: 'Wall Panelling & Textures', category: 'Wall Panelling', priceRange: '₹25K - ₹1.2L', description: 'WPC louvers, PVC panels, wallpaper and textured paint for feature walls.', image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200&q=80', rating: 4.5, reviews: 44, provider: 'WallArt Studio', location: 'Delhi' },
    { id: 'i9', title: 'Customized Furniture', category: 'Customized Furniture', priceRange: '₹30K - ₹3L', description: 'Made-to-measure sofas, TV units, study tables, crockery units and storage furniture.', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1200&q=80', rating: 4.7, reviews: 69, provider: 'CraftMyHome', location: 'All' },
    { id: 'i10', title: 'Lighting & Electrical Design', category: 'Lighting & Electrical', priceRange: '₹15K - ₹1L', description: 'Complete home lighting plan, profile lights, decorative fixtures and safe electrical work.', image: 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=1200&q=80', rating: 4.6, reviews: 47, provider: 'BrightLine', location: 'Gurugram' },
    { id: 'i11', title: 'Flooring & Tiling Work', category: 'Flooring & Tiling', priceRange: '₹40K - ₹2.5L', description: 'Vitrified tiles, wooden flooring, marble work and skirting with neat finishing.', image: 'https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=1200&q=80', rating: 4.5, reviews: 39, provider: 'FloorPro', location: 'All' },
    { id: 'i12', title: 'Painting & Wallpaper', category: 'Painting & Wallpaper', priceRange: '₹18K - ₹1L', description: 'Interior/exterior painting, texture finishes and designer wallpaper installation.', image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1200&q=80', rating: 4.6, reviews: 55, provider: 'ColorCraft', location: 'Faridabad' },
  ];

  const homeServices: HomeService[] = [
    { id: 's1', name: 'Expert Plumber Service', category: 'Plumber', description: 'Leakage repair, tap fitting, pipe installation and bathroom plumbing.', price: 299, priceLabel: '₹299 onwards', image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=1200&q=80', rating: 4.6, reviews: 210, providerName: 'Ramesh Plumbing', phone: '9876500001', location: 'All', available: true },
    { id: 's2', name: 'Certified Electrician', category: 'Electrician', description: 'Wiring, fan/light installation, MCB repair and electrical troubleshooting.', price: 249, priceLabel: '₹249 onwards', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1200&q=80', rating: 4.7, reviews: 330, providerName: 'PowerFix', phone: '9876500002', location: 'All', available: true },
    { id: 's3', name: 'Professional Car Driver', category: 'Car Driver', description: 'Verified drivers for daily commute, outstation trips and hourly bookings.', price: 800, priceLabel: '₹800/day', image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80', rating: 4.5, reviews: 145, providerName: 'DriveSafe', phone: '9876500003', location: 'Delhi', available: true },
    { id: 's4', name: 'AC Repair & Service', category: 'AC Repair', description: 'AC servicing, gas refill, installation and cooling issue fixes.', price: 499, priceLabel: '₹499 onwards', image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1200&q=80', rating: 4.4, reviews: 178, providerName: 'CoolAir Experts', phone: '9876500004', location: 'Noida', available: true },
    { id: 's5', name: 'Home Deep Cleaning', category: 'Cleaning', description: 'Full home deep cleaning for kitchen, bathrooms, sofa and floors.', price: 1499, priceLabel: '₹1,499 onwards', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=1200&q=80', rating: 4.8, reviews: 260, providerName: 'SparkleClean', phone: '9876500005', location: 'Gurugram', available: true },
    { id: 's6', name: 'Carpenter & Furniture Repair', category: 'Carpenter', description: 'Furniture assembly, door repair, bed fitting and custom woodwork.', price: 399, priceLabel: '₹399 onwards', image: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?w=1200&q=80', rating: 4.5, reviews: 190, providerName: 'WoodWorks', phone: '9876500006', location: 'All', available: true },
  ];

  const serviceProviders: ServiceProvider[] = [
    { id: 'sp1', name: 'Amit Electric Works', service: 'Electrician', phone: '9899000011', email: 'amit@electric.com', location: 'Delhi', experience: '8 years', description: 'Residential and commercial electrical work.', status: 'APPROVED', createdAt: now },
  ];

  const materials: Material[] = [
    { id: 'm1', name: 'Premium Vitrified Floor Tiles', category: 'Tiles', price: 65, priceLabel: '₹65/sq.ft', unit: 'sq.ft', description: '600x600mm glossy vitrified tiles, stain resistant and durable.', image: 'https://images.unsplash.com/photo-1615529182904-14819c35db37?w=1200&q=80', brand: 'Kajaria', inStock: true, rating: 4.6 },
    { id: 'm2', name: 'Italian Marble Slab', category: 'Marble', price: 450, priceLabel: '₹450/sq.ft', unit: 'sq.ft', description: 'Premium Italian marble with elegant natural veins for flooring and countertops.', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&q=80', brand: 'StoneCraft', inStock: true, rating: 4.8 },
    { id: 'm3', name: 'Teak Wood Main Door', category: 'Doors', price: 18500, priceLabel: '₹18,500', unit: 'piece', description: 'Solid teak wood door with premium polish and durable frame.', image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=1200&q=80', brand: 'DoorKing', inStock: true, rating: 4.5 },
    { id: 'm4', name: 'Premium Bathroom Fitting Set', category: 'Bathroom Fittings', price: 12999, priceLabel: '₹12,999', unit: 'set', description: 'Complete fitting set with mixer, shower, taps and accessories.', image: 'https://images.unsplash.com/photo-1620626011761-996317b8d101?w=1200&q=80', brand: 'Jaquar', inStock: true, rating: 4.7 },
    { id: 'm5', name: 'Interior Emulsion Paint (20L)', category: 'Paint', price: 4200, priceLabel: '₹4,200', unit: 'bucket', description: 'Washable premium interior emulsion with smooth finish.', image: 'https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=1200&q=80', brand: 'Asian Paints', inStock: true, rating: 4.6 },
  ];

  const homeStays: HomeStay[] = [
    { id: 'h1', title: 'Cozy Studio near Connaught Place', type: 'Studio', location: 'Delhi', locality: 'Connaught Place', pricePerNight: 2200, guests: 2, bedrooms: 1, bathrooms: 1, description: 'Comfortable studio with WiFi, AC and kitchen. Perfect for business travelers.', amenities: ['WiFi', 'AC', 'Kitchen', 'TV'], images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80'], rating: 4.7, reviews: 88, hostName: 'Priya', featured: true },
    { id: 'h2', title: 'Modern 2BHK Stay in Noida', type: 'Entire Home', location: 'Noida', locality: 'Sector 137', pricePerNight: 3500, guests: 4, bedrooms: 2, bathrooms: 2, description: 'Spacious apartment with balcony, parking and self check-in.', amenities: ['WiFi', 'AC', 'Kitchen', 'Parking', 'Self Check-in'], images: ['https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=1200&q=80'], rating: 4.8, reviews: 64, hostName: 'Karan', featured: true },
    { id: 'h3', title: 'Luxury Villa Stay in Gurugram', type: 'Villa', location: 'Gurugram', locality: 'Golf Course Road', pricePerNight: 9500, guests: 8, bedrooms: 4, bathrooms: 4, description: 'Premium villa with private lawn, pool access and caretaker.', amenities: ['WiFi', 'AC', 'Pool', 'Parking', 'Kitchen', 'Garden'], images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80'], rating: 4.9, reviews: 41, hostName: 'Trupti Homes', featured: true },
  ];

  const shiftServices: ShiftService[] = [
    { id: 't1', title: 'Home Shifting Service', type: 'Home Shifting', description: 'Safe packing, loading, transport and unpacking for 1BHK to 4BHK homes.', priceLabel: 'Starting ₹3,999', image: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?w=1200&q=80', features: ['Packing', 'Loading', 'Insurance', 'Tracking'], rating: 4.7, reviews: 156 },
    { id: 't2', title: 'Office Relocation', type: 'Office Shifting', description: 'Professional office shifting with minimal downtime and secure handling.', priceLabel: 'Starting ₹9,999', image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?w=1200&q=80', features: ['IT Equipment Handling', 'Weekend Move', 'Insurance', 'Dedicated Manager'], rating: 4.6, reviews: 73 },
    { id: 't3', title: 'Vehicle Transport', type: 'Vehicle Transport', description: 'Door-to-door car and bike transport with insured carriers.', priceLabel: 'Starting ₹2,999', image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=1200&q=80', features: ['Door Pickup', 'Insurance', 'GPS Tracking'], rating: 4.5, reviews: 91 },
  ];

  const safetyProducts: SafetyProduct[] = [
    { id: 'sf1', name: 'ABC Fire Extinguisher (4kg)', category: 'Fire Safety', price: 2499, priceLabel: '₹2,499', description: 'ISI marked multipurpose fire extinguisher for home and office.', image: 'https://images.unsplash.com/photo-1766847360490-732f04a8fdf8?w=1200&q=80', brand: 'SafeFire', inStock: true, rating: 4.7 },
    { id: 'sf2', name: 'Smart WiFi CCTV Camera', category: 'CCTV & Security', price: 3299, priceLabel: '₹3,299', description: '1080p night vision camera with mobile app and two-way audio.', image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=1200&q=80', brand: 'SecureCam', inStock: true, rating: 4.6 },
    { id: 'sf3', name: 'Smart Door Lock', category: 'Door Locks', price: 8999, priceLabel: '₹8,999', description: 'Fingerprint, PIN and app based smart lock for main doors.', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80', brand: 'Yale', inStock: true, rating: 4.5 },
    { id: 'sf4', name: 'Smoke & Gas Leak Alarm', category: 'Alarms', price: 1899, priceLabel: '₹1,899', description: 'Early warning alarm for smoke and LPG leakage with loud siren.', image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=1200&q=80', brand: 'AlertPro', inStock: true, rating: 4.4 },
  ];

  const subscriptions: Subscription[] = [
    { id:'sub1', userId:'u2', userName:'Admin User', phone:'9999000002', plan:'PLATINUM', service:'Residential Property', location:'All', active:true, createdAt: now },
    { id:'sub2', userId:'u3', userName:'Rahul Sharma', phone:'9999000003', plan:'GOLD', service:'Residential Property', location:'Delhi', active:true, createdAt: now },
  ];
  const ensureProp = (p: Property): Property => ({
    ...p,
    constructionStatus: p.constructionStatus || 'READY_TO_MOVE',
    postedByType: p.postedByType || (/builder|corp|realty|infra|homes/i.test(p.ownerName) ? 'BUILDER' : 'OWNER'),
  });
  return { users, properties: properties.map(ensureProp), interiorServices, homeServices, serviceProviders, materials, homeStays, shiftServices, safetyProducts, bookings: [], inquiries: [], orders: [], listingRequests: [], visits: [], subscriptions, leads: [] };
}

function readDB(): DB {
  try {
    if (fs.existsSync(DB_PATH)) {
      const raw = fs.readFileSync(DB_PATH, 'utf-8');
      const db = JSON.parse(raw) as DB;
      if (!db.visits) db.visits = [];
      if (!db.listingRequests) db.listingRequests = [];
      if (!db.subscriptions) db.subscriptions = [];
      if (!db.leads) db.leads = [];
      // migration: default construction status & posted-by type on properties
      db.properties = (db.properties || []).map(p => ({
        ...p,
        constructionStatus: p.constructionStatus || 'READY_TO_MOVE',
        postedByType: p.postedByType || (/builder|corp|realty|infra|homes/i.test(p.ownerName || '') ? 'BUILDER' : 'OWNER'),
      }));
      // migration: sync seed interior services (all 12 subtypes) + keep user-added ones
      const seedInteriors = seed().interiorServices;
      const seedIds = new Set(seedInteriors.map(i => i.id));
      const extras = (db.interiorServices || []).filter(i => !seedIds.has(i.id));
      db.interiorServices = [...seedInteriors, ...extras];
      // migration: seed demo subscriptions/leads if empty
      if (!db.subscriptions.length) {
        const s = seed();
        db.subscriptions = s.subscriptions;
      }
      if (!db.leads) db.leads = [];
      return db;
    }
  } catch {}
  const initial = seed();
  writeDB(initial);
  return initial;
}

function writeDB(db: DB) {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
  } catch (e) {
    console.error('DB write error', e);
  }
}

let memoryDB: DB | null = null;

export function getDB(): DB {
  if (process.env.VERCEL) {
    if (!memoryDB) memoryDB = seed();
    // try read from /tmp
    try {
      if (fs.existsSync(DB_PATH)) return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
    } catch {}
    return memoryDB;
  }
  return readDB();
}

export function saveDB(db: DB) {
  if (process.env.VERCEL) {
    memoryDB = db;
    try { if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true }); fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2)); } catch {}
    return;
  }
  writeDB(db);
}

export function resetDB() {
  const db = seed();
  saveDB(db);
  return db;
}
