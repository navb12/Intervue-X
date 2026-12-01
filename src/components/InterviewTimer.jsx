export default function InterviewTimer({
  secondsLeft,
  totalSeconds,
  phase = "think", // "think" or "speak"
  onSkip,
}) {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const timeFormatted = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  const progressPercent = Math.max(0, Math.min(100, (secondsLeft / totalSeconds) * 100));

  return (
    <div className="flex flex-col items-center">
      {/* Big Circular / Rounded Time Display */}
      <div className="relative flex h-36 w-36 items-center justify-center rounded-full border-2 border-[#778CA5]/30 bg-[#0D1117] shadow-[0_8px_30px_rgba(0,0,0,0.5)]">
        {/* Subtle circular SVG progress ring */}
        <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="44"
            className="stroke-[#778CA5]/20 fill-none"
            strokeWidth="4"
          />
          <circle
            cx="50"
            cy="50"
            r="44"
            className={`fill-none transition-all duration-1000 ${
              phase === "speak" ? "stroke-[#F3E8B5]" : "stroke-[#778CA5]"
            }`}
            strokeWidth="4"
            strokeDasharray="276.46"
            strokeDashoffset={276.46 * (1 - progressPercent / 100)}
            strokeLinecap="round"
          />
        </svg>

        <div className="relative flex flex-col items-center">
          <span className="font-mono text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F3E8B5] drop-shadow-[0_2px_8px_rgba(243,232,181,0.25)]">
            {timeFormatted}
          </span>
          <span className="mt-0.5 text-[10px] font-bold uppercase tracking-widest text-[#9DB0C6]">
            {phase === "think" ? "Thinking" : "Speaking"}
          </span>
        </div>
      </div>

      {onSkip && phase === "think" && (
        <button
          type="button"
          onClick={onSkip}
          className="mt-5 rounded-full border border-[#778CA5]/40 px-5 py-2 text-xs font-bold text-[#F3E8B5] bg-[#0D1117] transition hover:bg-[#778CA5] hover:border-[#778CA5] shadow-sm"
        >
          Skip Thinking & Start Speaking →
        </button>
      )}
    </div>
  );
}
