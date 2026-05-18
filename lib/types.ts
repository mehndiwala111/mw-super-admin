export type AdminRole = "super_admin" | "sub_admin";

export type ArtistStatus = "pending" | "active" | "suspended" | "rejected";
export type ModerationStatus = "pending" | "approved" | "rejected";
export type ReportStatus = "open" | "resolved" | "dismissed";
export type RefundStatus = "pending" | "completed" | "rejected";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
}

export interface ServiceOffering {
  name: string;
  minPrice: number;
  maxPrice: number;
}

export interface PortfolioImage {
  id: string;
  url: string;
  category: string;
  status: ModerationStatus;
}

export interface Artist {
  id: string;
  uniqueId?: string;
  name: string;
  brandName: string;
  city: string;
  locality: string;
  phone: string;
  whatsapp: string;
  languages: string[];
  yearsExperience: number;
  teamSize: number;
  services: ServiceOffering[];
  portfolio: PortfolioImage[];
  bio: string;
  registrationDate: string;
  status: ArtistStatus;
  plan: "Free" | "Starter" | "Professional" | "Premium";
  leadsUsed: number;
  walletBalance: number;
  /** Average rating for admin assignment UI (optional mock) */
  rating?: number;
  verified: boolean;
  recommended: boolean;
  suspensionReason?: string;
  suspendedAt?: string;
  suspendedBy?: string;
}

export interface FakeLeadReport {
  id: string;
  date: string;
  artistId: string;
  artistName: string;
  clientName: string;
  clientCity: string;
  occasion: string;
  reason: "Duplicate Lead" | "Out of Service Area" | "Other";
  reasonText?: string;
  status: ReportStatus;
  resolvedBy?: string;
  resolution?: string;
}

export interface Lead {
  id: string;
  artistId: string;
  clientName: string;
  city: string;
  occasion: string;
  date: string;
  status: string;
}

/** Platform enquiry from "Send Enquiry to MehndiWalaa" — assigned manually by admin */
export interface DirectLead {
  id: string;
  clientName: string;
  phone: string;
  city: string;
  locality?: string;
  occasion: string;
  budgetMin?: number;
  budgetMax?: number;
  preferredDate?: string;
  notes?: string;
  status: "unassigned" | "assigned" | "closed";
  assignedArtistId?: string;
  assignedArtistName?: string;
  assignedAt?: string;
  /** Admin note passed to artist on assignment */
  artistNote?: string;
  /** When reassigned, last artist who had the lead */
  previousArtistName?: string;
  previousAssignedAt?: string;
  /** If assigned and false, UI may show "no response" after SLA (see `hoursNoResponse`) */
  artistAcknowledged?: boolean;
  /** Mock/demo: hours since assignment without artist response (triggers reassign UI) */
  hoursNoResponse?: number;
  createdAt: string;
  closedNote?: string;
}

export interface AssignmentLogEntry {
  id: string;
  leadId: string;
  artistName: string;
  city: string;
  assignedBy: string;
  assignedAt: string;
  method: string;
}

export interface Booking {
  id: string;
  artistId: string;
  clientName: string;
  amount: number;
  date: string;
  status: string;
}

export interface Refund {
  id: string;
  artistId: string;
  artistName: string;
  leadId: string;
  amount: number;
  reason: string;
  requestedDate: string;
  status: RefundStatus;
  actionedBy?: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  leadsPerMonth: string;
  price: number;
  freePeriod?: string;
  status: "active" | "inactive";
}

export interface FestivalAlert {
  id: string;
  festivalName: string;
  festivalDate: string;
  sendDate: string;
  daysBefore: number;
  target: "artists" | "users" | "both";
  artistMessage: string;
  userMessage: string;
  status: "draft" | "scheduled" | "sent";
}

export interface SubAdmin {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: "active" | "inactive";
  createdDate: string;
  lastLogin: string;
}

export interface ContentImage {
  id: string;
  artistId: string;
  artistName: string;
  url: string;
  uploadDate: string;
  category: string;
  priceMin: number;
  priceMax: number;
  status: ModerationStatus;
  city: string;
}

export interface ContentVideo {
  id: string;
  artistId: string;
  artistName: string;
  youtubeUrl: string;
  videoId: string;
  submittedDate: string;
  status: ModerationStatus;
}

export interface ActivityItem {
  id: string;
  type: string;
  message: string;
  adminName: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export interface CityTier {
  id: string;
  tier: string;
  leadCost: number;
}

export interface RefundPolicyRule {
  id: string;
  condition: "more_than" | "less_than";
  hours: number;
  refundType: "full" | "half" | "none" | "custom";
  customPercent?: number;
}

export interface DashboardCardConfig {
  leadReceived: boolean;
  bookingsConfirmed: boolean;
  bookingComplete: boolean;
  bookingCancel: boolean;
  phoneViews: boolean;
  walletBalance: boolean;
  totalEarnings: boolean;
}
