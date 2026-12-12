import { isTaken, slotsFor, type BookingDay } from "@/controllers/availability";
import type { DoctorChoice } from "@/controllers/useBookingController";
import { doctors } from "@/models/doctors";

type Props = {
  days: BookingDay[];
  day: number;
  time: string | null;
  doctor: DoctorChoice;
  onDay: (index: number, keepTime: boolean) => void;
  onTime: (time: string) => void;
  onDoctor: (id: DoctorChoice) => void;
  onContinue: () => void;
};

export default function StepTime({ days, day, time, doctor, onDay, onTime, onDoctor, onContinue }: Props) {
  const slots = slotsFor(days[day]);
  const doctorChoices: { id: DoctorChoice; label: string }[] = [
    { id: "any", label: "Any doctor" },
    ...doctors.map((d) => ({ id: d.id, label: `Dr. ${d.lastName}` })),
  ];

  const pickDay = (i: number) => {
    const s = time ? slotsFor(days[i]).indexOf(time) : -1;
    onDay(i, s >= 0 && !isTaken(days[i], s));
  };

  return (
    <>
      <div className="no-scrollbar mb-3.5 flex gap-2 overflow-x-auto">
        {doctorChoices.map((d) => (
          <button key={d.id} aria-pressed={d.id === doctor} onClick={() => onDoctor(d.id)} className="pill-option flex-none">
            {d.label}
          </button>
        ))}
      </div>
      <div className="no-scrollbar mb-4 flex gap-2 overflow-x-auto p-0.5 pb-2">
        {days.map((d, i) => {
          const on = i === day;
          return (
            <button
              key={d.label}
              aria-pressed={on}
              aria-label={d.label}
              onClick={() => pickDay(i)}
              className={`grid h-20 w-[66px] flex-none place-content-center gap-1 rounded-full border text-[13px] transition-colors ${
                on ? "border-ink bg-ink text-[#c9c2b6]" : "border-line bg-white text-mute"
              }`}
            >
              {d.weekday}
              <b className={`font-display text-2xl leading-none font-medium ${on ? "text-[#fbf8f2]" : "text-ink"}`}>{d.day}</b>
              {d.month}
            </button>
          );
        })}
      </div>
      <div className="mb-[26px] grid grid-cols-3 gap-2 sm:grid-cols-4">
        {slots.map((s, i) => {
          const taken = isTaken(days[day], i);
          const on = s === time;
          return (
            <button
              key={s}
              disabled={taken}
              aria-pressed={on}
              aria-label={taken ? `${s} taken` : s}
              onClick={() => onTime(s)}
              className={`min-h-12 rounded-full border text-[15px] transition-colors ${
                taken ? "cursor-default border-dashed border-line bg-transparent text-[#c9c2b6]" : on ? "border-ink bg-ink text-[#fbf8f2]" : "border-line bg-white"
              }`}
            >
              {s}
            </button>
          );
        })}
      </div>
      <button className="btn w-full" disabled={!time} onClick={onContinue}>
        Continue
      </button>
    </>
  );
}
