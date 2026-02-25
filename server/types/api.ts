export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  errors?: any;
}

export interface AuthResponse {
  user: {
    id: number;
    email: string;
    name: string;
    role: string;
    vendorId?: number | null;
  };
  token: string;
}

export interface VendorResponse {
  id: number;
  companyName: string;
  category: string;
  description?: string;
  phoneNumber?: string;
  whatsappNumber?: string;
  email: string;
  website?: string;
  instagram?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  minBudget?: string;
  maxBudget?: string;
  isVerified: boolean;
  isActive: boolean;
  logoUrl?: string;
  coverImageUrl?: string;
}

export interface ClientResponse {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  weddingDate?: string;
  eventName?: string;
  partnerName?: string;
  status: string;
  budget?: string;
  notes?: string;
  progress: number;
  checklist: any[];
}

export interface PackageResponse {
  id: number;
  name: string;
  description?: string;
  basePrice: string;
  currency: string;
  features: string[];
  tiers: any[];
  images: string[];
  isActive: boolean;
}

export interface PaymentResponse {
  id: number;
  amount: string;
  status: string;
  paymentDate?: string;
  dueDate?: string;
  description?: string;
  invoiceNumber?: string;
  clientId: number;
}

export interface ExpenseResponse {
  id: number;
  description: string;
  amount: string;
  category: string;
  date: string;
  notes?: string;
}

export interface AgendaResponse {
  id: number;
  title: string;
  description?: string;
  date: string;
  location?: string;
  isCompleted: boolean;
  clientId: number;
}

export interface VoucherResponse {
  id: number;
  code: string;
  discountType: string;
  discountValue: string;
  maxUsage?: number;
  usageCount: number;
  expiryDate?: string;
  isActive: boolean;
}

export interface AddonResponse {
  id: number;
  name: string;
  description?: string;
  price: string;
  packageId?: number;
  isActive: boolean;
}
