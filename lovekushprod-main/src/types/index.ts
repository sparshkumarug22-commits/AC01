import { Timestamp } from "firebase/firestore";

export interface Project {
  id: string;
  title: string;
  category: "brand" | "music" | "social" | "commercial" | "documentary";
  description: string;
  client: string;
  year: number;
  videoUrl?: string;
  thumbnailUrl: string;
  tags: string[];
  featured: boolean;
  order: number;
  createdAt: Timestamp;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
  avatarUrl?: string;
  order: number;
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number | null;
  period: string;
  description: string;
  features: string[];
  featured: boolean;
  stripePriceId: string;
  active: boolean;
}

export interface ContactLead {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  status: "new" | "read" | "replied";
  createdAt: Timestamp;
}

export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  role: "user" | "admin";
  avatarUrl?: string;
  bio?: string;
  stripeCustomerId?: string;
  subscriptionId?: string;
  subscriptionStatus?: "active" | "canceled" | "past_due" | null;
  currentPlan?: string;
  savedProjects: string[];
  createdAt: Timestamp;
}

export interface Subscription {
  id: string;
  userId: string;
  stripeSubscriptionId: string;
  stripePriceId: string;
  plan: string;
  status: string;
  currentPeriodEnd: Timestamp;
  createdAt: Timestamp;
}
