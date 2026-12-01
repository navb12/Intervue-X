import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const TOPICS = [
  {
    title: "Arrays",
    prompt:
      "Explain how arrays work and when you would choose an array over another data structure.",
  },
  {
    title: "Binary Search",
    prompt:
      "Explain binary search to someone who understands programming but has never used it.",
  },
  {
    title: "Linked Lists",
    prompt:
      "Explain linked lists, their advantages, and when they are useful.",
  },
  {
    title: "Trees",
    prompt:
      "Explain what a tree data structure is and describe one practical use for it.",
  },
  {
    title: "Graphs",
    prompt:
      "Explain graphs and give an example of a real-world problem that can be represented using one.",
  },
  {
    title: "Hashing",
    prompt:
      "Explain how hash tables work and why they are useful.",
  },
  {
    title: "Recursion",
    prompt:
      "Explain recursion in your own words and give an example of when you would use it.",
  },
  {
    title: "Dynamic Programming",
    prompt:
      "Explain dynamic programming as if you were teaching it to another student.",
  },
  {
    title: "APIs",
    prompt:
      "Explain what an API is and describe how two applications might use one.",
  },
  {
    title: "Databases",
    prompt:
      "Explain the difference between a relational and a non-relational database.",
  },
  {
    title: "Operating Systems",
    prompt:
      "Explain what an operating system does and why applications need one.",
  },
  {
    title: "Networking",
    prompt:
      "Explain what happens at a high level when you send a request to a server.",
  },
  {
    title: "Object-Oriented Programming",
    prompt:
      "Explain the core idea behind object-oriented programming and give a simple example.",
  },
  {
    title: "System Design",
    prompt:
      "Explain how you would begin designing a system that needs to serve millions of users.",
  },
  {
    title: "Caching",
    prompt:
      "Explain what caching is and why it can make an application faster.",
  },
];

const THINK_TIME = 15;
const SPEAK_TIME = 60;

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

