import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <header className="w-full border-b border-[#778CA5]/15 bg-[#161D27]/85 backdrop-blur-md sticky top-0 z-40">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 sm:px-8 lg:px-12">
        {/* Sleek Brand */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0D1117] text-[11px] font-bold text-[#F3E8B5] transition group-hover:scale-105 shadow-sm border border-[#778CA5]/30">
            IX
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold tracking-tight text-[#F3E8B5]">
              INTERVUE-X
            </span>
            <span className="hidden sm:inline-block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9DB0C6]/70">
              Practice
            </span>
          </div>
        </Link>

        {/* 2-page navigation only: Sleek & Compact Capsule */}
        <nav className="flex items-center gap-1 bg-[#0D1117]/90 p-1 rounded-xl border border-[#778CA5]/20 shadow-sm">
          <Link
            to="/"
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition-all duration-200 ${
              currentPath === "/"
                ? "bg-[#778CA5] text-[#F3E8B5] shadow-[0_2px_8px_rgba(119,140,165,0.3)]"
                : "text-[#9DB0C6] hover:text-[#F3E8B5] hover:bg-[#778CA5]/10"
            }`}
          >
            Practice
          </Link>

          <Link
            to="/progress"
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition-all duration-200 ${
              currentPath === "/progress"
                ? "bg-[#778CA5] text-[#F3E8B5] shadow-[0_2px_8px_rgba(119,140,165,0.3)]"
                : "text-[#9DB0C6] hover:text-[#F3E8B5] hover:bg-[#778CA5]/10"
            }`}
          >
            Progress
          </Link>
        </nav>
      </div>
    </header>
  );
}
