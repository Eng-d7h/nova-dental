import type { BookingOption } from "./types";

/** Sample clinic details for the concept site. */
export const clinic = {
  name: "Nova Dental",
  address: ["12 Harbour Lane", "Old Town"],
  hours: ["Mon–Fri 09:00–18:00", "Sat 10:00–15:00"],
  phone: "+1 555 0142",
  email: "hello@novadental.example",
  /** Opening minutes per weekday, Sunday = 0. Null means closed. */
  openingHours: [null, [540, 1080], [540, 1080], [540, 1080], [540, 1080], [540, 1080], [600, 900]] as const,
  slotMinutes: 30,
  bookableDays: 14,
};

export const bookingOptions: BookingOption[] = [
  { id: "check", name: "Check-up", duration: "30 min" },
  { id: "filling", name: "Filling", duration: "30–60 min" },
  { id: "root", name: "Root canal", duration: "60–90 min" },
  { id: "implant", name: "Implant", duration: "consultation" },
  { id: "crown", name: "Crown", duration: "about 1 hour" },
  { id: "white", name: "Whitening", duration: "about 1 hour" },
  { id: "unsure", name: "Not sure yet", duration: "we will advise" },
];
