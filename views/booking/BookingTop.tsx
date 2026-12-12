import { ChevronLeft } from "@/views/ui/Icons";

type Props = { step: number; onBack?: () => void };

/** Back button (or label on the first step) and the three-segment progress bar. */
export default function BookingTop({ step, onBack }: Props) {
  return (
    <div className="mb-[26px] flex min-h-11 items-center justify-between">
      {onBack ? (
        <button className="circle size-11" onClick={onBack} aria-label="Back">
          <ChevronLeft />
        </button>
      ) : (
        <span className="text-[13.5px] tracking-[0.06em] text-gold">BOOK A VISIT</span>
      )}
      <div className="flex gap-1.5" aria-label={`Step ${step} of 3`}>
        {[1, 2, 3].map((i) => (
          <i key={i} className={`h-[3px] w-7 rounded ${i <= step ? "bg-ink" : "bg-line"}`} />
        ))}
      </div>
    </div>
  );
}
