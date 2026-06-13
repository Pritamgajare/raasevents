"use client";

import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: "✦",
    title: "Weddings",
    desc: "From intimate ceremonies to grand celebrations, we craft weddings that reflect your love story with unparalleled elegance.",
    tags: ["Venue Decor", "Floral Design", "Lighting"],
  },
  {
    icon: "◈",
    title: "Corporate Events",
    desc: "Elevate your brand with meticulously planned corporate events that leave a lasting impression on every attendee.",
    tags: ["Conferences", "Product Launches", "Galas"],
  },
  {
    icon: "❋",
    title: "Cultural Celebrations",
    desc: "We honour tradition while adding a contemporary touch — bringing Garba, Navratri, and festive events to life.",
    tags: ["Navratri", "Garba Nights", "Festivals"],
  },
  {
    icon: "◇",
    title: "Social Gatherings",
    desc: "Birthdays, anniversaries, and milestone celebrations curated with warmth, creativity, and attention to every detail.",
    tags: ["Birthdays", "Anniversaries", "Reunions"],
  },
  {
    icon: "✧",
    title: "Destination Events",
    desc: "We take your dream event beyond borders — seamless planning, stunning locations, unforgettable experiences.",
    tags: ["Travel", "Logistics", "Luxury Stays"],
  },
  {
    icon: "❖",
    title: "Décor & Styling",
    desc: "Our in-house design team transforms any space into a breathtaking setting — florals, draping, lighting, and more.",
    tags: ["Floral", "Draping", "Installations"],
  },
];

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function Services() {
  const { ref, inView } = useInView();

  return (
    <section id="services" className="py-28 px-6 relative overflow-hidden" style={{ background: "#080808" }}>
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,168,76,0.03) 0%, transparent 70%)" }}
      />

      <div style={{ maxWidth: '1152px', margin: '0 auto' }} ref={ref}>
        {/* Section header */}
        <div className={`text-center mb-20 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <p className="text-[#6B5C3A] text-[10px] tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: "'Raleway', sans-serif" }}>
            What We Offer
          </p>
          <h2 className="font-cinzel text-4xl md:text-5xl gold-text font-semibold tracking-wider mb-6"
            style={{ fontFamily: "'Cinzel', serif" }}>
            Our Services
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <svg width="16" height="16" viewBox="0 0 16 16"><polygon points="8,0 10,6 16,6 11,10 13,16 8,12 3,16 5,10 0,6 6,6" fill="#C9A84C" /></svg>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <p className="text-[#B8A878] text-base max-w-xl mx-auto leading-relaxed font-cormorant text-lg italic"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Every event is a canvas. We paint it with precision, passion, and purpose.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`group relative p-8 transition-all duration-700 cursor-pointer ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${i * 80}ms`,
                background: "linear-gradient(145deg, #111111, #0e0e0e)",
                border: "1px solid rgba(201,168,76,0.12)",
              }}
            >
              {/* Hover gold border */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
                style={{ border: "1px solid rgba(201,168,76,0.4)", boxShadow: "inset 0 0 30px rgba(201,168,76,0.04)" }}
              />

              {/* Corner accent */}
              <div className="absolute top-0 left-0 w-5 h-5 border-t border-l border-[#C9A84C]/30 group-hover:border-[#C9A84C]/70 transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[#C9A84C]/30 group-hover:border-[#C9A84C]/70 transition-colors duration-300" />

              {/* Icon */}
              <div className="text-3xl gold-text mb-5 font-light" style={{ fontFamily: "'Cinzel', serif" }}>
                {s.icon}
              </div>

              <h3 className="font-cinzel text-lg gold-text tracking-widest mb-3"
                style={{ fontFamily: "'Cinzel', serif" }}>
                {s.title}
              </h3>

              <p className="text-[#8A7A5A] text-sm leading-relaxed mb-5"
                style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300 }}>
                {s.desc}
              </p>

              <div className="flex flex-wrap gap-2">
                {s.tags.map((tag) => (
                  <span key={tag}
                    className="text-[9px] tracking-[0.15em] uppercase px-3 py-1 text-[#6B5C3A] group-hover:text-[#C9A84C]/70 transition-colors duration-300"
                    style={{ border: "1px solid rgba(201,168,76,0.15)", fontFamily: "'Raleway', sans-serif" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}