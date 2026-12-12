"use client";

import { createContext, useContext, type ReactNode } from "react";
import { useTreatmentController, type TreatmentController } from "./useTreatmentController";
import { useBookingController, type BookingController } from "./useBookingController";

type NovaContext = { treatment: TreatmentController; booking: BookingController };

const Ctx = createContext<NovaContext | null>(null);

/** Shares the treatment explorer and booking state between views and the 3D scene. */
export function NovaProvider({ children }: { children: ReactNode }) {
  const treatment = useTreatmentController();
  const booking = useBookingController();
  return <Ctx value={{ treatment, booking }}>{children}</Ctx>;
}

export function useNova(): NovaContext {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useNova must be used inside <NovaProvider>");
  return ctx;
}
