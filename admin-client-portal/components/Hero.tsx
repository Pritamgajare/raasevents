"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  // Gold particle effect on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: {
      x: number; y: number; r: number;
      dx: number; dy: number; alpha: number; da: number;
    }[] = [];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        dx: (Math.random() - 0.5) * 0.3,
        dy: -Math.random() * 0.5 - 0.1,
        alpha: Math.random(),
        da: (Math.random() - 0.5) * 0.01,
      });
    }

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,168,76,${Math.max(0, Math.min(1, p.alpha))})`;
        ctx.fill();
        p.x += p.dx;
        p.y += p.dy;
        p.alpha += p.da;
        if (p.alpha <= 0 || p.alpha >= 1) p.da *= -1;
        if (p.y < 0) p.y = canvas.height;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden marble-bg"
    >
      {/* Particle canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />

      {/* Gold vignette corners */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 120% 80% at 0% 0%, rgba(201,168,76,0.07) 0%, transparent 50%), radial-gradient(ellipse 120% 80% at 100% 100%, rgba(201,168,76,0.07) 0%, transparent 50%)",
        }}
      />

      {/* Wavy gold lines — decorative SVG */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        <path
          d="M0,200 Q200,100 400,200 T800,180 T1200,200 T1440,150"
          stroke="#C9A84C"
          strokeWidth="0.8"
          fill="none"
        />
        <path
          d="M0,700 Q300,600 600,720 T1000,680 T1440,700"
          stroke="#C9A84C"
          strokeWidth="0.8"
          fill="none"
        />
        <path
          d="M-50,400 Q200,320 500,420 T1000,380 T1490,410"
          stroke="#C9A84C"
          strokeWidth="0.5"
          fill="none"
          opacity="0.5"
        />
      </svg>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Logo */}
        <div
          className={`flex justify-center mb-8 transition-all duration-1000 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-6"
          }`}
        >
          <div className="relative w-40 h-40 animate-float">
            <Image
              src="/logo.png"
              alt="Raas Events Logo"
              fill
              className="object-contain drop-shadow-2xl"
              priority
            />
          </div>
        </div>

        {/* RAAS */}
        <h1
          className={`font-cinzel text-7xl md:text-9xl font-bold gold-shimmer leading-none tracking-widest mb-1 transition-all duration-1000 delay-200 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ fontFamily: "'Cinzel', serif" }}
        >
          RAAS
        </h1>

        {/* EVENTS with lines */}
        <div
          className={`flex items-center justify-center gap-4 mb-6 transition-all duration-1000 delay-300 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-[#C9A84C]" />
          <span
            className="font-cinzel text-xl md:text-2xl tracking-[0.5em] gold-text font-medium"
            style={{ fontFamily: "'Cinzel', serif" }}
          >
            EVENTS
          </span>
          <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-[#C9A84C]" />
        </div>

        {/* Ornament */}
        <div
          className={`flex justify-center mb-8 transition-all duration-1000 delay-400 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <svg width="120" height="20" viewBox="0 0 120 20">
            <line x1="0" y1="10" x2="40" y2="10" stroke="#C9A84C" strokeWidth="0.8" opacity="0.6" />
            <circle cx="50" cy="10" r="2" fill="#C9A84C" opacity="0.8" />
            <circle cx="60" cy="10" r="3" fill="#F5D98B" />
            <circle cx="70" cy="10" r="2" fill="#C9A84C" opacity="0.8" />
            <line x1="80" y1="10" x2="120" y2="10" stroke="#C9A84C" strokeWidth="0.8" opacity="0.6" />
          </svg>
        </div>

        {/* Tagline */}
        <p
          className={`font-cormorant text-xl md:text-3xl tracking-[0.3em] text-[#B8A878] italic mb-12 transition-all duration-1000 delay-500 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Crafting Memories, Celebrating Moments.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-700 ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <a href="#services" className="btn-gold px-10 py-4 text-xs tracking-[0.2em] uppercase rounded-sm cursor-pointer inline-block text-center">
            Explore Services
          </a>
          <a
            href="#contact"
            className="px-10 py-4 text-xs tracking-[0.2em] uppercase rounded-sm cursor-pointer inline-block text-center transition-all duration-300 hover:bg-[#C9A84C]/10"
            style={{
              border: "1px solid rgba(201,168,76,0.4)",
              color: "#C9A84C",
              fontFamily: "'Cinzel', serif",
              fontWeight: 600,
              letterSpacing: "0.15em",
            }}
          >
            Contact Us
          </a>
        </div>

        {/* Scroll indicator */}
        <div
          className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-700 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <span className="text-[#6B5C3A] text-[9px] tracking-[0.3em] uppercase" style={{ fontFamily: "'Raleway', sans-serif" }}>
            Scroll
          </span>
          <div className="w-px h-10 bg-gradient-to-b from-[#C9A84C] to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
}