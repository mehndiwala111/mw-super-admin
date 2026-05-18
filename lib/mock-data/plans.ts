import type { SubscriptionPlan, CityTier } from "../types";

export const initialPlans: SubscriptionPlan[] = [
  {
    id: "plan-free",
    name: "Free (New Artists)",
    leadsPerMonth: "5",
    price: 0,
    freePeriod: "1st month only",
    status: "active",
  },
  {
    id: "plan-starter",
    name: "Starter",
    leadsPerMonth: "20",
    price: 999,
    status: "active",
  },
  {
    id: "plan-pro",
    name: "Professional",
    leadsPerMonth: "50",
    price: 2499,
    status: "active",
  },
  {
    id: "plan-premium",
    name: "Premium",
    leadsPerMonth: "Unlimited",
    price: 4999,
    status: "active",
  },
];

export const initialCityTiers: CityTier[] = [
  { id: "t1", tier: "Tier 1 (Metro)", leadCost: 300 },
  { id: "t2", tier: "Tier 2 (Large City)", leadCost: 200 },
  { id: "t3", tier: "Tier 3 (Small City)", leadCost: 150 },
];
