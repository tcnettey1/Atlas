export type CategoryType = 
  | 'all'
  | 'ecommerce'
  | 'food'
  | 'groceries'
  | 'secondhand'
  | 'rentals'
  | 'gifts'
  | 'comparison'
  | 'map';

export interface FoodReview {
  id: string;
  reviewerName: string;
  reviewerAvatar?: string;
  rating: number;
  date: string;
  comment: string;
  foodOrdered: string;
  verifiedStudent: boolean;
  dishPhoto?: string;
}

export interface FoodVendorLocation {
  id: string;
  name: string;
  scale: 'small' | 'medium' | 'big'; // Small Scale (Street/Joint/Night Market), Medium Scale (Campus Canteen/Eatery), Big Scale (Restaurant/Cafeteria)
  scaleLabel: string;
  category: string; // e.g. "Local Ghanaian & Waakye", "Fried Rice & Shawarma", "Conti Canteen Special", "Fast Food & Burgers"
  rating: number;
  reviewCount: number;
  distanceKm: number;
  walkingMinutes: number;
  deliveryTime: string;
  lat: number;
  lng: number;
  address: string;
  universityIds: string[];
  image: string;
  priceRangeUSD: string; // e.g. "$1.50 - $4.00"
  isOpen: boolean;
  openingHours: string;
  popularDishes: {
    name: string;
    priceUsd: number;
    rating: number;
    image: string;
  }[];
  reviews: FoodReview[];
  phone?: string;
  description: string;
  tags: string[];
}

export interface StudentVerificationState {
  isVerifiedStudent: boolean;
  studentMonthsActive: number; // 1, 2, 3, etc.
  studentIdNumber?: string;
  studentEmail?: string;
  verificationDate?: string;
}

export interface University {
  id: string;
  name: string;
  location: string;
  country: string;
  currency: string;
  symbol: string;
  flag: string;
  activeStudents: number;
  rateVsUSD?: number;
  region?: 'Africa' | 'Americas' | 'Europe' | 'Asia-Pacific' | 'Middle East';
  isGhanaTop10?: boolean;
  localHubName?: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: 'electronics' | 'food' | 'groceries' | 'books' | 'rentals' | 'lifestyle';
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  image: string;
  logo: string;
  verified: boolean;
  universityIds: string[];
  location: string;
  studentDiscountPercent?: number;
}

export interface Product {
  id: string;
  vendorId: string;
  vendorName: string;
  title: string;
  description: string;
  category: CategoryType;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewsCount: number;
  image: string;
  tags: string[];
  inStock: boolean;
  condition: 'new' | 'like_new' | 'good' | 'rental_daily' | 'rental_weekly';
  isStudentDiscount: boolean;
  discountPercent?: number;
  location?: string;
  rentalPeriod?: 'day' | 'week';
}

export interface PriceComparisonVendor {
  vendorId: string;
  vendorName: string;
  price: number;
  rating: number;
  deliveryTime: string;
  studentDiscount: number;
  inStock: boolean;
  isBestValue?: boolean;
}

export interface PriceComparisonItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  specs: string[];
  vendors: PriceComparisonVendor[];
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  rentalDays?: number;
  deliveryOption?: 'doorstep' | 'express_courier' | 'dorm_locker' | 'campus_pickup';
  giftDetails?: {
    recipientName: string;
    note: string;
    giftWrap: boolean;
  };
}

export interface SecondHandListing {
  id: string;
  title: string;
  category: string;
  price: number;
  listingType: 'sell' | 'rent';
  rentalPeriod?: 'day' | 'week';
  sellerName: string;
  sellerAvatar: string;
  universityId: string;
  condition: string;
  image: string;
  description: string;
  createdAt: string;
}

export interface FoodItem {
  id: string;
  vendorId: string;
  vendorName: string;
  name: string;
  description: string;
  price: number;
  image: string;
  rating: number;
  dietaryTags: string[];
  prepTime: string;
  isPopular: boolean;
  calories?: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalAmount: number;
  currencySymbol: string;
  currencyCode: string;
  universityName: string;
  deliveryAddress: string;
  deliveryMethod: string;
  status: 'placed' | 'preparing' | 'in_transit' | 'delivered';
  estimatedDelivery: string;
  createdAt: string;
  giftNote?: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  recommendedProducts?: Product[];
  comparisonCard?: {
    productTitle: string;
    bestVendor: string;
    bestPrice: number;
    savings: number;
    summary: string;
  };
}
