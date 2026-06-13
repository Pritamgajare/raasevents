"use client";

import { useEffect, useRef, useState } from "react";

function useInView(threshold = 0.1) {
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

function CountUp({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView(0.3);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / 50;
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 30);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

const stats = [
  { value: 500, suffix: "+", label: "Events Crafted" },
  { value: 12, suffix: "+", label: "Years of Excellence" },
  { value: 98, suffix: "%", label: "Client Satisfaction" },
  { value: 50, suffix: "+", label: "Expert Team Members" },
];

const values = [
  { icon: "✦", title: "Precision", desc: "Every detail planned to perfection — nothing is left to chance." },
  { icon: "◈", title: "Elegance", desc: "Aesthetic sophistication woven into everything we create." },
  { icon: "❋", title: "Passion", desc: "We pour heart and soul into every event we touch." },
];

export default function About() {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="py-28 px-6 relative overflow-hidden"
      style={{ background: "linear-gradient(180deg, #080808 0%, #050505 100%)" }}>

      {/* Decorative gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)" }}
      />

      <div style={{ maxWidth: '1152px', margin: '0 auto' }} ref={ref}>
        {/* Section label */}
        <div className={`text-center mb-20 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <p className="text-[#6B5C3A] text-[10px] tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: "'Raleway', sans-serif" }}>
            Our Story
          </p>
          <h2 className="font-cinzel text-4xl md:text-5xl gold-text font-semibold tracking-wider mb-6"
            style={{ fontFamily: "'Cinzel', serif" }}>
            About Raas Events
          </h2>
          <div className="flex items-center justify-center gap-3">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <svg width="16" height="16" viewBox="0 0 16 16"><polygon points="8,0 10,6 16,6 11,10 13,16 8,12 3,16 5,10 0,6 6,6" fill="#C9A84C" /></svg>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
        </div>

        {/* Two column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left — story text */}
          <div className={`transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}>
            <p className="font-cormorant text-2xl italic text-[#C9A84C] leading-relaxed mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              "We don't just plan events — we sculpt experiences that echo in memory forever."
            </p>
            <p className="text-[#8A7A5A] text-sm leading-loose mb-5"
              style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300 }}>
              Founded with a vision to redefine event management in India, Raas Events has grown into one of the most trusted names in luxury event planning. Our roots are deeply embedded in the rich cultural tapestry of Gujarat, and we bring that heritage — vibrant, soulful, and celebratory — to every event we design.
            </p>
            <p className="text-[#8A7A5A] text-sm leading-loose mb-8"
              style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300 }}>
              From sprawling wedding celebrations and corporate galas to intimate cultural evenings, our dedicated team blends traditional artistry with modern sophistication to create moments that move people.
            </p>

            {/* Values */}
            <div className="space-y-4">
              {values.map((v, i) => (
                <div key={v.title}
                  className={`flex items-start gap-4 transition-all duration-500 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
                  style={{ transitionDelay: `${300 + i * 100}ms` }}>
                  <span className="text-[#C9A84C] text-lg mt-0.5">{v.icon}</span>
                  <div>
                    <span className="font-cinzel text-sm gold-text tracking-widest mr-3" style={{ fontFamily: "'Cinzel', serif" }}>
                      {v.title}
                    </span>
                    <span className="text-[#6B5C3A] text-xs" style={{ fontFamily: "'Raleway', sans-serif" }}>
                      — {v.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — decorative box */}
          <div className={`transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
            <div className="relative p-10"
              style={{
                background: "linear-gradient(145deg, #111111, #0d0d0d)",
                border: "1px solid rgba(201,168,76,0.2)",
              }}>
              {/* Corner ornaments */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#C9A84C]/50" />
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-[#C9A84C]/50" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-[#C9A84C]/50" />
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#C9A84C]/50" />

              <div className="text-center mb-8">
                <div className="font-cinzel text-6xl gold-shimmer font-bold mb-2"
                  style={{ fontFamily: "'Cinzel', serif" }}>
                  RE
                </div>
                <div className="gold-line w-24 mx-auto" />
                <p className="font-cormorant text-lg italic text-[#B8A878] mt-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Raas Events
                </p>
              </div>

              <div className="space-y-4 text-center">
                <p className="text-[#6B5C3A] text-xs tracking-widest uppercase"
                  style={{ fontFamily: "'Raleway', sans-serif" }}>
                  Est. 2012 · Ahmedabad, Gujarat
                </p>
                <div className="gold-line" />
                <p className="text-[#8A7A5A] text-xs leading-relaxed"
                  style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 300 }}>
                  Bringing the joy of celebration to every occasion with grace, grandeur, and genuine care.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          {stats.map((s) => (
            <div key={s.label}
              className="text-center p-8 group"
              style={{
                background: "linear-gradient(145deg, #111, #0e0e0e)",
                border: "1px solid rgba(201,168,76,0.12)",
              }}>
              <div className="font-cinzel text-4xl font-bold gold-shimmer mb-2"
                style={{ fontFamily: "'Cinzel', serif" }}>
                <CountUp target={s.value} suffix={s.suffix} />
              </div>
              <div className="gold-line w-12 mx-auto mb-3" />
              <p className="text-[#6B5C3A] text-[10px] tracking-[0.2em] uppercase"
                style={{ fontFamily: "'Raleway', sans-serif" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}