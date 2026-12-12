import { bookingOptions } from "@/models/clinic";
import type { BookingOptionId } from "@/models/types";

type Props = { selected: BookingOptionId | null; onSelect: (id: BookingOptionId) => void };

export default function StepTreatment({ selected, onSelect }: Props) {
  return (
    <div className="grid gap-2.5">
      {bookingOptions.map((o) => {
        const on = o.id === selected;
        return (
          <button
            key={o.id}
            aria-pressed={on}
            onClick={() => onSelect(o.id)}
            className={`flex min-h-[60px] items-center justify-between rounded-full border px-[22px] text-start text-base transition-colors ${
              on ? "border-ink bg-ink text-[#fbf8f2]" : "border-line bg-white hover:border-[#cbbfae]"
            }`}
          >
            {o.name}
            <span className={`text-[13.5px] ${on ? "text-[#c9c2b6]" : "text-mute"}`}>{o.duration}</span>
          </button>
        );
      })}
    </div>
  );
}
