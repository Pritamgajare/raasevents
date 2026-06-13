"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import LoginModal from "./Loginmodal";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-black/90 backdrop-blur-md border-b border-[#C9A84C]/20 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo — top left */}
          <a href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo.png"
                alt="Raas Events"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block">
              <div
                className="font-cinzel text-lg font-semibold gold-text leading-none tracking-widest"
                style={{ fontFamily: "'Cinzel', serif" }}
              >
                RAAS
              </div>
              <div
                className="text-[10px] tracking-[0.3em] text-[#B8A878] uppercase"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                Events
              </div>
            </div>
          </a>

          {/* Nav links — center */}
          <nav className="hidden md:flex items-center gap-8">
            {["Home", "Services", "Gallery", "About", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#B8A878] hover:text-[#F5D98B] transition-colors duration-200 text-sm tracking-widest uppercase"
                style={{ fontFamily: "'Raleway', sans-serif", fontWeight: 500 }}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Admin login button */}
          <button
            onClick={() => setLoginOpen(true)}
            className="btn-gold px-5 py-2.5 rounded-sm text-xs tracking-[0.15em] uppercase cursor-pointer"
          >
            Admin Portal
          </button>
        </div>
      </header>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}