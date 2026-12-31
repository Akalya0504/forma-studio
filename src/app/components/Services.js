
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Palette,
  Code2,
  Fingerprint,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "UI/UX Design",
    subtitle: "Design with purpose.",
    description:
      "We create intuitive and engaging digital experiences that put users first.",
    icon: Palette,
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "02",
    title: "Web Development",
    subtitle: "Built for the future.",
    description:
      "We build responsive, high-performance websites that bring ideas to life.",
    icon: Code2,
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "03",
    title: "Branding",
    subtitle: "Make it memorable.",
    description:
      "We create memorable brand identities that make businesses stand out.",
    icon: Fingerprint,
   image:
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85",
  },
  {
    number: "04",
    title: "Digital Marketing",
    subtitle: "Grow with creativity.",
    description:
      "We help brands grow through creative and strategic digital campaigns.",
    icon: TrendingUp,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85",
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [flipped, setFlipped] = useState([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  function toggleCard(number) {
    setFlipped((current) =>
      current.includes(number)
        ? current.filter((item) => item !== number)
        : [...current, number]
    );
  }

  return (
    <section
      id="services"
      ref={sectionRef}
      className="overflow-hidden bg-[#171717] px-6 py-28 md:px-16"
    >
      <div
        className={`mx-auto mb-16 max-w-7xl transition-all duration-1000 ${
          visible
            ? "translate-y-0 opacity-100"
            : "translate-y-12 opacity-0"
        }`}
      >
        <div className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-lime-400">
          <Sparkles size={17} />
          What We Create
        </div>

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <h2 className="text-5xl font-black leading-tight tracking-tight text-white md:text-7xl">
              Ideas into
              <br />
              <span className="text-lime-400">experiences.</span>
            </h2>
          </div>

          <div className="max-w-md">
            <p className="text-lg leading-8 text-gray-300">
              We combine creativity, technology and strategy
              to build digital experiences that make brands
              impossible to ignore.
            </p>
            <p className="mt-4 text-sm font-semibold tracking-wider text-lime-400">
              FOUR WAYS WE MAKE AN IMPACT →
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2">
        {services.map((service, index) => {
          const Icon = service.icon;
          const isFlipped = flipped.includes(service.number);

          return (
            <button
              key={service.number}
              type="button"
              onClick={() => toggleCard(service.number)}
              aria-pressed={isFlipped}
              aria-label={`${service.title} service details`}
              className={`service-flip-card text-left ${
                visible ? "service-visible" : ""
              } ${isFlipped ? "service-is-flipped" : ""}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <div className="service-flip-inner">

                {/* Front of card */}
                <div className="service-front">
                  <img
                    src={service.image}
                    alt=""
                    className="service-background"
                  />

                  <div className="service-overlay" />

                  <div className="relative z-10 flex h-full flex-col justify-between p-7 md:p-9">
                    <div className="flex items-start justify-between">
                      <span className="rounded-full border border-white/30 px-4 py-2 text-xs font-semibold tracking-widest text-white backdrop-blur-md">
                        SERVICE / {service.number}
                      </span>

                      <div className="rounded-2xl bg-lime-400 p-3 text-[#111111]">
                        <Icon size={27} strokeWidth={1.8} />
                      </div>
                    </div>

                    <div>
                      <p className="mb-3 text-sm font-medium tracking-widest text-lime-300">
                        {service.subtitle}
                      </p>

                      <h3 className="text-3xl font-bold text-white md:text-4xl">
                        {service.title}
                      </h3>

                      <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-white">
                        Discover service
                        <ArrowUpRight size={19} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Back of card */}
                <div className="service-back">
                  <div className="flex h-full flex-col justify-between bg-[#c5f36b] p-8 text-[#111111] md:p-10">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold tracking-widest">
                        FORMA / {service.number}
                      </span>
                      <Icon size={34} strokeWidth={1.5} />
                    </div>

                    <div>
                      <p className="mb-3 text-sm font-bold uppercase tracking-widest">
                        {service.subtitle}
                      </p>

                      <h3 className="mb-5 text-3xl font-black md:text-4xl">
                        {service.title}
                      </h3>

                      <p className="max-w-sm text-base leading-7">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-bold">
                      Tap to go back
                      <ArrowUpRight size={19} />
                    </div>
                  </div>
                </div>

              </div>
            </button>
          );
        })}
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-white/10 pt-7">
        <p className="text-center text-sm tracking-wide text-gray-400">
          GOOD DESIGN IS GOOD BUSINESS.{" "}
          <span className="text-lime-400">
            LET'S CREATE SOMETHING GREAT.
          </span>
        </p>
      </div>
    </section>
  );
}
