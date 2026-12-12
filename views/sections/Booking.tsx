"use client";

import { useEffect, useRef } from "react";
import { useNova } from "@/controllers/NovaProvider";
import { useBookingDays } from "@/controllers/useBookingDays";
import { bookingOptions } from "@/models/clinic";
import { doctors } from "@/models/doctors";
import BookingTop from "@/views/booking/BookingTop";
import StepTreatment from "@/views/booking/StepTreatment";
import StepTime from "@/views/booking/StepTime";
import StepDetails from "@/views/booking/StepDetails";
import BookingDone from "@/views/booking/BookingDone";

const titles = { 1: "What do you need?", 2: "When suits you?", 3: "Your details" } as const;

export default function Booking() {
  const { booking } = useNova();
  const { state: s } = booking;
  const days = useBookingDays();
  const card = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  /* Move focus to the new heading when the step changes (not on first load) */
  useEffect(() => {
    if (!moved.current) {
      moved.current = true;
      return;
    }
    card.current?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
  }, [s.step]);

  const option = bookingOptions.find((o) => o.id === s.treatment);
  const doctor = doctors.find((d) => d.id === s.doctor);
  const when = s.time ? `${days[s.day].label} at ${s.time}` : "";

  return (
    <section id="book" className="relative z-[2] flex min-h-svh items-center justify-center px-[max(6vw,20px)] pt-[100px] pb-12">
      <div ref={card} className="relative w-full max-w-[560px] rounded-[32px] border border-line bg-surface p-[clamp(24px,4vw,44px)] shadow-[0_30px_80px_rgb(29_37_35/0.08)]">
        {s.step === 4 && option ? (
          <BookingDone firstName={s.name.trim().split(" ")[0]} treatment={option.name} when={when} onDone={booking.reset} />
        ) : (
          <>
            <BookingTop step={s.step} onBack={s.step > 1 ? () => booking.goTo((s.step - 1) as 1 | 2) : undefined} />
            <h2 tabIndex={-1} className="mb-[22px] text-[clamp(32px,3.4vw,40px)]">{titles[s.step as 1 | 2 | 3]}</h2>
            {s.step === 1 && <StepTreatment selected={s.treatment} onSelect={booking.chooseTreatment} />}
            {s.step === 2 && (
              <StepTime
                days={days}
                day={s.day}
                time={s.time}
                doctor={s.doctor}
                onDay={booking.chooseDay}
                onTime={booking.chooseTime}
                onDoctor={booking.chooseDoctor}
                onContinue={() => booking.goTo(3)}
              />
            )}
            {s.step === 3 && option && s.time && (
              <StepDetails
                name={s.name}
                phone={s.phone}
                errors={s.errors}
                summary={`${option.name} · ${when}`}
                doctorLabel={doctor ? doctor.name : "Any doctor"}
                onChange={booking.setField}
                onSubmit={booking.submit}
              />
            )}
          </>
        )}
      </div>
    </section>
  );
}
