const steps = [
  {
    number: "01",
    title: "Choose Your Interview",
    description:
      "Pick a technical, behavioral, or role-specific interview and start practicing.",
  },
  {
    number: "02",
    title: "Speak Your Answer",
    description:
      "Answer naturally while the AI listens to your communication and content.",
  },
  {
    number: "03",
    title: "Get AI Feedback",
    description:
      "See what you did well, what needs improvement, and how to answer better.",
  },
];

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

      <div className="mb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#E6D9B9]">
          How it works
        </p>

        <h2 className="mt-3 text-4xl font-bold text-[#D8D6C9]">
          Practice smarter.
          <br />
          Improve faster.
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-3">

        {steps.map((step) => (
          <div
            key={step.number}
            className="rounded-3xl border border-[#465F64] bg-[#2E3C41] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#749190]"
          >
            <span className="text-sm font-semibold text-[#E6D9B9]">
              {step.number}
            </span>

            <h3 className="mt-8 text-xl font-semibold text-[#D8D6C9]">
              {step.title}
            </h3>

            <p className="mt-4 leading-7 text-[#749190]">
              {step.description}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}