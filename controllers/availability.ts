import { clinic } from "@/models/clinic";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export type BookingDay = { date: Date; weekday: string; day: number; month: string; label: string };

/** The next open days after `from`, skipping days the clinic is closed. */
export function buildDays(from: Date, count = clinic.bookableDays): BookingDay[] {
  const days: BookingDay[] = [];
  const d = new Date(from);
  d.setHours(12, 0, 0, 0);
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (!clinic.openingHours[d.getDay()]) continue;
    const date = new Date(d);
    const weekday = WEEKDAYS[date.getDay()];
    const month = MONTHS[date.getMonth()];
    days.push({ date, weekday, day: date.getDate(), month, label: `${weekday} ${date.getDate()} ${month}` });
  }
  return days;
}

const pad = (n: number) => String(n).padStart(2, "0");
const toTime = (m: number) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;

/** All appointment start times on a given day. */
export function slotsFor(day: BookingDay): string[] {
  const hours = clinic.openingHours[day.date.getDay()];
  if (!hours) return [];
  const slots: string[] = [];
  for (let m = hours[0]; m < hours[1]; m += clinic.slotMinutes) slots.push(toTime(m));
  return slots;
}

/** Sample availability: a stable pattern of taken slots so the demo looks realistic. */
export function isTaken(day: BookingDay, slotIndex: number): boolean {
  const seed = day.date.getDate() * 7 + slotIndex * 13 + day.date.getMonth();
  return seed % 5 === 0 || (day.date.getDay() + slotIndex) % 7 === 3;
}
