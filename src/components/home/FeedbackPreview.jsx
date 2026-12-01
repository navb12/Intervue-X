const scores = [
  {
    label: "Technical",
    score: "86%",
  },
  {
    label: "Communication",
    score: "92%",
  },
  {
    label: "Confidence",
    score: "78%",
  },
];

export default function FeedbackPreview() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 lg:px-12">

      <div className="grid items-center gap-16 lg:grid-cols-2">

        {/* LEFT */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#E6D9B9]">
            Instant analysis
          </p>

          <h2 className="mt-4 text-4xl font-bold leading-tight text-[#D8D6C9]">
            Know exactly
            <br />
            how you performed.
          </h2>

          <p className="mt-6 max-w-lg text-lg leading-8 text-[#749190]">
            After every interview, AI analyzes your answers, communication,
            confidence, and technical knowledge to show you exactly where
            you can improve.
          </p>

          <button className="mt-8 rounded-xl border border-[#749190] px-6 py-3 font-semibold text-[#D8D6C9] transition hover:bg-[#465F64]">
            See how feedback works →
          </button>
        </div>


        {/* RIGHT — FEEDBACK CARD */}
        <div className="rounded-[32px] border border-[#465F64] bg-[#2E3C41] p-7">

          {/* Card header */}
          <div className="flex items-center justify-between border-b border-[#465F64] pb-6">

            <div>
              <p className="text-xs uppercase tracking-widest text-[#749190]">
                Interview results
              </p>

              <h3 className="mt-2 text-xl font-semibold text-[#D8D6C9]">
                Frontend Developer
              </h3>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-[#E6D9B9]">
              <span className="font-bold text-[#E6D9B9]">
                87
              </span>
            </div>

          </div>


          {/* Scores */}
          <div className="mt-6 space-y-5">

            {scores.map((item) => (
              <div key={item.label}>

                <div className="mb-2 flex justify-between">
                  <span className="text-sm text-[#749190]">
                    {item.label}
                  </span>

                  <span className="text-sm font-semibold text-[#D8D6C9]">
                    {item.score}
                  </span>
                </div>

                <div className="h-2 rounded-full bg-[#465F64]">
                  <div
                    className="h-2 rounded-full bg-[#E6D9B9]"
                    style={{ width: item.score }}
                  ></div>
                </div>

              </div>
            ))}

          </div>


          {/* AI feedback */}
          <div className="mt-7 rounded-2xl bg-[#263339] p-5">

            <p className="text-xs font-semibold uppercase tracking-widest text-[#E6D9B9]">
              AI feedback
            </p>

            <p className="mt-3 leading-7 text-[#D8D6C9]">
              Strong technical explanation and clear structure. Try to
              reduce filler words and give more specific examples when
              discussing your experience.
            </p>

          </div>


          {/* Improvement */}
          <div className="mt-5 flex items-center gap-4 rounded-2xl border border-[#465F64] p-4">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#465F64] text-[#E6D9B9]">
              ↑
            </div>

            <div>
              <p className="text-sm font-semibold text-[#D8D6C9]">
                Next focus
              </p>

              <p className="mt-1 text-sm text-[#749190]">
                Improve answer specificity
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}