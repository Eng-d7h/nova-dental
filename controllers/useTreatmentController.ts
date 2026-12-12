"use client";

import { useCallback, useMemo, useState } from "react";
import { treatments } from "@/models/treatments";

export function useTreatmentController() {
  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);

  const treatment = treatments[index];
  const total = treatment.steps.length;

  const select = useCallback((i: number) => {
    setIndex(i);
    setStep(0);
  }, []);
  const next = useCallback(() => setStep((s) => (s + 1) % total), [total]);
  const prev = useCallback(() => setStep((s) => Math.max(0, s - 1)), []);

  return useMemo(
    () => ({ treatments, index, step, treatment, current: treatment.steps[step], total, select, next, prev }),
    [index, step, treatment, total, select, next, prev],
  );
}

export type TreatmentController = ReturnType<typeof useTreatmentController>;
