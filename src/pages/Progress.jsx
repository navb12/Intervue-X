import { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import { getAttempts, deleteAttempt } from "../services/storage";

export default function Progress() {
  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAttempt, setSelectedAttempt] = useState(null);
  const [filterCategory, setFilterCategory] = useState("All");

  const loadAttempts = useCallback(async () => {
    setLoading(true);
    const data = await getAttempts();
    setAttempts(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadAttempts();
  }, [loadAttempts]);

  const handleDelete = async (e, id) => {
    e.stopPropagation();
    if (confirm("Remove this practice attempt?")) {
      await deleteAttempt(id);
      if (selectedAttempt?.id === id) {
        setSelectedAttempt(null);
      }
      loadAttempts();
    }
  };

  const filtered = attempts.filter((item) => {
    if (filterCategory === "All") return true;
    return item.category === filterCategory;
  });

  // Calculate high-level stats
  const totalAttempts = attempts.length;
  const avgFluency = totalAttempts > 0
    ? (attempts.reduce((sum, a) => sum + (a.fluencyScore || 0), 0) / totalAttempts).toFixed(1)
    : "—";
  const avgContent = totalAttempts > 0
    ? (attempts.reduce((sum, a) => sum + (a.contentScore || 0), 0) / totalAttempts).toFixed(1)
    : "—";
  const techCount = attempts.filter((a) => a.category === "Technical").length;
  const aptCount = attempts.filter((a) => a.category === "Aptitude").length;
  const persCount = attempts.filter((a) => a.category === "Personal").length;

  return (
    <div className="min-h-screen bg-[#161D27] text-[#F3E8B5] flex flex-col selection:bg-[#778CA5] selection:text-[#0D1117]">
      <Navbar />

      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-12 lg:px-12">
        {/* Page Header */}
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#9DB0C6]">
            Long-Term History & Analytics
          </p>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-[#F3E8B5]">
            Progress & Performance
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#9DB0C6]">
            Review your consistency, analyze fluency and content trajectories, and listen to past practice sessions.
          </p>
        </div>

        {/* High-level Statistics Snapshot - Dark cards with #778CA5 borders */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-[28px] border border-[#778CA5]/25 bg-[#0D1117] p-6 shadow-md">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
              Total Sessions
            </p>
            <p className="mt-3 font-mono text-4xl font-extrabold text-[#F3E8B5]">
              {totalAttempts}
            </p>
            <p className="mt-2 text-xs text-[#9DB0C6]">
              Recorded practice attempts
            </p>
          </div>

          <div className="rounded-[28px] border border-[#778CA5]/25 bg-[#0D1117] p-6 shadow-md">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
              Average Fluency
            </p>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-mono text-4xl font-extrabold text-[#F3E8B5]">
                {avgFluency}
              </span>
              {avgFluency !== "—" && <span className="text-xs text-[#9DB0C6]">/10</span>}
            </div>
            <p className="mt-2 text-xs text-[#9DB0C6]">
              Pacing, confidence & clarity
            </p>
          </div>

          <div className="rounded-[28px] border border-[#778CA5]/25 bg-[#0D1117] p-6 shadow-md">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
              Average Content
            </p>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="font-mono text-4xl font-extrabold text-[#F3E8B5]">
                {avgContent}
              </span>
              {avgContent !== "—" && <span className="text-xs text-[#9DB0C6]">/10</span>}
            </div>
            <p className="mt-2 text-xs text-[#9DB0C6]">
              Subject depth & structure
            </p>
          </div>

          <div className="rounded-[28px] border border-[#778CA5]/35 bg-[#0D1117] p-6 text-[#F3E8B5] shadow-md">
            <p className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
              Domain Breakdown
            </p>
            <div className="mt-3 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#9DB0C6]">Technical</span>
                <span className="font-bold text-[#F3E8B5]">{techCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9DB0C6]">Aptitude</span>
                <span className="font-bold text-[#F3E8B5]">{aptCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#9DB0C6]">Personal</span>
                <span className="font-bold text-[#F3E8B5]">{persCount}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-[#778CA5]/25 pb-4">
          <h2 className="text-xl font-bold tracking-tight text-[#F3E8B5]">
            Practice Attempts ({filtered.length})
          </h2>

          <div className="inline-flex rounded-xl border border-[#778CA5]/30 bg-[#0D1117] p-1 text-xs font-semibold">
            {["All", "Technical", "Aptitude", "Personal"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterCategory(cat)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  filterCategory === cat
                    ? "bg-[#778CA5] text-[#F3E8B5] shadow-sm"
                    : "text-[#9DB0C6] hover:text-[#F3E8B5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Attempts List & Modal / Details View */}
        {loading ? (
          <div className="py-20 text-center text-sm text-[#9DB0C6]">
            Loading session records...
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-8 rounded-[32px] border border-[#778CA5]/25 bg-[#0D1117]/60 p-12 text-center">
            <p className="text-lg font-bold text-[#F3E8B5]">
              No practice attempts found.
            </p>
            <p className="mt-2 text-sm text-[#9DB0C6]">
              Head to the Practice page to spin a topic and record your first response!
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filtered.map((att) => {
              const dateStr = new Date(att.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
              });

              return (
                <div
                  key={att.id}
                  onClick={() => setSelectedAttempt(att)}
                  className="group cursor-pointer rounded-2xl border border-[#778CA5]/25 bg-[#0D1117] p-6 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-[#778CA5]/60 hover:shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#778CA5]/20 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#F3E8B5] border border-[#778CA5]/30">
                          {att.category}
                        </span>
                        <span className="text-xs text-[#9DB0C6]">{dateStr}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#F3E8B5] group-hover:text-white transition">
                        {att.topic}
                      </h3>
                      {att.prompt && (
                        <p className="line-clamp-1 text-xs text-[#9DB0C6] italic">
                          "{att.prompt}"
                        </p>
                      )}
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-4 text-center">
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#9DB0C6]">
                            Fluency
                          </p>
                          <p className="font-mono text-base font-bold text-[#F3E8B5]">
                            {att.fluencyScore}
                          </p>
                        </div>
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-wider text-[#9DB0C6]">
                            Content
                          </p>
                          <p className="font-mono text-base font-bold text-[#F3E8B5]">
                            {att.contentScore}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          className="rounded-xl bg-[#778CA5] px-4 py-2 text-xs font-bold text-[#F3E8B5] shadow-sm transition group-hover:bg-[#8da2bd] border border-[#9DB0C6]/30"
                        >
                          View Review
                        </button>
                        <button
                          type="button"
                          onClick={(e) => handleDelete(e, att.id)}
                          className="rounded-xl p-2 text-[#9DB0C6] transition hover:bg-[#778CA5]/20 hover:text-red-400"
                          title="Delete Attempt"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Detailed Modal for Selected Attempt */}
        {selectedAttempt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md animate-fadeIn">
            <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[32px] bg-[#0D1117] p-6 sm:p-8 shadow-2xl border border-[#778CA5]/40 text-[#F3E8B5]">
              <button
                type="button"
                onClick={() => setSelectedAttempt(null)}
                className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-[#161D27] text-sm font-bold text-[#9DB0C6] hover:text-[#F3E8B5] hover:bg-[#778CA5]/30 transition border border-[#778CA5]/30"
              >
                ✕
              </button>

              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
                <span>{selectedAttempt.category}</span>
                <span>•</span>
                <span>
                  {new Date(selectedAttempt.createdAt).toLocaleDateString("en-US", {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
              </div>

              <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#F3E8B5]">
                {selectedAttempt.topic}
              </h2>

              {selectedAttempt.prompt && (
                <p className="mt-3 text-sm italic text-[#9DB0C6] border-l-2 border-[#778CA5]/50 pl-3">
                  "{selectedAttempt.prompt}"
                </p>
              )}

              {/* Scores */}
              <div className="mt-6 grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-[#161D27] p-4 text-[#F3E8B5] border border-[#778CA5]/25">
                  <p className="text-xs uppercase tracking-wider text-[#9DB0C6]">Fluency</p>
                  <p className="mt-1 font-mono text-2xl font-bold">{selectedAttempt.fluencyScore} / 10</p>
                </div>
                <div className="rounded-2xl bg-[#161D27] p-4 text-[#F3E8B5] border border-[#778CA5]/25">
                  <p className="text-xs uppercase tracking-wider text-[#9DB0C6]">Content</p>
                  <p className="mt-1 font-mono text-2xl font-bold">{selectedAttempt.contentScore} / 10</p>
                </div>
              </div>

              {/* Audio playback */}
              {selectedAttempt.audioUrl && (
                <div className="mt-6 rounded-2xl bg-[#161D27] p-4 flex flex-col gap-2 border border-[#778CA5]/25">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
                    Session Recording
                  </span>
                  <audio controls src={selectedAttempt.audioUrl} className="w-full h-10 accent-[#F3E8B5]" />
                </div>
              )}

              {/* Feedback Strengths / Improvements / Tips */}
              <div className="mt-6 space-y-4">
                {selectedAttempt.feedback?.strengths?.length > 0 && (
                  <div className="rounded-2xl border border-[#778CA5]/30 bg-[#161D27]/80 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F3E8B5]">
                      Strengths
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-[#9DB0C6]">
                      {selectedAttempt.feedback.strengths.map((s, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-[#F3E8B5]">✓</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedAttempt.feedback?.improvements?.length > 0 && (
                  <div className="rounded-2xl border border-[#778CA5]/30 bg-[#161D27]/80 p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#F3E8B5]">
                      Areas for Improvement
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-[#9DB0C6]">
                      {selectedAttempt.feedback.improvements.map((imp, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-[#F3E8B5]">↑</span>
                          <span>{imp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedAttempt.feedback?.tips?.length > 0 && (
                  <div className="rounded-2xl bg-[#161D27] p-4 text-[#F3E8B5] border border-[#778CA5]/35">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
                      Tips For Next Time
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-[#9DB0C6]">
                      {selectedAttempt.feedback.tips.map((tip, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-[#F3E8B5]">✦</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Full transcript */}
              {selectedAttempt.transcript && (
                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#9DB0C6]">
                    Spoken Transcript
                  </p>
                  <p className="mt-2 rounded-2xl bg-[#161D27] p-4 text-xs font-mono text-[#F3E8B5] whitespace-pre-wrap leading-relaxed border border-[#778CA5]/25">
                    {selectedAttempt.transcript}
                  </p>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedAttempt(null)}
                  className="rounded-full bg-[#778CA5] px-6 py-2.5 text-xs font-bold text-[#F3E8B5] hover:bg-[#8da2bd] border border-[#9DB0C6]/30"
                >
                  Close Review
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="w-full border-t border-[#778CA5]/20 py-6 text-center text-xs text-[#9DB0C6]">
        Intervue-X • Track your path to interview mastery
      </footer>
    </div>
  );
}
