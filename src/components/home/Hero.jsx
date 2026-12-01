export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[85vh] max-w-7xl flex-col items-center justify-center gap-16 px-6 py-16 lg:flex-row lg:justify-between lg:px-12">

      {/* LEFT SIDE */}
      <div className="max-w-xl">

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-[#E6D9B9]">
          AI Powered Interview Preparation
        </p>

        <h1 className="text-7xl font-bold leading-tight text-[#D8D6C9]">
          Ace Every
          <br />
          Interview
        </h1>

        <p className="mt-8 text-xl leading-8 text-[#749190]">
          Practice technical and behavioral interviews with instant AI
          feedback, detailed analytics, and personalized improvement.
        </p>

        <div className="mt-10 flex gap-5">

          <button className="rounded-2xl bg-[#E6D9B9] px-8 py-4 font-semibold text-[#263339] transition hover:scale-105">
            Start Practicing
          </button>

          <button className="rounded-2xl border border-[#749190] px-8 py-4 text-[#D8D6C9] transition hover:bg-[#465F64]">
            Learn More
          </button>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="relative h-[500px] w-full max-w-[500px] shrink-0 rounded-[40px] border border-[#465F64] bg-[#2E3C41] p-6 shadow-2xl">

  {/* Interview header */}
  <div className="flex items-center justify-between border-b border-[#465F64] pb-4">
    
    <div>
      <p className="text-sm text-[#749190]">
        LIVE INTERVIEW
      </p>

      <h3 className="mt-1 text-lg font-semibold text-[#D8D6C9]">
        Frontend Developer
      </h3>
    </div>

    <div className="flex items-center gap-2 rounded-full bg-[#465F64] px-3 py-1">
      <span className="h-2 w-2 rounded-full bg-[#E6D9B9]"></span>

      <span className="text-xs text-[#D8D6C9]">
        Recording
      </span>
    </div>

  </div>


  {/* Question */}
  <div className="mt-8 rounded-2xl border border-[#465F64] bg-[#263339] p-6">

    <p className="text-xs uppercase tracking-widest text-[#749190]">
      Question 04
    </p>

    <p className="mt-3 text-lg leading-7 text-[#D8D6C9]">
      How would you optimize a React application
      that is rendering slowly?
    </p>

  </div>


  {/* Voice visualization */}
  <div className="mt-8 flex h-24 items-center justify-center gap-2">

    <div className="h-8 w-1 rounded-full bg-[#749190]"></div>
    <div className="h-14 w-1 rounded-full bg-[#E6D9B9]"></div>
    <div className="h-20 w-1 rounded-full bg-[#D8D6C9]"></div>
    <div className="h-12 w-1 rounded-full bg-[#E6D9B9]"></div>
    <div className="h-16 w-1 rounded-full bg-[#749190]"></div>
    <div className="h-10 w-1 rounded-full bg-[#D8D6C9]"></div>
    <div className="h-20 w-1 rounded-full bg-[#E6D9B9]"></div>
    <div className="h-14 w-1 rounded-full bg-[#749190]"></div>
    <div className="h-8 w-1 rounded-full bg-[#D8D6C9]"></div>

  </div>


  {/* Bottom information */}
  <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">

    <div>
      <p className="text-xs text-[#749190]">
        Speaking time
      </p>

      <p className="text-lg font-semibold text-[#D8D6C9]">
        01:42
      </p>
    </div>

    <div className="rounded-xl bg-[#E6D9B9] px-4 py-2">
      <span className="text-sm font-semibold text-[#263339]">
        AI Listening
      </span>
    </div>

  </div>

</div>

    </section>
  );
}