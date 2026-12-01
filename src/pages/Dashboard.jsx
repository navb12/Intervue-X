import { useNavigate } from "react-router-dom";

const interviewModes = [
  {
    title: "Technical",
    eyebrow: "CODING & CS",
    description:
      "DSA, computer science fundamentals, system design, and technical questions.",
    icon: "</>",
    className:
      "bg-[#29281E] text-[#E7D4BB] border-[#29281E]",
    circle:
      "bg-[#857861]/20",
    iconClass:
      "bg-[#E7D4BB] text-[#29281E]",
  },
  {
    title: "Behavioral",
    eyebrow: "COMMUNICATION",
    description:
      "Practice HR questions, storytelling, confidence, and communication.",
    icon: "✦",
    className:
      "bg-[#48252F] text-[#E7D4BB] border-[#48252F]",
    circle:
      "bg-[#E7D4BB]/10",
    iconClass:
      "bg-[#E7D4BB] text-[#48252F]",
  },
  {
    title: "Custom",
    eyebrow: "YOUR INTERVIEW",
    description:
      "Build an interview around a specific role, company, or topic.",
    icon: "+",
    className:
      "bg-[#536D6B] text-[#E7D4BB] border-[#536D6B]",
    circle:
      "bg-[#E7D4BB]/10",
    iconClass:
      "bg-[#E7D4BB] text-[#536D6B]",
  },
];

export default function Dashboard() {
    const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-[#E7D4BB] text-[#29281E]">

      {/* NAVBAR */}
      <header className="border-b border-[#857861]/30">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">

          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#48252F] text-xs font-bold text-[#E7D4BB]">
              AI
            </div>

            <span className="font-semibold tracking-tight">
              Intervue-X
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-[#857861] sm:block">
              Practice space
            </span>

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#29281E] text-sm font-semibold text-[#E7D4BB]">
              N
            </div>
          </div>

        </div>
      </header>


      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-16 lg:px-12 lg:pt-20">

        <div className="max-w-3xl">

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#857861]">
            Your practice space
          </p>

          <h1 className="mt-5 text-5xl font-bold tracking-[-0.03em] text-[#29281E] md:text-6xl">
            What are you
            <br />
            <span className="text-[#48252F]">preparing for?</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-[#857861]">
            Choose an interview type and let AI simulate the experience,
            listen to your answers, and help you improve.
          </p>

        </div>

      </section>


      {/* CARDS */}
      <section className="mx-auto max-w-7xl px-6 lg:px-12">

        <div className="grid gap-5 lg:grid-cols-3">

          {interviewModes.map((mode) => (

            <button
              key={mode.title}
              onClick={() => {
              if (mode.title === "Technical") {
               navigate("/technical");
            }
            }}
              className={`
                group relative min-h-[370px] overflow-hidden
                rounded-[32px] border p-8 text-left
                transition-all duration-500
                hover:-translate-y-2
                hover:shadow-[0_20px_50px_rgba(41,40,30,0.12)]
                ${mode.className}
              `}
            >

              {/* Decorative circle */}
              <div
                className={`
                  absolute -right-20 -top-20 h-56 w-56
                  rounded-full transition-transform duration-700
                  group-hover:scale-110
                  ${mode.circle}
                `}
              />

              {/* Smaller circle */}
              <div
                className={`
                  absolute right-10 top-10 h-20 w-20 rounded-full
                  border border-current opacity-10
                `}
              />


              {/* Icon */}
              <div
                className={`
                  relative flex h-12 w-12 items-center justify-center
                  rounded-[14px] text-sm font-bold
                  ${mode.iconClass}
                `}
              >
                {mode.icon}
              </div>


              {/* Content */}
              <div className="relative mt-20">

                <p className="text-[11px] font-bold tracking-[0.25em] opacity-60">
                  {mode.eyebrow}
                </p>

                <h2 className="mt-3 text-[30px] font-bold tracking-tight">
                  {mode.title}
                </h2>

                <p className="mt-4 max-w-sm text-sm leading-6 opacity-65">
                  {mode.description}
                </p>

              </div>


              {/* Action */}
              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between text-sm font-semibold">

                <span>
                  {mode.title === "Custom"
                    ? "Create interview"
                    : "Start interview"}
                </span>

                <span className="transition-transform duration-500 group-hover:translate-x-2">
                  →
                </span>

              </div>

            </button>

          ))}

        </div>

      </section>


      {/* PROGRESS / STATS */}
      <section className="mx-auto max-w-7xl px-6 pb-20 pt-12 lg:px-12">

        <div className="rounded-[28px] border border-[#857861]/30 bg-[#E7D4BB]">

          <div className="grid divide-y divide-[#857861]/25 md:grid-cols-3 md:divide-x md:divide-y-0">

            <div className="p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#857861]">
                Interviews
              </p>

              <p className="mt-3 text-3xl font-bold text-[#29281E]">
                0
              </p>
            </div>

            <div className="p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#857861]">
                Average score
              </p>

              <p className="mt-3 text-3xl font-bold text-[#29281E]">
                —
              </p>
            </div>

            <div className="p-7">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#857861]">
                Next step
              </p>

              <p className="mt-3 text-lg font-bold text-[#48252F]">
                Start your first interview →
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}