export default function Technical() {
  const navigate = useNavigate();

  const [phase, setPhase] = useState("idle");
  const [items, setItems] = useState(TOPICS);
  const [selectedTopic, setSelectedTopic] = useState(null);

  const [thinkTime, setThinkTime] = useState(THINK_TIME);
  const [speakTime, setSpeakTime] = useState(SPEAK_TIME);

  const [answer, setAnswer] = useState("");
  const [isListening, setIsListening] = useState(false);

  const reelRef = useRef(null);
  const recognitionRef = useRef(null);

  /* -----------------------------
     CLEANUP
  ----------------------------- */

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  /* -----------------------------
     THINK TIMER
  ----------------------------- */

  useEffect(() => {
    if (phase !== "think") return;

    if (thinkTime <= 0) {
      setPhase("speak");
      setSpeakTime(SPEAK_TIME);
      return;
    }

    const timer = setTimeout(() => {
      setThinkTime((time) => time - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [phase, thinkTime]);

  /* -----------------------------
     SPEAK TIMER
  ----------------------------- */

  useEffect(() => {
    if (phase !== "speak") return;

    if (speakTime <= 0) {
      stopListening();
      setPhase("complete");
      return;
    }

    const timer = setTimeout(() => {
      setSpeakTime((time) => time - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [phase, speakTime]);

  /* -----------------------------
     SPIN
     ----------------------------- */

  const spin = () => {
    if (phase === "spinning") return;

    const shuffled = shuffle(TOPICS);

    // Pick a winner.
    const winner = shuffled[Math.floor(Math.random() * shuffled.length)];

    /*
      Put enough topics into the reel so the animation
      has a long vertical travel distance.
    */
    const reelItems = [
      ...shuffled,
      ...shuffle(TOPICS),
      ...shuffle(TOPICS),
      winner,
    ];

    setItems(reelItems);
    setSelectedTopic(null);
    setPhase("spinning");

    /*
      Wait until the CSS reel animation finishes.
    */
    setTimeout(() => {
      setSelectedTopic(winner);
      setPhase("revealed");
    }, 3600);
  };

  /* -----------------------------
     THINKING
     ----------------------------- */

  const startThinking = () => {
    setThinkTime(THINK_TIME);
    setPhase("think");
  };

  /* -----------------------------
     SPEECH RECOGNITION
     ----------------------------- */

  const startListening = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsListening(true);
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event) => {
      let transcript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }

      setAnswer((previous) => {
        if (!previous) return transcript;
        return `${previous} ${transcript}`;
      });
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    try {
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      recognitionRef.current = null;
    }

    setIsListening(false);
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  /* -----------------------------
     START SPEAKING
     ----------------------------- */

  const startSpeaking = () => {
    setSpeakTime(SPEAK_TIME);
    setPhase("speak");
  };

  /* -----------------------------
     FEEDBACK
     ----------------------------- */

  const goToFeedback = () => {
    stopListening();

    navigate("/feedback", {
      state: {
        questions: selectedTopic ? [selectedTopic.prompt] : [],
        answers: [answer],
        difficulty: "Technical",
        focus: selectedTopic?.title || "Technical",
        questionCount: 1,
        interviewStyle: "Spin Challenge",
        duration: `${String(
          Math.floor((SPEAK_TIME - speakTime) / 60)
        ).padStart(2, "0")}:${String(
          (SPEAK_TIME - speakTime) % 60
        ).padStart(2, "0")}`,
      },
    });
  };

  const reset = () => {
    stopListening();

    setPhase("idle");
    setSelectedTopic(null);
    setItems(TOPICS);
    setThinkTime(THINK_TIME);
    setSpeakTime(SPEAK_TIME);
    setAnswer("");
  };

  const formatTime = (seconds) => {
    return `00:${String(seconds).padStart(2, "0")}`;
  };

  /* -----------------------------
     PAGE
     ----------------------------- */

  return (
    <main className="min-h-screen overflow-hidden bg-[#E7D4BB] text-[#48252F]">

      {/* =========================
          NAVBAR
      ========================= */}

      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 sm:px-8 lg:px-12">

        <button
          onClick={() => navigate("/dashboard")}
          className="group flex items-center gap-2 text-sm font-semibold text-[#857861] transition hover:text-[#48252F]"
        >
          <span className="transition-transform group-hover:-translate-x-1">
            ←
          </span>

          Dashboard
        </button>

        <div className="flex items-center gap-3">

          <span className="hidden text-xs font-bold uppercase tracking-[0.22em] text-[#857861] sm:block">
            Technical
          </span>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#48252F] text-xs font-bold text-[#E7D4BB]">
            AI
          </div>

        </div>

      </header>


      {/* =========================
          INTRO
      ========================= */}

      <section className="mx-auto max-w-4xl px-6 pt-12 text-center md:pt-16">

        <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#857861]">
          Technical speaking challenge
        </p>

        <h1 className="mt-6 text-4xl font-bold tracking-[-0.03em] text-[#48252F] sm:text-5xl md:text-6xl">
          Think on your feet.
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#857861] sm:text-base">
          Spin for a random technical topic. Take a moment to think,
          then explain it naturally — just like you would in an interview.
        </p>

      </section>


      {/* =========================
          VERTICAL SPINNER
      ========================= */}

      {(phase === "idle" ||
        phase === "spinning" ||
        phase === "revealed") && (
        <section className="mx-auto mt-16 w-full max-w-4xl px-6">

          <div className="relative flex flex-col items-center">

            {/* Top fade */}

            <div className="pointer-events-none absolute top-0 z-20 h-28 w-full bg-gradient-to-b from-[#E7D4BB] to-transparent" />
            <div className="pointer-events-none absolute bottom-0 z-20 h-24 w-full bg-gradient-to-t from-[#E7D4BB] via-[#E7D4BB]/80 to-transparent" />


            {/* Bottom fade */}

            <div className="pointer-events-none absolute bottom-0 z-20 h-28 w-full bg-gradient-to-t from-[#E7D4BB] to-transparent" />


            {/* Selection line */}

            <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 flex w-[min(90%,520px)] -translate-x-1/2 -translate-y-1/2 items-center">

              <div className="h-px flex-1 bg-[#48252F]/20" />

              <div className="mx-4 flex items-center gap-2">

                <span className="h-1.5 w-1.5 rounded-full bg-[#48252F]" />

                <span className="h-1.5 w-1.5 rounded-full bg-[#48252F]" />

              </div>

              <div className="h-px flex-1 bg-[#48252F]/20" />

            </div>


            {/* Reel */}

            <div
              ref={reelRef}
              className="relative h-[440px] w-full overflow-hidden"
            >

              <div
  className={`
    absolute
    left-1/2
    top-1/2
    flex
    w-full
    max-w-3xl
    flex-col
    items-center
    gap-5
    -translate-x-1/2
    ${
      phase === "spinning"
        ? "animate-[verticalReel_3.6s_cubic-bezier(.12,.72,.16,1)_forwards]"
        : ""
    }
  `}
>

                {items.map((topic, index) => {

                  const isWinner =
                    phase === "revealed" &&
                    selectedTopic?.title === topic.title &&
                    index === items.length - 1;

                  return (
                    <div
                      key={`${topic.title}-${index}`}
                      className={`
                        flex
                        h-[68px]
                        w-[min(88%,520px)]
                        shrink-0
                        items-center
                        justify-center
                        text-center
                        transition-all
                        duration-500
                        ${
                          isWinner
                            ? "scale-110 text-[#48252F]"
                            : "text-[#48252F]/55"
                        }
                      `}
                    >

                      <span
                        className={`
                          text-2xl
                          font-bold
                          tracking-tight
                          md:text-3xl
                          ${
                            isWinner
                              ? "rounded-full bg-[#48252F] px-7 py-3 shadow-[0_12px_30px_rgba(72,37,47,0.16)]"
                              : "opacity-65"
                          }
                        `}
                      >
                        {topic.title}
                      </span>

                    </div>
                  );
                })}

              </div>

            </div>


            {/* Spin button */}

            {phase === "idle" && (
              <button
                onClick={spin}
                className="
                  group
                  relative
                  z-40
                  mt-8
                  rounded-full
                  bg-[#48252F]
                  px-9
                  py-4
                  text-sm
                  font-bold
                  text-[#E7D4BB]
                  shadow-[0_12px_30px_rgba(72,37,47,0.15)]
                  transition
                  duration-300
                  hover:-translate-y-1
                  hover:shadow-[0_18px_40px_rgba(72,37,47,0.2)]
                  active:translate-y-0
                "
              >
                <span className="mr-2 inline-block transition-transform duration-500 group-hover:rotate-180">
                  ✦
                </span>

                Spin for a topic
              </button>
            )}

            {phase === "spinning" && (
              <p className="relative z-40 mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#857861]">
                Finding your topic...
              </p>
            )}

          </div>

        </section>
      )}


      {/* =========================
          SELECTED TOPIC
      ========================= */}

      {phase === "revealed" && selectedTopic && (
        <section className="mx-auto mt-8 max-w-3xl px-6 pb-16">

          <div className="text-center">

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#857861]">
              Your topic
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#48252F] md:text-5xl">
              {selectedTopic.title}
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#857861]">
              {selectedTopic.prompt}
            </p>

            <button
              onClick={startThinking}
              className="mt-8 rounded-full bg-[#48252F] px-8 py-4 text-sm font-bold text-[#E7D4BB] shadow-[0_10px_25px_rgba(72,37,47,0.12)] transition hover:-translate-y-1"
            >
              I'm ready →
            </button>

          </div>

        </section>
      )}


      {/* =========================
          THINKING
      ========================= */}

      {phase === "think" && selectedTopic && (
        <section className="mx-auto max-w-3xl px-6 pb-16 pt-14">

          <div className="text-center">

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#857861]">
              Take a moment
            </p>

            <div className="mx-auto mt-7 flex h-32 w-32 items-center justify-center rounded-full border border-[#48252F]/15">

              <span className="text-5xl font-bold text-[#48252F]">
                {thinkTime}
              </span>

            </div>

            <h2 className="mt-8 text-3xl font-bold text-[#48252F]">
              Organize your thoughts.
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-[#857861]">
              Think about how you want to begin, the points you want to
              cover, and how you'll bring your answer together.
            </p>

            <button
              onClick={startSpeaking}
              className="mt-8 rounded-full bg-[#48252F] px-8 py-4 text-sm font-bold text-[#E7D4BB] transition hover:-translate-y-1"
            >
              Start speaking →
            </button>

          </div>

        </section>
      )}


      {/* =========================
          SPEAKING
      ========================= */}

      {phase === "speak" && selectedTopic && (
        <section className="mx-auto max-w-3xl px-6 pb-16 pt-12">

          <div className="text-center">

            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#857861]">
              Your response
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#48252F]">
              {selectedTopic.title}
            </h2>

            <div className="mt-8 text-6xl font-bold tabular-nums text-[#48252F]">
              {formatTime(speakTime)}
            </div>

            <p className="mt-3 text-sm text-[#857861]">
              Speak naturally. Explain your thinking clearly.
            </p>


            {/* Microphone */}

            <button
              onClick={toggleListening}
              className={`
                mx-auto
                mt-8
                flex
                h-20
                w-20
                items-center
                justify-center
                rounded-full
                border
                transition-all
                duration-300
                ${
                  isListening
                    ? "border-[#48252F] bg-[#48252F] text-[#E7D4BB] shadow-[0_0_0_12px_rgba(72,37,47,0.08)]"
                    : "border-[#48252F]/20 bg-transparent text-[#48252F] hover:border-[#48252F]/50"
                }
              `}
            >
              <span className="text-xl">
                {isListening ? "■" : "●"}
              </span>
            </button>

            <p className="mt-3 text-xs font-medium text-[#857861]">
              {isListening
                ? "Listening..."
                : "Tap to start speaking"}
            </p>


            {/* Transcript */}

            <div className="mt-10 text-left">

              <div className="mb-3 flex items-center justify-between">

                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#857861]">
                  Transcript
                </span>

                <span className="text-xs text-[#857861]/60">
                  {answer.length} characters
                </span>

              </div>

              <textarea
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                placeholder="Your spoken answer will appear here..."
                className="
                  min-h-[150px]
                  w-full
                  resize-none
                  rounded-3xl
                  border
                  border-[#857861]/20
                  bg-transparent
                  p-5
                  text-sm
                  leading-6
                  text-[#48252F]
                  outline-none
                  transition
                  placeholder:text-[#857861]/45
                  focus:border-[#48252F]/40
                "
              />

            </div>


            <button
              onClick={goToFeedback}
              className="mt-6 rounded-full bg-[#48252F] px-8 py-4 text-sm font-bold text-[#E7D4BB] transition hover:-translate-y-1"
            >
              Finish & see feedback →
            </button>

          </div>

        </section>
      )}


      {/* =========================
          COMPLETE
      ========================= */}

      {phase === "complete" && selectedTopic && (
        <section className="mx-auto max-w-3xl px-6 pb-16 pt-16">

          <div className="text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#48252F] text-xl text-[#E7D4BB]">
              ✓
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.3em] text-[#857861]">
              Challenge complete
            </p>

            <h2 className="mt-4 text-4xl font-bold text-[#48252F]">
              Nice work.
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-[#857861]">
              Your response is ready to be evaluated.
            </p>

            <button
              onClick={goToFeedback}
              className="mt-8 rounded-full bg-[#48252F] px-8 py-4 text-sm font-bold text-[#E7D4BB] transition hover:-translate-y-1"
            >
              See my feedback →
            </button>

          </div>

        </section>
      )}


      {/* =========================
          FOOTER
      ========================= */}

      {(phase === "idle" || phase === "revealed") && (
        <div className="mt-8 pb-12 text-center">

          <p className="text-xs font-medium text-[#857861]/70">
            No scripts. No rehearsed answers. Just think and speak.
          </p>

        </div>
      )}


      {/* =========================
          ANIMATION
      ========================= */}

      <style>{`
  @keyframes verticalReel {
    0% {
      transform: translateX(-50%) translateY(0);
    }

    10% {
      transform: translateX(-50%) translateY(-180px);
    }

    25% {
      transform: translateX(-50%) translateY(-620px);
    }

    45% {
      transform: translateX(-50%) translateY(-1150px);
    }

    65% {
      transform: translateX(-50%) translateY(-1550px);
    }

    80% {
      transform: translateX(-50%) translateY(-1780px);
    }

    91% {
      transform: translateX(-50%) translateY(-1880px);
    }

    97% {
      transform: translateX(-50%) translateY(-1910px);
    }

    100% {
      transform: translateX(-50%) translateY(-1920px);
    }
  }
`}</style>

    </main>
  );
}