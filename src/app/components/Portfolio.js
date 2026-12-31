
"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Lumina Beauty",
    category: "Branding / Web Design",
    description: "A fresh digital identity for a modern beauty brand.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=85",
    label: "LUMINA",
    subtitle: "Beauty in simplicity.",
  },
  {
    number: "02",
    title: "Northline Studio",
    category: "UI/UX / Development",
    description: "A clean and sophisticated website for an architecture studio.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    label: "NORTHLINE",
    subtitle: "Spaces that inspire.",
  },
  {
    number: "03",
    title: "Mono Coffee",
    category: "Branding / Digital",
    description: "A bold online presence for a specialty coffee brand.",
    image:
      "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=900&q=85",
    label: "MONO.",
    subtitle: "Coffee. Culture. Community.",
  },
];

export default function Portfolio() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState([]);
  const [flipped, setFlipped] = useState([]);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll(".reveal-card");

    if (!cards) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);

            setVisible((previous) =>
              previous.includes(index)
                ? previous
                : [...previous, index]
            );

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    cards.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  function toggleCard(index) {
    setFlipped((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  }

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="bg-[#111111] px-6 py-24 md:px-16"
    >
      <div className="mb-14">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-lime-400">
          Selected Projects
        </p>

        <h2 className="text-4xl font-bold md:text-6xl">
          Our <span className="text-lime-400">Work.</span>
        </h2>

        <p className="mt-5 max-w-md leading-7 text-gray-400">
          A selection of creative projects built with purpose,
          passion and attention to detail.
        </p>
      </div>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <button
            key={project.number}
            type="button"
            data-index={index}
            onClick={() => toggleCard(index)}
            aria-label={`${flipped.includes(index) ? "Show front of" : "Flip"} ${project.title} card`}
            aria-pressed={flipped.includes(index)}
            className={`project-card reveal-card w-full text-left ${
              visible.includes(index) ? "is-visible" : ""
            } ${flipped.includes(index) ? "is-flipped" : ""}`}
          >
            <div className="project-card-inner">

              {/* FRONT OF CARD */}
              <div className="project-card-front overflow-hidden rounded-2xl border border-white/10 bg-[#202020]">
                <div className="project-image-container">
                  <img
                    src={project.image}
                    alt={`${project.title} project`}
                    className="project-photo"
                  />

                  <span className="project-number">
                    {project.number}
                  </span>
                </div>

                <div className="p-6">
                  <p className="mb-2 text-xs uppercase tracking-widest text-lime-400">
                    {project.category}
                  </p>

                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-semibold text-white">
                      {project.title}
                    </h3>

                    <ArrowUpRight
                      size={24}
                      className="text-lime-400"
                    />
                  </div>

                  <p className="mt-3 text-sm text-gray-400">
                    Hover or tap to explore
                  </p>
                </div>
              </div>

              {/* BACK OF CARD */}
              <div className="project-card-back rounded-2xl border border-lime-400/40 bg-[#202020] p-8">
                <span className="text-sm tracking-widest text-lime-400">
                  PROJECT {project.number}
                </span>

                <h3 className="mt-8 text-3xl font-bold text-white">
                  {project.label}
                </h3>

                <p className="mt-3 text-sm text-lime-400">
                  {project.subtitle}
                </p>

                <div className="my-8 h-px bg-white/20" />

                <p className="leading-7 text-gray-300">
                  {project.description}
                </p>

                <p className="mt-10 text-sm text-lime-400">
                  Tap to flip back ↻
                </p>
              </div>

            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
