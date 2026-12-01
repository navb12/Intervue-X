export default function Footer() {
  return (
    <footer className="border-t border-[#857861]/30 px-6 py-10 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">

        <div>
          <h3 className="text-lg font-bold text-[#E7D4BB]">
            Intervue-X
          </h3>

          <p className="mt-2 text-sm text-[#857861]">
            Practice smarter. Interview better.
          </p>
        </div>

        <div className="flex gap-6 text-sm text-[#857861]">

          <a
            href="#"
            className="transition hover:text-[#E7D4BB]"
          >
            About
          </a>

          <a
            href="#"
            className="transition hover:text-[#E7D4BB]"
          >
            Features
          </a>

          <a
            href="#"
            className="transition hover:text-[#E7D4BB]"
          >
            Contact
          </a>

        </div>

      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-[#857861]/20 pt-6 text-xs text-[#857861]">
        © 2026 Intervue-X. Built for better interviews.
      </div>

    </footer>
  );
}