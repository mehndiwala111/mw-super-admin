import type { FestivalAlert } from "../types";

export const initialFestivalAlerts: FestivalAlert[] = [
  {
    id: "alert-1",
    festivalName: "Karva Chauth",
    festivalDate: "2026-10-28",
    sendDate: "2026-10-13",
    daysBefore: 15,
    target: "both",
    artistMessage:
      "15 din mein Karva Chauth hai — boost your profile aur urgent bookings on karo!",
    userMessage:
      "Karva Chauth ke liye artists jaldi book ho rahe hain — abhi shortlist karo",
    status: "scheduled",
  },
  {
    id: "alert-2",
    festivalName: "Diwali",
    festivalDate: "2026-11-08",
    sendDate: "2026-10-24",
    daysBefore: 15,
    target: "both",
    artistMessage:
      "Diwali season is here! Update your portfolio with festive designs.",
    userMessage: "Book your Diwali mehndi artist before slots fill up!",
    status: "draft",
  },
  {
    id: "alert-3",
    festivalName: "Teej",
    festivalDate: "2026-08-26",
    sendDate: "2026-08-11",
    daysBefore: 15,
    target: "artists",
    artistMessage: "Teej bookings are peaking — enable instant lead alerts.",
    userMessage: "",
    status: "sent",
  },
  {
    id: "alert-4",
    festivalName: "Wedding Season",
    festivalDate: "2026-12-01",
    sendDate: "2026-11-01",
    daysBefore: 30,
    target: "both",
    artistMessage: "Wedding season starts soon — premium bridal slots filling fast!",
    userMessage: "Plan your wedding mehndi 2 months in advance for best artists.",
    status: "scheduled",
  },
];
