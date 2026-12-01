import { CATEGORIES } from "../data/topics";

export default function CategorySelector({ activeCategory, onSelectCategory, disabled = false }) {
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="inline-flex rounded-2xl border border-[#778CA5]/30 bg-[#0D1117] p-1.5 shadow-lg">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              disabled={disabled}
              onClick={() => onSelectCategory(cat.id)}
              className={`relative rounded-xl px-5 py-2.5 text-sm font-bold tracking-tight transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${
                isActive
                  ? "bg-[#778CA5] text-[#F3E8B5] shadow-[0_4px_16px_rgba(119,140,165,0.4)]"
                  : "text-[#9DB0C6] hover:text-[#F3E8B5] hover:bg-[#778CA5]/15"
              }`}
            >
              {cat.label}
              <span
                className={`ml-2 inline-block rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                  isActive
                    ? "bg-[#0D1117] text-[#F3E8B5]"
                    : "bg-[#778CA5]/25 text-[#9DB0C6]"
                }`}
              >
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-[#9DB0C6]">
        Select a domain to configure the topic reel.
      </p>
    </div>
  );
}
