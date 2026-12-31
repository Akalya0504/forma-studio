
"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight, Shapes } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "Work", href: "#portfolio" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#111111]/85 backdrop-blur-xl">
      <nav className="flex w-full items-center justify-between px-5 py-4 md:px-10 lg:px-16">

        <a href="#home" className="group flex items-center gap-3"
          onClick={() => setMenuOpen(false)}>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c5f36b] text-[#111111] transition-transform duration-300 group-hover:rotate-12">
            <Shapes size={25} strokeWidth={2.2} />
          </div>

          <div>
            <h1 className="text-2xl font-black tracking-[0.16em] text-white">
              FORMA<span className="text-[#c5f36b]">.</span>
            </h1>
            <p className="text-[9px] font-semibold tracking-[0.25em] text-gray-400">
              CREATIVE DIGITAL STUDIO
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-9 md:flex">
          {links.map((link) => (
            <a key={link.name} href={link.href}
              className="relative py-2 text-sm font-medium text-gray-300 transition-colors duration-300 hover:text-[#c5f36b] nav-line">
              {link.name}
            </a>
          ))}

          <a href="#contact"
            className="flex items-center gap-2 rounded-full bg-[#c5f36b] px-5 py-3 text-sm font-bold text-[#111111] transition-all hover:bg-white hover:gap-3">
            Let's Talk <ArrowUpRight size={17} />
          </a>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg border border-white/20 p-2 text-white md:hidden"
          aria-label="Toggle navigation menu">
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/10 bg-[#171717] px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a key={link.name} href={link.href}
                onClick={() => setMenuOpen(false)}
                className="relative w-fit py-1 text-base font-medium text-white transition-colors hover:text-[#c5f36b] nav-line">
                {link.name}
              </a>
            ))}

            <a href="#contact" onClick={() => setMenuOpen(false)}
              className="flex w-fit items-center gap-2 rounded-full bg-[#c5f36b] px-5 py-3 font-bold text-[#111111]">
              Start a Project <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
