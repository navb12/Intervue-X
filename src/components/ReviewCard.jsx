import { useState } from "react";
import { Link } from "react-router-dom";

export default function ReviewCard({ attempt, onPracticeAgain }) {
  const [showFullTranscript, setShowFullTranscript] = useState(false);

  if (!attempt) return null;

  const {
    topic,
    category,
    prompt,
    fluencyScore = 8.0,
    contentScore = 8.2,
    overallScore = 8.1,
    feedback = {},
    transcript = "",
    audioUrl,
    duration = "02:00",
  } = attempt;

  const { strengths = [], improvements = [], tips = [] } = feedback;

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col gap-6 animate-fadeIn">
      {/* Header Banner - High-contrast Deep Ink / Obsidian #0D1117 Card */}
      <div className="rounded-[32px] bg-[#0D1117] p-8 text-[#F3E8B5] shadow-[0_16px_40px_rgba(0,0,0,0.6)] border border-[#778CA5]/30">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#778CA5]/20 pb-6">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded-full bg-[#778CA5]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#F3E8B5] border border-[#778CA5]/30">
                {category}
              </span>
              <span className="text-xs text-[#9DB0C6]">
                Duration: {duration}
              </span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#F3E8B5]">
              {topic}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-xs uppercase tracking-widest text-[#9DB0C6]">
                Score
              </span>
              <span className="font-mono text-4xl font-extrabold tracking-tight text-[#F3E8B5]">
                {overallScore}
                <span className="text-xl text-[#9DB0C6]">/10</span>
              </span>
            </div>
          </div>
        </div>

        {prompt && (
          <p className="mt-5 text-sm leading-relaxed text-[#9DB0C6] italic">
            "{prompt}"
          </p>
        )}

        {/* Dual Score Pills */}
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-[#161D27] p-4 border border-[#778CA5]/25">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
              Fluency & Delivery
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#F3E8B5]">{fluencyScore} <span className="text-xs font-normal text-[#9DB0C6]">/10</span></p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#0D1117]">
              <div
                className="h-full rounded-full bg-[#F3E8B5]"
                style={{ width: `${(fluencyScore / 10) * 100}%` }}
              />
            </div>
          </div>

          <div className="rounded-2xl bg-[#161D27] p-4 border border-[#778CA5]/25">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
              Content & Relevance
            </p>
            <p className="mt-1 font-mono text-2xl font-bold text-[#F3E8B5]">{contentScore} <span className="text-xs font-normal text-[#9DB0C6]">/10</span></p>
            <div className="mt-2 h-1.5 w-full rounded-full bg-[#0D1117]">
              <div
                className="h-full rounded-full bg-[#F3E8B5]"
                style={{ width: `${(contentScore / 10) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Audio Player if available */}
        {audioUrl && (
          <div className="mt-6 rounded-2xl bg-[#161D27] p-4 flex flex-col gap-2 border border-[#778CA5]/25">
            <span className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
              Your Recorded Audio
            </span>
            <audio controls src={audioUrl} className="w-full h-10 accent-[#F3E8B5]" />
          </div>
        )}
      </div>

      {/* Structured Feedback Grid: Elevated surfaces in #161D27 / #0D1117 with #778CA5 borders */}
      <div className="grid gap-5 md:grid-cols-2">
        {/* Strengths */}
        <div className="rounded-[28px] border border-[#778CA5]/30 bg-[#0D1117] p-6 shadow-md">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F3E8B5]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#778CA5] text-xs text-[#0D1117] font-extrabold">
              ✓
            </span>
            What You Did Well
          </div>
          <ul className="mt-4 space-y-2.5">
            {strengths.map((s, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed text-[#9DB0C6]">
                <span className="text-[#F3E8B5] font-bold">•</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Improvements */}
        <div className="rounded-[28px] border border-[#778CA5]/30 bg-[#0D1117] p-6 shadow-md">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F3E8B5]">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#778CA5] text-xs text-[#0D1117] font-extrabold">
              ↑
            </span>
            What To Improve
          </div>
          <ul className="mt-4 space-y-2.5">
            {improvements.map((imp, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed text-[#9DB0C6]">
                <span className="text-[#F3E8B5] font-bold">•</span>
                <span>{imp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Next Time Tips */}
      {tips.length > 0 && (
        <div className="rounded-[28px] border border-[#778CA5]/40 bg-[#161D27] p-6 text-[#F3E8B5] shadow-md">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F3E8B5]">
            <span className="text-[#F3E8B5]">✦</span> Actionable Advice For Next Time
          </div>
          <ul className="mt-4 space-y-2.5">
            {tips.map((t, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm leading-relaxed text-[#9DB0C6]">
                <span className="text-[#F3E8B5] font-bold">•</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Transcript Collapsible */}
      <div className="rounded-[28px] border border-[#778CA5]/30 bg-[#0D1117] p-6">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
            Full Recorded Transcript
          </span>
          <button
            type="button"
            onClick={() => setShowFullTranscript(!showFullTranscript)}
            className="text-xs font-bold text-[#F3E8B5] hover:underline"
          >
            {showFullTranscript ? "Hide Transcript" : "View Transcript"}
          </button>
        </div>
        {showFullTranscript && (
          <p className="mt-4 text-sm leading-relaxed text-[#F3E8B5] bg-[#161D27] rounded-2xl p-4 font-mono text-xs whitespace-pre-wrap border border-[#778CA5]/20">
            {transcript || "No transcript text recorded for this session."}
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={onPracticeAgain}
          className="w-full sm:w-auto rounded-full bg-[#778CA5] px-8 py-3.5 text-sm font-bold text-[#F3E8B5] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#8da2bd] border border-[#9DB0C6]/30"
        >
          Practice Another Topic →
        </button>

        <Link
          to="/progress"
          className="w-full sm:w-auto text-center rounded-full border border-[#778CA5]/50 px-8 py-3.5 text-sm font-bold text-[#F3E8B5] bg-[#0D1117] transition hover:bg-[#778CA5]/20"
        >
          View Long-Term Progress
        </Link>
      </div>
    </div>
  );
}
