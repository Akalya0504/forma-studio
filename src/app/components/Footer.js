import { ArrowUpRight, Shapes, MoveUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#111111] px-6 pb-8 pt-20 text-white md:px-16">

      {/* Big closing statement */}
      <div className="mb-16">
        <p className="mb-5 text-xs font-semibold tracking-[0.3em] text-lime-400">
          HAVE A PROJECT IN MIND?
        </p>

        <h2 className="max-w-5xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
          LET'S MAKE
          <br />
          IT <span className="text-lime-400">HAPPEN.</span>
        </h2>

        <a
          href="mailto:hello@formastudio.com"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-lime-400 px-7 py-4 font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-white"
        >
          Start a conversation
          <ArrowUpRight size={20} />
        </a>
      </div>

      {/* Footer content */}
      <div className="grid gap-12 border-t border-white/15 py-12 md:grid-cols-3">

        {/* Brand */}
        <div>
          <a href="#home" className="inline-flex items-center gap-3">
            <div className="rounded-xl bg-lime-400 p-2 text-black">
              <Shapes size={25} />
            </div>

            <span className="text-3xl font-bold tracking-tight">
              FORMA<span className="text-lime-400">.</span>
            </span>
          </a>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-400">
            Creating meaningful digital experiences through creativity,
            technology and thoughtful design.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="mb-6 text-xs font-semibold tracking-[0.2em] text-gray-500">
            EXPLORE
          </h3>

          <div className="flex flex-col items-start gap-4 text-sm text-gray-300">
            <a href="#home" className="transition hover:translate-x-1 hover:text-lime-400">
              Home
            </a>
            <a href="#services" className="transition hover:translate-x-1 hover:text-lime-400">
              Services
            </a>
            <a href="#portfolio" className="transition hover:translate-x-1 hover:text-lime-400">
              Our Work
            </a>
            <a href="#contact" className="transition hover:translate-x-1 hover:text-lime-400">
              Contact
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-6 text-xs font-semibold tracking-[0.2em] text-gray-500">
            LET'S CONNECT
          </h3>

          <a
            href="mailto:hello@formastudio.com"
            className="group inline-flex items-center gap-2 text-lg font-medium transition hover:text-lime-400"
          >
            hello@formastudio.com
            <MoveUpRight
              size={18}
              className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
<div className="mt-7 flex items-center gap-3">

 {/* Instagram */}
<a href="#contact" aria-label="Instagram"
  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-lime-400 hover:text-black">
  <svg viewBox="0 0 24 24" width="21" height="21" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="18" cy="6" r="1" fill="currentColor" stroke="none" />
  </svg>
</a>

{/* Dribbble */}
<a href="#contact" aria-label="Dribbble"
  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-lime-400 hover:text-black">
  <svg viewBox="0 0 24 24" width="21" height="21" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
    <circle cx="12" cy="12" r="9" />
    <path d="M7 4.5c4 4 7 9 9 15M3.5 10c5 1 11 0 16-3M5 18c3-4 8-6 15-5" />
  </svg>
</a>

  <a href="#contact" aria-label="LinkedIn"
    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-lg font-bold text-white transition hover:bg-lime-400 hover:text-black">
    in
  </a>

 
</div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex flex-col gap-4 border-t border-white/10 pt-7 text-xs text-gray-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 FORMA Studio. All rights reserved.</p>

        <a href="#home" className="flex items-center gap-2 transition hover:text-lime-400">
          BACK TO TOP
          <ArrowUpRight size={14} />
        </a>

        <p>Designed with creativity. Built with purpose.</p>
      </div>

    </footer>
  );
}
