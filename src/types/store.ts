export type MainCategory =
  | 'Clothing'
  | 'Footwear'
  | 'Equipment'
  | 'Protective Gear'
  | 'Accessories'
  | 'Team Kits';

export type AudienceType = 'Men' | 'Women' | 'Kids' | 'Unisex';

export type ProductVisualType =
  | 'cricket-bat'
  | 'cricket-helmet'
  | 'cricket-ball'
  | 'cricket-pads'
  | 'cricket-gloves'
  | 'cricket-stumps'
  | 'cricket-kitbag'
  | 'football-ball'
  | 'football-boots'
  | 'goalkeeper-gloves'
  | 'shin-guards'
  | 'agility-cones'
  | 'goal-net'
  | 'basketball-ball'
  | 'basketball-hoop'
  | 'basketball-shoes'
  | 'badminton-racket'
  | 'badminton-net'
  | 'shuttlecock'
  | 'tennis-racket'
  | 'tennis-ball'
  | 'volleyball-ball'
  | 'volleyball-net'
  | 'knee-pads'
  | 'arm-sleeves'
  | 'running-shoes'
  | 'court-shoes'
  | 'cycling-shoes'
  | 'golf-shoes'
  | 'boxing-shoes'
  | 'weightlifting-shoes'
  | 'hydration-bottle'
  | 'stopwatch'
  | 'speed-hurdles'
  | 'dumbbells'
  | 'kettlebell'
  | 'barbell-plates'
  | 'yoga-mat'
  | 'yoga-strap'
  | 'yoga-blocks'
  | 'resistance-bands'
  | 'gym-gloves'
  | 'lifting-belt'
  | 'wrist-wraps'
  | 'boxing-gloves'
  | 'punching-bag'
  | 'headguard'
  | 'hand-wraps'
  | 'martial-arts-gi'
  | 'martial-arts-belt'
  | 'chest-guard'
  | 'kick-shield'
  | 'hockey-stick'
  | 'hockey-ball'
  | 'table-tennis-bat'
  | 'table-tennis-balls'
  | 'table-tennis-table'
  | 'swim-goggles'
  | 'swimwear'
  | 'swim-fins'
  | 'swim-kickboard'
  | 'rugby-ball'
  | 'golf-club'
  | 'golf-bag'
  | 'golf-balls'
  | 'golf-glove'
  | 'cycling-helmet'
  | 'cycling-bib'
  | 'cycling-gloves'
  | 'jersey'
  | 'sleeveless-jersey'
  | 'shorts'
  | 'skirt'
  | 'tracksuit'
  | 'jacket'
  | 'compression-wear'
  | 'sports-bra'
  | 'leggings'
  | 'cap'
  | 'socks'
  | 'duffel-bag'
  | 'archery-bow'
  | 'archery-arrows'
  | 'archery-guard'
  | 'arrow-quiver'
  | 'skates'
  | 'baseball-bat'
  | 'baseball-glove'
  | 'baseball-helmet'
  | 'softball-ball'
  | 'handball-ball'
  | 'squash-racket'
  | 'squash-balls'
  | 'squash-eyewear'
  | 'wrestling-singlet'
  | 'racket-bag';

export interface ProductColor {
  name: string;
  hex: string;
  accentHex?: string;
}

export interface Product {
  id: number;
  sku: string;
  name: string;
  slug: string;
  sport: string;
  sportSlug: string;
  category: MainCategory;
  productType: MainCategory;
  subcategory: string;
  audience: AudienceType;
  ageGroup?: string;
  brand: string;
  price: number;
  mrp: number | null;
  discountPrice?: number;
  currency: 'INR';
  description: string;
  specs: Record<string, string>;
  sizes: string[];
  colors: ProductColor[];
  visualType: ProductVisualType;
  image: string;
  imageAlt: string;
  photoStatus?: 'verified-photo' | 'pending-photo';
  sourceStatus: 'verified' | 'estimated';
  isRuntimeDemo?: boolean;
  photoPreview?: string;
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured: boolean;
  isNewArrival?: boolean;
  tags: string[];
}

export interface SportCategory {
  id: string;
  slug: string;
  name: string;
  shortDesc: string;
  bannerTitle: string;
  bannerSubtitle: string;
  featured: boolean;
  accentHex: string;
  surfaceHex: string;
  heroPhoto?: string;
  photoStatus?: 'verified-photo' | 'pending-photo';
  subcategories: string[];
}

export interface CategoryTile {
  id: MainCategory;
  name: string;
  slug: string;
  description: string;
  itemCountLabel: string;
  visualType: ProductVisualType;
}

export interface CartItem {
  cartKey: string;
  productId: number;
  name: string;
  sport: string;
  sku: string;
  price: number;
  image: string;
  visualType: ProductVisualType;
  color: ProductColor;
  size: string;
  quantity: number;
}

export interface CustomPlayerRow {
  id: string;
  playerName: string;
  jerseyNumber: string;
  size: string;
  fit: 'Men' | 'Women' | 'Kids';
}

export interface CustomEnquiry {
  id: string;
  createdAt: string;
  status: 'New' | 'Quoted' | 'In Review' | 'Archived';
  sport: string;
  garmentType: string;
  sizingCategory: 'Men' | 'Women' | 'Kids' | 'Mixed Team';
  fabric: string;
  baseColor: string;
  accentColor: string;
  collarStyle: string;
  sleeveStyle: string;
  teamName: string;
  playerName: string;
  jerseyNumber: string;
  quantity: number;
  preferredDeliveryDate: string;
  contactName: string;
  contactEmail: string;
  contactPhone: string;
  requirements: string;
  players: CustomPlayerRow[];
  logoFileName?: string;
  referenceFileName?: string;
}

export interface BulkEnquiry {
  id: string;
  createdAt: string;
  status: 'New' | 'Quoted' | 'In Review' | 'Archived';
  organizationName: string;
  teamName: string;
  sport: string;
  productType: string;
  quantity: number;
  customizationNeeded: boolean;
  customizationDetails: string;
  contactPerson: string;
  phone: string;
  email: string;
  deliveryLocation: string;
  notes: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  sport: string;
  quote: string;
  outcome: string;
  rating: number;
}

export type TransactionMode = 'UPI' | 'Credit / Debit Card' | 'Net Banking' | 'Cash on Delivery';

export interface ShippingAddress {
  fullName: string;
  phone: string;
  email: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  estimatedDelivery: string;
  status: 'Order Confirmed' | 'Packed' | 'Shipped' | 'Delivered';
  items: CartItem[];
  address: ShippingAddress;
  transactionMode: TransactionMode;
  transactionDetail?: string;
  couponCode: string | null;
  subtotal: number;
  shippingFee: number;
  discountAmount: number;
  total: number;
}

