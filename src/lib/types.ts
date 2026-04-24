export type PetType = 'dog' | 'cat' | 'other';
export type Gender = 'male' | 'female';
export type AdoptionStatus = 'available' | 'pending' | 'adopted';
export type CrowdfundingStatus = 'active' | 'completed' | 'cancelled';
export type PaymentStatus = 'pending' | 'success' | 'failed' | 'refunded';
export type TrackingStatus = 
  | 'published' 
  | 'reviewing' 
  | 'approved' 
  | 'in_progress' 
  | 'completed' 
  | 'cancelled';

export interface Pet {
  id: string;
  name: string;
  type: PetType;
  breed: string;
  gender: Gender;
  age: string;
  description: string;
  images: string[];
  status: AdoptionStatus;
  featured: boolean;
  rescueStation: string;
  createdAt: string;
  location: string;
  vaccinated: boolean;
  sterilized: boolean;
  dewormed: boolean;
}

export interface CrowdfundingProject {
  id: string;
  title: string;
  description: string;
  goalAmount: number;
  currentAmount: number;
  backers: number;
  images: string[];
  status: CrowdfundingStatus;
  deadline: string;
  createdAt: string;
  organizer: string;
  category: string;
  updates: CrowdfundingUpdate[];
}

export interface CrowdfundingUpdate {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  images?: string[];
}

export interface Donation {
  id: string;
  projectId: string;
  amount: number;
  donorName: string;
  donorEmail: string;
  message?: string;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  createdAt: string;
  anonymous: boolean;
}

export interface AdoptionApplication {
  id: string;
  petId: string;
  petName: string;
  applicantName: string;
  applicantPhone: string;
  applicantEmail: string;
  address: string;
  reason: string;
  experience: string;
  status: 'pending' | 'reviewing' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface TrackingItem {
  id: string;
  type: 'adoption' | 'crowdfunding';
  title: string;
  status: TrackingStatus;
  currentStep: number;
  totalSteps: number;
  steps: TrackingStep[];
  createdAt: string;
  updatedAt: string;
  relatedId: string;
}

export interface TrackingStep {
  id: string;
  title: string;
  description: string;
  status: 'pending' | 'active' | 'completed';
  date?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  phone?: string;
  address?: string;
  createdAt: string;
  role: 'user' | 'admin' | 'rescue';
}

export interface RescueStation {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  description: string;
  image: string;
  verified: boolean;
  petCount: number;
  rating: number;
}
