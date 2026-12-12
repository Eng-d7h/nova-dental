import { Check } from "@/views/ui/Icons";

type Props = { firstName: string; treatment: string; when: string; onDone: () => void };

export default function BookingDone({ firstName, treatment, when, onDone }: Props) {
  return (
    <div className="text-center">
      <div className="mx-auto mb-[18px] grid size-[68px] place-items-center rounded-full bg-bg">
        <Check />
      </div>
      <h2 tabIndex={-1} className="mb-3 text-[clamp(32px,3.4vw,40px)]">Thank you, {firstName}.</h2>
      <p className="mx-auto mb-6 max-w-[34ch] text-mute">
        Your {treatment.toLowerCase()} request for {when} is ready.
      </p>
      <button className="btn w-full" onClick={onDone}>Done</button>
      <p className="mt-3.5 text-center text-[12.5px] text-mute">Demo booking: requests are not sent anywhere.</p>
    </div>
  );
}
