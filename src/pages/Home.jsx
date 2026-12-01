import { useState, useEffect, useRef, useCallback } from "react";
import Navbar from "../components/Navbar";
import CategorySelector from "../components/CategorySelector";
import TopicSpinner from "../components/TopicSpinner";
import InterviewTimer from "../components/InterviewTimer";
import Recorder from "../components/Recorder";
import ReviewCard from "../components/ReviewCard";
import { TOPICS } from "../data/topics";
import { reviewResponse } from "../services/aiReview";
import { saveAttempt } from "../services/storage";

const THINKING_DURATION = 60; // 1 minute (60 seconds)
const SPEAKING_DURATION = 120; // 2 minutes (120 seconds)

export default function Home() {
  // Available states: 'idle' | 'spinning' | 'thinking' | 'speaking' | 'evaluating' | 'reviewed'
  const [phase, setPhase] = useState("idle");
  const [activeCategory, setActiveCategory] = useState("Technical");
  const [selectedTopic, setSelectedTopic] = useState(null);

  // Timers
  const [thinkSecondsLeft, setThinkSecondsLeft] = useState(THINKING_DURATION);
  const [speakSecondsLeft, setSpeakSecondsLeft] = useState(SPEAKING_DURATION);

  // Review & Attempt state
  const [currentAttempt, setCurrentAttempt] = useState(null);

  // References for active recording data
  const recordingPayloadRef = useRef({ audioBlob: null, audioUrl: null, transcript: "" });

  const activeTopics = TOPICS[activeCategory] || TOPICS.Technical;

  /* -------------------------------------------------------------
     CATEGORY CHANGE
  ------------------------------------------------------------- */
  const handleSelectCategory = (cat) => {
    if (phase !== "idle") return;
    setActiveCategory(cat);
    setSelectedTopic(null);
  };

  /* -------------------------------------------------------------
     SPIN REQUEST & COMPLETION
  ------------------------------------------------------------- */
  const handleSpinRequest = () => {
    setPhase("spinning");
    setSelectedTopic(null);
  };

  const handleTopicSelected = (winner) => {
    setSelectedTopic(winner);
    setThinkSecondsLeft(THINKING_DURATION);
    setPhase("thinking");
  };

  const startSpeakingPhase = useCallback(() => {
    setSpeakSecondsLeft(SPEAKING_DURATION);
    recordingPayloadRef.current = { audioBlob: null, audioUrl: null, transcript: "" };
    setPhase("speaking");
  }, []);

  const handleFinishSpeaking = useCallback(() => {
    setPhase("evaluating");
  }, []);

  /* -------------------------------------------------------------
     1-MINUTE THINKING COUNTDOWN
  ------------------------------------------------------------- */
  useEffect(() => {
    if (phase !== "thinking") return;

    if (thinkSecondsLeft <= 0) {
      startSpeakingPhase();
      return;
    }

    const timer = setTimeout(() => {
      setThinkSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [phase, thinkSecondsLeft, startSpeakingPhase]);

  /* -------------------------------------------------------------
     2-MINUTE SPEAKING COUNTDOWN
  ------------------------------------------------------------- */
  useEffect(() => {
    if (phase !== "speaking") return;

    if (speakSecondsLeft <= 0) {
      handleFinishSpeaking();
      return;
    }

    const timer = setTimeout(() => {
      setSpeakSecondsLeft((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [phase, speakSecondsLeft, handleFinishSpeaking]);

  /* -------------------------------------------------------------
     MEDIA RECORDER DATA CAPTURE & AI EVALUATION
  ------------------------------------------------------------- */
  const handleRecordingData = async ({ audioBlob, audioUrl, transcript }) => {
    recordingPayloadRef.current = { audioBlob, audioUrl, transcript };

    const durationTaken = SPEAKING_DURATION - speakSecondsLeft;
    const durationFormatted = `${String(Math.floor(durationTaken / 60)).padStart(2, "0")}:${String(
      durationTaken % 60
    ).padStart(2, "0")}`;

    // Request AI evaluation
    try {
      const evaluation = await reviewResponse({
        category: activeCategory,
        topic: selectedTopic?.title || "Speaking Challenge",
        prompt: selectedTopic?.prompt || "",
        transcript,
        duration: durationFormatted,
      });

      const attemptRecord = {
        ...evaluation,
        audioBlob,
        audioUrl,
      };

      // Persist attempt to storage
      const saved = await saveAttempt(attemptRecord);
      setCurrentAttempt(saved);
      setPhase("reviewed");
    } catch (err) {
      console.error("Evaluation or save failed:", err);
      setPhase("reviewed");
    }
  };

  /* -------------------------------------------------------------
     RESET TO PRACTICE AGAIN
  ------------------------------------------------------------- */
  const handlePracticeAgain = () => {
    setPhase("idle");
    setSelectedTopic(null);
    setCurrentAttempt(null);
    setThinkSecondsLeft(THINKING_DURATION);
    setSpeakSecondsLeft(SPEAKING_DURATION);
  };

  return (
    <div className="min-h-screen bg-[#161D27] text-[#F3E8B5] flex flex-col selection:bg-[#778CA5] selection:text-[#0D1117]">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-10 lg:px-12 flex flex-col justify-center">
        {/* =========================================================================
            1. IDLE / SPINNER PHASE
        ========================================================================== */}
        {(phase === "idle" || phase === "spinning") && (
          <div className="flex flex-col items-center text-center">
            {/* Editorial Hero Header */}
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9DB0C6]">
                Oral Interview Simulator
              </p>
              <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#F3E8B5] leading-[1.1]">
                Speak With Conviction.
              </h1>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#9DB0C6]">
                Built to cure the blank stare when a curveball hits. Spin a random topic, gather your thoughts under the clock, and master the art of thinking aloud cleanly.
              </p>
            </div>

            {/* In-page Category Selector */}
            <div className="mt-10">
              <CategorySelector
                activeCategory={activeCategory}
                onSelectCategory={handleSelectCategory}
                disabled={phase === "spinning"}
              />
            </div>

            {/* Vertical Centered Topic Reel */}
            <div className="mt-10 w-full">
              <TopicSpinner
                topics={activeTopics}
                category={activeCategory}
                isSpinning={phase === "spinning"}
                selectedTopic={selectedTopic}
                onTopicSelected={handleTopicSelected}
                onSpinRequest={handleSpinRequest}
              />
            </div>
          </div>
        )}

        {/* =========================================================================
            2. THINKING PHASE (1 MINUTE AUTO-COUNTDOWN)
        ========================================================================== */}
        {phase === "thinking" && selectedTopic && (
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto py-8">
            <span className="rounded-full bg-[#778CA5]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#F3E8B5] border border-[#778CA5]/30 shadow-md">
              Phase 1: Thinking Time
            </span>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.25em] text-[#9DB0C6]">
              Your Selected Topic
            </p>
            <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F3E8B5]">
              {selectedTopic.title}
            </h2>

            <div className="mt-6 rounded-3xl border border-[#778CA5]/30 bg-[#0D1117] p-6 shadow-xl">
              <p className="text-base sm:text-lg leading-relaxed text-[#9DB0C6] italic">
                "{selectedTopic.prompt}"
              </p>
            </div>

            <div className="mt-10">
              <InterviewTimer
                secondsLeft={thinkSecondsLeft}
                totalSeconds={THINKING_DURATION}
                phase="think"
                onSkip={startSpeakingPhase}
              />
            </div>

            <p className="mt-8 max-w-md text-xs leading-5 text-[#9DB0C6]">
              Gather your thoughts. Prepare key talking points. Speaking and microphone recording will automatically begin at 00:00.
            </p>
          </div>
        )}

        {/* =========================================================================
            3. SPEAKING & RECORDING PHASE (2 MINUTE LIVE RECORDING)
        ========================================================================== */}
        {phase === "speaking" && selectedTopic && (
          <div className="flex flex-col items-center text-center max-w-3xl mx-auto py-6">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#778CA5] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#F3E8B5] shadow-md">
                Phase 2: Vocal Response
              </span>
              <span className="text-xs font-semibold text-[#9DB0C6]">
                {activeCategory}
              </span>
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F3E8B5]">
              {selectedTopic.title}
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#9DB0C6]">
              {selectedTopic.prompt}
            </p>

            <div className="mt-8">
              <InterviewTimer
                secondsLeft={speakSecondsLeft}
                totalSeconds={SPEAKING_DURATION}
                phase="speak"
              />
            </div>

            {/* Browser MediaRecorder Component */}
            <div className="mt-8 w-full">
              <Recorder
                isRecording={phase === "speaking"}
                onStop={handleFinishSpeaking}
                onRecordingComplete={handleRecordingData}
                maxDurationSeconds={SPEAKING_DURATION}
              />
            </div>
          </div>
        )}

        {/* =========================================================================
            4. EVALUATION SPINNER / LOADING STATE
        ========================================================================== */}
        {phase === "evaluating" && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="h-14 w-14 rounded-full border-4 border-[#778CA5]/25 border-t-[#F3E8B5] animate-spin" />
            <h3 className="mt-6 text-2xl font-extrabold text-[#F3E8B5]">
              Analyzing Your Response
            </h3>
            <p className="mt-2 text-sm text-[#9DB0C6] max-w-sm">
              Evaluating delivery pacing, vocabulary fluency, and core subject relevance...
            </p>
          </div>
        )}

        {/* =========================================================================
            5. REVIEW SCREEN
        ========================================================================== */}
        {phase === "reviewed" && currentAttempt && (
          <div className="py-4">
            <ReviewCard
              attempt={currentAttempt}
              onPracticeAgain={handlePracticeAgain}
            />
          </div>
        )}
      </main>

      {/* Subtle Dark Editorial Footer */}
      <footer className="w-full border-t border-[#778CA5]/20 py-6 text-center text-xs text-[#9DB0C6]">
        Intervue-X • Designed for deliberate vocal interview preparation
      </footer>
    </div>
  );
}
