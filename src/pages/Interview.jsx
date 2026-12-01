import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const questionBank = {
  DSA: {
    Easy: [
      "What is the difference between an array and a linked list?",
      "What is the time complexity of binary search?",
      "How would you find the maximum element in an array?",
      "What is a stack and where is it commonly used?",
      "What is the difference between a stack and a queue?",
    ],
    Medium: [
      "How would you solve the Two Sum problem efficiently?",
      "How would you detect a cycle in a linked list?",
      "Explain how you would find the longest substring without repeating characters.",
      "How would you merge two sorted linked lists?",
      "How would you find the top K frequent elements in an array?",
    ],
    Hard: [
      "How would you solve the Trapping Rain Water problem?",
      "Explain an efficient approach to the Longest Increasing Subsequence problem.",
      "How would you design an algorithm to find the median of two sorted arrays?",
      "How would you solve the Word Ladder problem?",
      "Explain how you would approach the N-Queens problem.",
    ],
  },

  Algorithms: {
    Easy: [
      "What is the difference between BFS and DFS?",
      "What is the purpose of sorting algorithms?",
      "What is recursion?",
      "What is the difference between linear and binary search?",
      "What is Big O notation?",
    ],
    Medium: [
      "Explain the difference between BFS and DFS and when you would use each.",
      "How does merge sort work and what is its complexity?",
      "What is dynamic programming and when should you use it?",
      "Explain the greedy algorithm approach with an example.",
      "How would you determine whether a graph contains a cycle?",
    ],
    Hard: [
      "Explain Dijkstra's algorithm and its limitations.",
      "How would you solve a shortest path problem with negative edge weights?",
      "Explain the difference between Kruskal's and Prim's algorithms.",
      "How would you detect strongly connected components?",
      "Explain the concept of network flow and one real-world application.",
    ],
  },

  "System Design": {
    Easy: [
      "What is horizontal scaling?",
      "What is the difference between SQL and NoSQL databases?",
      "What is caching and why is it useful?",
      "What is a load balancer?",
      "What is an API?",
    ],
    Medium: [
      "How would you design a URL shortening service?",
      "How would you design a chat application?",
      "How would you design a rate limiter?",
      "How would you design a notification system?",
      "How would you design a simple file storage service?",
    ],
    Hard: [
      "How would you design a globally distributed messaging system?",
      "How would you design a scalable video streaming platform?",
      "How would you design a distributed job scheduling system?",
      "How would you design a high-scale social media feed?",
      "How would you design a distributed cache?",
    ],
  },

  "CS Fundamentals": {
    Easy: [
      "What is an operating system?",
      "What is a process?",
      "What is a database?",
      "What is an object in object-oriented programming?",
      "What is the difference between HTTP and HTTPS?",
    ],
    Medium: [
      "Explain the four principles of object-oriented programming.",
      "What is the difference between a process and a thread?",
      "What happens when you type a URL into a browser?",
      "Explain database indexing and why it improves performance.",
      "What is normalization in databases?",
    ],
    Hard: [
      "Explain how virtual memory works.",
      "What happens internally when a program makes a system call?",
      "Explain database transactions and ACID properties.",
      "How does a garbage collector work?",
      "Explain TCP congestion control at a high level.",
    ],
  },
};

