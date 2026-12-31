import Navbar from "@/app/components/Navbar";
import Services from "@/app/components/Services";
import Portfolio from "@/app/components/Portfolio";
import Contact from "@/app/components/Contact";
import Footer from "@/app/components/Footer";
import { ArrowUpRight, Menu } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#111111] text-white">

      {/* Navbar */}
     <Navbar />

      {/* Hero Section */}
     {/* Hero Section */}

<section
  id="home"
  className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-cover bg-center px-6 py-20 md:px-16"
  style={{
    backgroundImage: `
      linear-gradient(
        90deg,
        rgba(10,10,10,0.95),
        rgba(10,10,10,0.65),
        rgba(10,10,10,0.35)
      ),
      url("https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2000&q=85")
    `,
  }}
>


        <p className="mb-6 text-sm uppercase tracking-[0.3em] text-lime-400">
          Independent Creative Digital Agency
        </p>

        <h2 className="max-w-5xl animate-pulse text-5xl font-bold leading-tight tracking-tight md:text-7xl lg:text-8xl">
          We build digital
          <br />
          experiences that
          <br />
          <span className="text-lime-400">move people.</span>
        </h2>

        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">

          <p className="max-w-md text-base leading-7 text-gray-400">
            We combine creativity, strategy and technology
            to build meaningful digital experiences for ambitious brands.
          </p>

          <a
            href="#portfolio"
            className="flex w-fit items-center gap-3 rounded-full bg-lime-400 px-7 py-4 font-semibold text-black transition hover:bg-white"
          >
            Explore Our Work
            <ArrowUpRight size={20} />
          </a>

        </div>

        <div className="mt-20 border-t border-white/20 pt-6 text-sm text-gray-500">
          Chennai · India <span className="float-right">Scroll to explore ↓</span>
        </div>

      </section>
      <Services />
    
     <Portfolio />
     <Contact />
     <Footer />
    </main>
  );
}
