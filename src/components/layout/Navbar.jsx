import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-6">
      <h1 className="text-2xl font-bold text-[#E6D9B9]">
        Intervue-X
      </h1>

      <Link
       to="/dashboard"
       className="rounded-xl bg-[#E7D4BB] px-5 py-2 font-semibold text-[#48252F] transition hover:scale-105"
      >
       Get Started
      </Link>
    </nav>
  );
}