export default function Interview() {
  const location = useLocation();
  const navigate = useNavigate();

  const settings = location.state || {
    difficulty: "Medium",
    focus: "DSA",
    questionCount: 5,
    interviewStyle: "Mixed",
  };

  const {
    difficulty,
    focus,
    questionCount,
    interviewStyle,
  } = settings;

  const availableQuestions =
    questionBank[focus]?.[difficulty] || questionBank.DSA.Medium;

  const questions = Array.from(
    { length: questionCount },
    (_, index) =>
      availableQuestions[index % availableQuestions.length]
  );

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState("");
  const [answers, setAnswers] = useState([]);
  const [seconds, setSeconds] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    if (isFinished) return;

    const timer = setInterval(() => {
      setSeconds((previous) => previous + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isFinished]);

  const formatTime = () => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(
      remainingSeconds
    ).padStart(2, "0")}`;
  };

  const saveCurrentAnswer = () => {
    setAnswers((previous) => {
      const updated = [...previous];
      updated[currentQuestion] = answer;
      return updated;
    });
  };

  const handleNext = () => {
    const updatedAnswers = [...answers];
  updatedAnswers[currentQuestion] = answer;

  setAnswers(updatedAnswers);

  if (currentQuestion === questions.length - 1) {
    navigate("/feedback", {
      state: {
        questions,
        answers: updatedAnswers,
        difficulty,
        focus,
        questionCount,
        interviewStyle,
        duration: formatTime(),
      },
    });

    return;
  }

  setCurrentQuestion((previous) => previous + 1);
  setAnswer("");
  };

  const handlePrevious = () => {
    if (currentQuestion === 0) return;

    saveCurrentAnswer();

    setCurrentQuestion((previous) => previous - 1);
    setAnswer(answers[currentQuestion - 1] || "");
  };

  const handleEndInterview = () => {
      const updatedAnswers = [...answers];
  updatedAnswers[currentQuestion] = answer;

  setAnswers(updatedAnswers);

  navigate("/feedback", {
    state: {
      questions,
      answers: updatedAnswers,
      difficulty,
      focus,
      questionCount,
      interviewStyle,
      duration: formatTime(),
    },
  });
  };

  if (isFinished) {
    return (
      <main className="min-h-screen bg-[#E7D4BB] px-6 py-12 text-[#29281E]">
        <div className="mx-auto flex min-h-[80vh] max-w-4xl items-center justify-center">

          <div className="w-full rounded-[32px] bg-[#48252F] p-8 text-[#E7D4BB] md:p-12">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E7D4BB] text-xl font-bold text-[#48252F]">
              ✓
            </div>

            <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-[#E7D4BB]/50">
              Interview complete
            </p>

            <h1 className="mt-3 text-4xl font-bold md:text-5xl">
              Nice work.
            </h1>

            <p className="mt-5 max-w-xl leading-7 text-[#E7D4BB]/65">
              You've completed your {difficulty.toLowerCase()}{" "}
              {focus.toLowerCase()} interview. Your answers have been
              recorded for the feedback stage.
            </p>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">

              <div className="rounded-2xl bg-[#E7D4BB]/10 p-5">
                <p className="text-xs uppercase tracking-widest text-[#E7D4BB]/50">
                  Questions
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {currentQuestion + 1}
                </p>
              </div>

              <div className="rounded-2xl bg-[#E7D4BB]/10 p-5">
                <p className="text-xs uppercase tracking-widest text-[#E7D4BB]/50">
                  Time
                </p>

                <p className="mt-2 text-2xl font-bold">
                  {formatTime()}
                </p>
              </div>

              <div className="rounded-2xl bg-[#E7D4BB]/10 p-5">
                <p className="text-xs uppercase tracking-widest text-[#E7D4BB]/50">
                  Focus
                </p>

                <p className="mt-2 text-lg font-bold">
                  {focus}
                </p>
              </div>

            </div>

            <div className="mt-8 flex flex-wrap gap-3">

              <button
                onClick={() => navigate("/dashboard")}
                className="rounded-xl bg-[#E7D4BB] px-6 py-3 text-sm font-semibold text-[#48252F] transition hover:-translate-y-0.5"
              >
                Back to dashboard
              </button>

              <button
                onClick={() => window.location.reload()}
                className="rounded-xl border border-[#E7D4BB]/25 px-6 py-3 text-sm font-semibold transition hover:bg-[#E7D4BB]/10"
              >
                Try again
              </button>

            </div>

          </div>

        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#E7D4BB] text-[#29281E]">

      {/* TOP BAR */}
      <header className="border-b border-[#857861]/25">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">

          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm font-semibold text-[#857861] transition hover:text-[#48252F]"
          >
            ← Exit interview
          </button>

          <div className="flex items-center gap-4">

            <div className="hidden text-right sm:block">
              <p className="text-xs uppercase tracking-widest text-[#857861]">
                Time
              </p>

              <p className="font-mono text-sm font-semibold text-[#48252F]">
                {formatTime()}
              </p>
            </div>

            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#48252F] text-xs font-bold text-[#E7D4BB]">
              AI
            </div>

          </div>

        </div>
      </header>


      {/* PROGRESS */}
      <div className="border-b border-[#857861]/20">
        <div className="mx-auto max-w-7xl px-6 py-4 lg:px-12">

          <div className="flex items-center justify-between text-xs font-semibold text-[#857861]">

            <span>
              Question {currentQuestion + 1} of {questions.length}
            </span>

            <span>
              {difficulty} · {focus}
            </span>

          </div>

          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#857861]/15">

            <div
              className="h-full rounded-full bg-[#48252F] transition-all duration-500"
              style={{
                width: `${
                  ((currentQuestion + 1) / questions.length) * 100
                }%`,
              }}
            />

          </div>

        </div>
      </div>


      {/* INTERVIEW AREA */}
      <section className="mx-auto max-w-5xl px-6 py-12 lg:py-16">

        {/* Question */}
        <div className="relative overflow-hidden rounded-[32px] bg-[#29281E] p-8 text-[#E7D4BB] md:p-10">

          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#48252F]/40" />

          <div className="relative">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7D4BB] text-sm font-bold text-[#29281E]">
                {currentQuestion + 1}
              </div>

              <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#E7D4BB]/50">
                Interview question
              </span>

            </div>

            <h1 className="mt-8 max-w-4xl text-3xl font-bold leading-tight md:text-4xl">
              {questions[currentQuestion]}
            </h1>

            <div className="mt-6 flex flex-wrap gap-2">

              <span className="rounded-full bg-[#E7D4BB]/10 px-3 py-1.5 text-xs text-[#E7D4BB]/60">
                {focus}
              </span>

              <span className="rounded-full bg-[#E7D4BB]/10 px-3 py-1.5 text-xs text-[#E7D4BB]/60">
                {difficulty}
              </span>

              <span className="rounded-full bg-[#E7D4BB]/10 px-3 py-1.5 text-xs text-[#E7D4BB]/60">
                {interviewStyle}
              </span>

            </div>

          </div>

        </div>


        {/* Answer */}
        <div className="mt-6">

          <div className="mb-3 flex items-center justify-between">

            <label
              htmlFor="answer"
              className="text-sm font-bold text-[#29281E]"
            >
              Your answer
            </label>

            <span className="text-xs text-[#857861]">
              {answer.length} characters
            </span>

          </div>

          <textarea
            id="answer"
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder="Take a moment to think, then explain your answer..."
            className="
              min-h-[260px] w-full resize-none rounded-[28px]
              border border-[#857861]/30 bg-[#E7D4BB]
              p-6 text-[#29281E] outline-none
              placeholder:text-[#857861]/60
              transition
              focus:border-[#48252F]
              focus:ring-2 focus:ring-[#48252F]/10
            "
          />

        </div>


        {/* Actions */}
        <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">

          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className="
              rounded-xl border border-[#857861]/30
              px-5 py-3 text-sm font-semibold
              text-[#857861]
              transition
              hover:border-[#48252F]/40
              hover:text-[#48252F]
              disabled:cursor-not-allowed
              disabled:opacity-30
            "
          >
            ← Previous
          </button>

          <div className="flex gap-3">

            <button
              onClick={handleEndInterview}
              className="
                rounded-xl border border-[#48252F]/30
                px-5 py-3 text-sm font-semibold
                text-[#48252F]
                transition
                hover:bg-[#48252F]/5
              "
            >
              End interview
            </button>

            <button
              onClick={handleNext}
              className="
                rounded-xl bg-[#48252F]
                px-6 py-3 text-sm font-semibold
                text-[#E7D4BB]
                transition
                hover:-translate-y-0.5
                hover:bg-[#5A303B]
              "
            >
              {currentQuestion === questions.length - 1
                ? "Finish interview"
                : "Next question →"}
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}