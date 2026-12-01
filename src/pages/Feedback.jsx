import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Feedback() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    questions = [],
    answers = [],
    difficulty = "Medium",
    focus = "DSA",
    interviewStyle = "Mixed",
    duration = "00:00",
  } = location.state || {};

  const answeredCount = answers.filter(
    (answer) => answer && answer.trim().length > 0
  ).length;

  const averageAnswerLength =
    answeredCount > 0
      ? Math.round(
          answers
            .filter((answer) => answer && answer.trim().length > 0)
            .reduce((total, answer) => total + answer.trim().length, 0) /
            answeredCount
        )
      : 0;

  const score = useMemo(() => {
    let result = 55;

    result += Math.min(answeredCount * 5, 25);

    if (averageAnswerLength > 150) {
      result += 10;
    } else if (averageAnswerLength > 75) {
      result += 5;
    }

    if (difficulty === "Hard") {
      result -= 3;
    }

    return Math.min(Math.max(result, 0), 100);
  }, [answeredCount, averageAnswerLength, difficulty]);

  const scoreLabel =
    score >= 85
      ? "Excellent"
      : score >= 70
      ? "Strong"
      : score >= 55
      ? "Good start"
      : "Needs practice";

  const strengths = [
    answeredCount === questions.length
      ? "You attempted every question."
      : `You attempted ${answeredCount} of ${questions.length} questions.`,

    averageAnswerLength > 100
      ? "Your answers showed good depth."
      : "You kept your answers concise.",

    `You completed a ${difficulty.toLowerCase()} ${focus.toLowerCase()} interview.`,
  ];

  const improvements = [
    answeredCount < questions.length
      ? "Try to answer every question, even if you're unsure."
      : "Keep practicing under timed conditions.",

    averageAnswerLength < 100
      ? "Expand your explanations and explain your reasoning step by step."
      : "Focus on making longer answers structured and easy to follow.",

    "For technical questions, explain your approach before jumping into the solution.",
  ];

  return (
    <main className="min-h-screen bg-[#E7D4BB] text-[#29281E]">
      <div className="mx-auto max-w-6xl px-6 py-10 lg:px-12">

        {/* HEADER */}
        <header className="flex items-center justify-between">

          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm font-semibold text-[#857861] transition hover:text-[#48252F]"
          >
            ← Dashboard
          </button>

          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#48252F] text-xs font-bold text-[#E7D4BB]">
            AI
          </div>

        </header>


        {/* INTRO */}
        <section className="mt-16">

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#857861]">
            Interview feedback
          </p>

          <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">

            <div>

              <h1 className="text-5xl font-bold tracking-tight text-[#48252F]">
                Here's how you did.
              </h1>

              <p className="mt-4 max-w-xl text-[#857861]">
                Review your performance and see where you can improve before
                your next interview.
              </p>

            </div>

            <div className="flex flex-wrap gap-2">

              <span className="rounded-full bg-[#29281E] px-4 py-2 text-xs font-semibold text-[#E7D4BB]">
                {difficulty}
              </span>

              <span className="rounded-full bg-[#48252F] px-4 py-2 text-xs font-semibold text-[#E7D4BB]">
                {focus}
              </span>

            </div>

          </div>

        </section>


        {/* SCORE */}
        <section className="mt-12 grid gap-5 lg:grid-cols-[1fr_2fr]">

          <div className="relative overflow-hidden rounded-[32px] bg-[#48252F] p-8 text-[#E7D4BB]">

            <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#E7D4BB]/10" />

            <div className="relative">

              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E7D4BB]/55">
                Overall score
              </p>

              <div className="mt-8 flex items-end gap-2">

                <span className="text-7xl font-bold tracking-tight">
                  {score}
                </span>

                <span className="mb-3 text-xl text-[#E7D4BB]/50">
                  /100
                </span>

              </div>

              <p className="mt-3 text-lg font-semibold">
                {scoreLabel}
              </p>

              <div className="mt-8 h-2 overflow-hidden rounded-full bg-[#E7D4BB]/15">
                <div
                  className="h-full rounded-full bg-[#E7D4BB]"
                  style={{ width: `${score}%` }}
                />
              </div>

            </div>

          </div>


          {/* SUMMARY */}
          <div className="rounded-[32px] border border-[#857861]/30 bg-[#E7D4BB] p-8">

            <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#857861]">
              Performance snapshot
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">

              <div className="rounded-2xl bg-[#29281E] p-5 text-[#E7D4BB]">
                <p className="text-xs text-[#E7D4BB]/50">
                  Questions
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {answeredCount}/{questions.length}
                </p>
              </div>

              <div className="rounded-2xl bg-[#536D6B] p-5 text-[#E7D4BB]">
                <p className="text-xs text-[#E7D4BB]/60">
                  Avg. answer
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {averageAnswerLength}
                </p>

                <p className="text-xs text-[#E7D4BB]/50">
                  characters
                </p>
              </div>

              <div className="rounded-2xl bg-[#857861] p-5 text-[#E7D4BB]">
                <p className="text-xs text-[#E7D4BB]/60">
                  Duration
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {duration}
                </p>
              </div>

            </div>

            <p className="mt-6 text-sm leading-6 text-[#857861]">
              This session focused on{" "}
              <span className="font-semibold text-[#48252F]">
                {focus}
              </span>{" "}
              at{" "}
              <span className="font-semibold text-[#48252F]">
                {difficulty.toLowerCase()}
              </span>{" "}
              difficulty.
            </p>

          </div>

        </section>


        {/* STRENGTHS + IMPROVEMENTS */}
        <section className="mt-5 grid gap-5 md:grid-cols-2">

          {/* Strengths */}
          <div className="rounded-[32px] bg-[#29281E] p-8 text-[#E7D4BB]">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E7D4BB] text-[#29281E]">
                ✓
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-[#E7D4BB]/50">
                  What went well
                </p>

                <h2 className="mt-1 text-2xl font-bold">
                  Strengths
                </h2>
              </div>

            </div>

            <div className="mt-7 space-y-4">

              {strengths.map((strength, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-[#E7D4BB]/8 p-4"
                >
                  <p className="text-sm leading-6 text-[#E7D4BB]/75">
                    {strength}
                  </p>
                </div>
              ))}

            </div>

          </div>


          {/* Improvements */}
          <div className="rounded-[32px] bg-[#48252F] p-8 text-[#E7D4BB]">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E7D4BB] text-[#48252F]">
                ↑
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-[#E7D4BB]/50">
                  Keep working on
                </p>

                <h2 className="mt-1 text-2xl font-bold">
                  Improvements
                </h2>
              </div>

            </div>

            <div className="mt-7 space-y-4">

              {improvements.map((improvement, index) => (
                <div
                  key={index}
                  className="rounded-2xl bg-[#E7D4BB]/8 p-4"
                >
                  <p className="text-sm leading-6 text-[#E7D4BB]/75">
                    {improvement}
                  </p>
                </div>
              ))}

            </div>

          </div>

        </section>


        {/* ANSWERS */}
        <section className="mt-5 rounded-[32px] border border-[#857861]/30 bg-[#E7D4BB] p-8">

          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#857861]">
            Your responses
          </p>

          <h2 className="mt-3 text-2xl font-bold text-[#29281E]">
            Question-by-question review
          </h2>

          <div className="mt-7 space-y-4">

            {questions.map((question, index) => {

              const userAnswer = answers[index] || "";

              return (
                <div
                  key={index}
                  className="rounded-2xl border border-[#857861]/25 p-5"
                >

                  <div className="flex gap-4">

                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#48252F] text-xs font-bold text-[#E7D4BB]">
                      {index + 1}
                    </div>

                    <div className="min-w-0">

                      <h3 className="font-semibold leading-6 text-[#29281E]">
                        {question}
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-[#857861]">
                        {userAnswer || "No answer recorded."}
                      </p>

                    </div>

                  </div>

                </div>
              );
            })}

          </div>

        </section>


        {/* ACTIONS */}
        <section className="flex flex-col gap-3 py-10 sm:flex-row sm:justify-between">

          <button
            onClick={() => navigate("/dashboard")}
            className="rounded-xl border border-[#857861]/30 px-6 py-3 text-sm font-semibold text-[#857861] transition hover:border-[#48252F]/40 hover:text-[#48252F]"
          >
            Back to dashboard
          </button>

          <button
            onClick={() =>
              navigate("/technical")
            }
            className="rounded-xl bg-[#48252F] px-6 py-3 text-sm font-semibold text-[#E7D4BB] transition hover:-translate-y-0.5"
          >
            Practice again →
          </button>

        </section>

      </div>
    </main>
  );
}