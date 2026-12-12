"use client";

import { useState } from "react";
import { buildDays, type BookingDay } from "./availability";

/** Bookable days, computed once in the browser from the visitor's local date. */
export function useBookingDays(): BookingDay[] {
  const [days] = useState(() => buildDays(new Date()));
  return days;
}
