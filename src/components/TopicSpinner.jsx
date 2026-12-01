import { useState } from "react";

const ITEM_HEIGHT = 68; // Height in px for each topic slot
const VISIBLE_COUNT = 5; // Visible slots in reel window
const REEL_HEIGHT = ITEM_HEIGHT * VISIBLE_COUNT; // 340px

export default function TopicSpinner({
  topics = [],
  onTopicSelected,
  disabled = false,
  onSpinRequest
}) {
  // Initialize items with repetitions for continuous reel effect
  const [items, setItems] = useState(() => [...topics, ...topics, ...topics]);
  const [offsetY, setOffsetY] = useState(() => {
    const centerIndex = Math.floor((topics.length * 3) / 2);
    return -1 * (centerIndex * ITEM_HEIGHT - (REEL_HEIGHT / 2 - ITEM_HEIGHT / 2));
  });
  const [animating, setAnimating] = useState(false);
  const [highlightWinner, setHighlightWinner] = useState(null);

  const handleSpin = () => {
    if (animating || disabled || topics.length === 0) return;

    onSpinRequest?.();
    setHighlightWinner(null);
    setAnimating(true);

    // Pick a winner randomly
    const winner = topics[Math.floor(Math.random() * topics.length)];

    // Construct a long reel: 4 randomized cycles followed by our chosen winner
    const cycles = 4;
    let reel = [];
    for (let c = 0; c < cycles; c++) {
      reel = reel.concat([...topics].sort(() => Math.random() - 0.5));
    }
    reel.push(winner);
    // Add extra items below winner so reel doesn't end abruptly
    reel = reel.concat([...topics].slice(0, 3));

    setItems(reel);

    // Winner target index
    const winnerIndex = reel.length - 4; // index of winner
    const targetY = -1 * (winnerIndex * ITEM_HEIGHT - (REEL_HEIGHT / 2 - ITEM_HEIGHT / 2));

    // Reset offset to top before smooth animation
    setOffsetY(0);

    // Give browser a frame to apply offset 0 before animating to targetY
    requestAnimationFrame(() => {
      setTimeout(() => {
        setOffsetY(targetY);
      }, 50);
    });

    // Animation takes 3.8 seconds
    setTimeout(() => {
      setAnimating(false);
      setHighlightWinner(winner);
      onTopicSelected(winner);
    }, 3900);
  };

  return (
    <div className="w-full max-w-2xl mx-auto flex flex-col items-center select-none">
      {/* Reel Window Container - strictly centered with Dark #161D27 / #0D1117 base */}
      <div className="relative w-full overflow-hidden rounded-3xl border border-[#778CA5]/30 bg-[#0D1117]/80 shadow-[inset_0_2px_16px_rgba(0,0,0,0.6)]"
           style={{ height: `${REEL_HEIGHT}px` }}>

        {/* Top Vignette / Gradient Fade */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-24 bg-gradient-to-b from-[#161D27] via-[#161D27]/80 to-transparent" />

        {/* Center Target Selection Box */}
        <div
          className="pointer-events-none absolute inset-x-4 z-10 -translate-y-1/2 rounded-2xl border-y-2 border-[#778CA5]/60 bg-[#778CA5]/10 shadow-[0_0_25px_rgba(119,140,165,0.15)] transition-all duration-300"
          style={{
            top: "50%",
            height: `${ITEM_HEIGHT}px`
          }}
        >
          {/* Subtle lateral indicators */}
          <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#F3E8B5] shadow-[0_0_8px_rgba(243,232,181,0.8)]" />
            <span className="h-1 w-1 rounded-full bg-[#778CA5]" />
          </div>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
            <span className="h-1 w-1 rounded-full bg-[#778CA5]" />
            <span className="h-2 w-2 rounded-full bg-[#F3E8B5] shadow-[0_0_8px_rgba(243,232,181,0.8)]" />
          </div>
        </div>

        {/* Bottom Vignette / Gradient Fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#161D27] via-[#161D27]/80 to-transparent" />

        {/* Animated Reel - strictly vertical, no horizontal drifting */}
        <div
          className="w-full flex flex-col items-center"
          style={{
            transform: `translate3d(0, ${offsetY}px, 0)`,
            transition: animating
              ? "transform 3.8s cubic-bezier(0.12, 0.76, 0.18, 1)"
              : "none"
          }}
        >
          {items.map((item, idx) => {
            const isTarget = highlightWinner && highlightWinner.title === item.title;
            return (
              <div
                key={`${item.id || item.title}-${idx}`}
                className="w-full flex items-center justify-center px-6 text-center"
                style={{ height: `${ITEM_HEIGHT}px` }}
              >
                <span
                  className={`line-clamp-1 max-w-full px-4 text-xl sm:text-2xl font-bold tracking-tight transition-all duration-300 ${
                    isTarget
                      ? "text-[#F3E8B5] scale-105 font-extrabold drop-shadow-[0_2px_12px_rgba(243,232,181,0.3)]"
                      : "text-[#9DB0C6]/50"
                  }`}
                >
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Spin Button */}
      <div className="mt-8 flex flex-col items-center">
        <button
          type="button"
          onClick={handleSpin}
          disabled={animating || disabled}
          className="group relative inline-flex items-center gap-3 rounded-full bg-[#778CA5] px-10 py-4 text-base font-bold text-[#F3E8B5] shadow-[0_10px_28px_rgba(119,140,165,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#8da2bd] hover:shadow-[0_16px_36px_rgba(119,140,165,0.4)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 border border-[#9DB0C6]/30"
        >
          <span className={`inline-block text-[#F3E8B5] transition-transform duration-700 ${animating ? "animate-spin" : "group-hover:rotate-180"}`}>
            ✦
          </span>
          <span>{animating ? "Selecting Topic..." : "Spin for Topic"}</span>
        </button>
        <p className="mt-3 text-xs tracking-wider uppercase text-[#9DB0C6]">
          Reel stops centered • 1-min thinking begins automatically
        </p>
      </div>
    </div>
  );
}
