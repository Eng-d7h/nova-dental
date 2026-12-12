"use client";

import { useCallback, useMemo, useReducer } from "react";
import type { BookingOptionId, DoctorId } from "@/models/types";

export type BookingStep = 1 | 2 | 3 | 4;
export type DoctorChoice = DoctorId | "any";

type State = {
  step: BookingStep;
  treatment: BookingOptionId | null;
  doctor: DoctorChoice;
  day: number;
  time: string | null;
  name: string;
  phone: string;
  errors: { name?: string; phone?: string };
};

type Action =
  | { type: "treatment"; id: BookingOptionId }
  | { type: "doctor"; id: DoctorChoice }
  | { type: "day"; index: number; keepTime: boolean }
  | { type: "time"; time: string }
  | { type: "field"; field: "name" | "phone"; value: string }
  | { type: "go"; step: BookingStep }
  | { type: "errors"; errors: State["errors"] }
  | { type: "preset"; treatment?: BookingOptionId; doctor?: DoctorChoice }
  | { type: "reset" };

const initial: State = { step: 1, treatment: null, doctor: "any", day: 0, time: null, name: "", phone: "", errors: {} };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "treatment":
      return { ...state, treatment: action.id, step: 2 };
    case "doctor":
      return { ...state, doctor: action.id };
    case "day":
      return { ...state, day: action.index, time: action.keepTime ? state.time : null };
    case "time":
      return { ...state, time: action.time };
    case "field":
      return { ...state, [action.field]: action.value, errors: { ...state.errors, [action.field]: undefined } };
    case "go":
      return { ...state, step: action.step };
    case "errors":
      return { ...state, errors: action.errors };
    case "preset": {
      const treatment = action.treatment ?? state.treatment;
      return { ...state, treatment, doctor: action.doctor ?? state.doctor, step: treatment ? 2 : 1 };
    }
    case "reset":
      return initial;
  }
}

export function validateDetails(name: string, phone: string): State["errors"] {
  return {
    name: name.trim().length < 2 ? "Please enter your name" : undefined,
    phone: phone.replace(/\D/g, "").length < 7 ? "Please enter a valid phone number" : undefined,
  };
}

export function useBookingController() {
  const [state, dispatch] = useReducer(reducer, initial);

  const chooseTreatment = useCallback((id: BookingOptionId) => dispatch({ type: "treatment", id }), []);
  const chooseDoctor = useCallback((id: DoctorChoice) => dispatch({ type: "doctor", id }), []);
  const chooseDay = useCallback((index: number, keepTime: boolean) => dispatch({ type: "day", index, keepTime }), []);
  const chooseTime = useCallback((time: string) => dispatch({ type: "time", time }), []);
  const setField = useCallback((field: "name" | "phone", value: string) => dispatch({ type: "field", field, value }), []);
  const goTo = useCallback((step: BookingStep) => dispatch({ type: "go", step }), []);
  const preset = useCallback((p: { treatment?: BookingOptionId; doctor?: DoctorChoice }) => dispatch({ type: "preset", ...p }), []);
  const reset = useCallback(() => dispatch({ type: "reset" }), []);

  /** Returns true when the request is valid and moves to the confirmation step. */
  const submit = useCallback(() => {
    const errors = validateDetails(state.name, state.phone);
    if (errors.name || errors.phone) {
      dispatch({ type: "errors", errors });
      return false;
    }
    dispatch({ type: "go", step: 4 });
    return true;
  }, [state.name, state.phone]);

  return useMemo(
    () => ({ state, chooseTreatment, chooseDoctor, chooseDay, chooseTime, setField, goTo, preset, reset, submit }),
    [state, chooseTreatment, chooseDoctor, chooseDay, chooseTime, setField, goTo, preset, reset, submit],
  );
}

export type BookingController = ReturnType<typeof useBookingController>;
