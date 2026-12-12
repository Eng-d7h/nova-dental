type Props = { className?: string; light?: boolean };

/** Nova Dental mark: a tooth outline with a small gold star (the "nova"), plus the wordmark. */
export default function Logo({ className = "", light = false }: Props) {
  const ink = light ? "#f3eee5" : "#1d2523";
  const paper = light ? "#1d2523" : "#f5f1ea";
  return (
    <span className={`flex items-center gap-3 font-display text-[25px] font-semibold tracking-[0.005em] ${className}`}>
      <svg viewBox="0 0 64 64" className="size-9 flex-none" aria-hidden="true">
        <circle cx="32" cy="32" r="32" fill={ink} />
        <path
          d="M20.5 21.5c0-5.6 5.6-7.6 11.5-4.9 5.9-2.7 11.5-.7 11.5 4.9 0 5.2-2.6 8.4-3.6 13.4-1.1 5.6-1.9 13.6-4.8 13.6-2.6 0-2.2-9.6-3.1-9.6s-.5 9.6-3.1 9.6c-2.9 0-3.7-8-4.8-13.6-1-5-3.6-8.2-3.6-13.4z"
          fill="none"
          stroke={paper}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M46 9.5l1.3 4.7 4.7 1.3-4.7 1.3-1.3 4.7-1.3-4.7-4.7-1.3 4.7-1.3z" fill="#d8bb86" />
      </svg>
      Nova Dental
    </span>
  );
}
