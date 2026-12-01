const modes = [
  {
    icon: "⌘",
    title: "Technical",
    description: "Practice DSA, CS fundamentals, system design, and technical questions.",
    label: "CODING & TECH",
  },
  {
    icon: "◌",
    title: "Behavioral",
    description: "Practice HR and behavioral questions with communication feedback.",
    label: "SOFT SKILLS",
  },
  {
    icon: "✦",
    title: "Custom",
    description: "Build an interview around a specific role, company, or topic.",
    label: "YOUR INTERVIEW",
  },
];

export default function InterviewModes() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#E6D9B9]">
            Practice your way
          </p>

          <h2 className="mt-3 text-4xl font-bold text-[#D8D6C9]">
            Choose your interview.
          </h2>
        </div>

        <p className="hidden max-w-sm text-right text-[#749190] md:block">
          One platform for technical knowledge,
          communication, and interview confidence.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">

        {modes.map((mode) => (
          <button
            key={mode.title}
            className="group rounded-3xl border border-[#465F64] bg-[#2E3C41] p-7 text-left transition duration-300 hover:-translate-y-2 hover:border-[#749190] hover:bg-[#34454A]"
          >

            <div className="flex items-start justify-between">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#465F64] text-xl text-[#E6D9B9]">
                {mode.icon}
              </div>

              <span className="text-xs font-semibold tracking-widest text-[#749190]">
                {mode.label}
              </span>

            </div>

            <h3 className="mt-8 text-2xl font-semibold text-[#D8D6C9]">
              {mode.title}
            </h3>

            <p className="mt-4 leading-7 text-[#749190]">
              {mode.description}
            </p>

            <div className="mt-8 text-sm font-semibold text-[#E6D9B9] transition group-hover:translate-x-2">
              Start interview →
            </div>

          </button>
        ))}

      </div>

    </section>
  );
}