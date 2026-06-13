"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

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

export default function Contact() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: "", email: "", phone: "", event: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Email integration will be added later
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-28 px-6 relative overflow-hidden"
      style={{ background: "#080808" }}>

      <div className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 50% 40% at 50% 100%, rgba(201,168,76,0.04) 0%, transparent 70%)" }}
      />

      <div style={{ maxWidth: '1152px', margin: '0 auto' }} ref={ref}>
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
          <p className="text-[#6B5C3A] text-[10px] tracking-[0.4em] uppercase mb-4"
            style={{ fontFamily: "'Raleway', sans-serif" }}>
            Get In Touch
          </p>
          <h2 className="font-cinzel text-4xl md:text-5xl gold-text font-semibold tracking-wider mb-6"
            style={{ fontFamily: "'Cinzel', serif" }}>
            Contact Us
          </h2>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-20 bg-gradient-to-r from-transparent to-[#C9A84C]" />
            <svg width="16" height="16" viewBox="0 0 16 16"><polygon points="8,0 10,6 16,6 11,10 13,16 8,12 3,16 5,10 0,6 6,6" fill="#C9A84C" /></svg>
            <div className="h-px w-20 bg-gradient-to-l from-transparent to-[#C9A84C]" />
          </div>
          <p className="font-cormorant text-xl italic text-[#B8A878]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            Let us bring your vision to life. Reach out, and let's start planning.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left info */}
          <div className={`lg:col-span-2 space-y-6 transition-all duration-700 delay-100 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
            {[
              { icon: Phone, label: "Phone", value: "+91 98765 43210", sub: "Mon–Sat, 9am–7pm" },
              { icon: Mail, label: "Email", value: "hello@raasevents.in", sub: "We reply within 24 hours" },
              { icon: MapPin, label: "Office", value: "Ahmedabad, Gujarat", sub: "India" },
            ].map(({ icon: Icon, label, value, sub }) => (
              <div key={label}
                className="flex items-start gap-5 p-6 group"
                style={{
                  background: "linear-gradient(145deg, #111, #0d0d0d)",
                  border: "1px solid rgba(201,168,76,0.12)",
                }}>
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(201,168,76,0.08)",
                    border: "1px solid rgba(201,168,76,0.2)",
                  }}>
                  <Icon size={16} className="text-[#C9A84C]" />
                </div>
                <div>
                  <p className="text-[#6B5C3A] text-[9px] tracking-[0.2em] uppercase mb-1"
                    style={{ fontFamily: "'Raleway', sans-serif" }}>{label}</p>
                  <p className="text-[#E8C96A] text-sm font-medium tracking-wide"
                    style={{ fontFamily: "'Cinzel', serif" }}>{value}</p>
                  <p className="text-[#6B5C3A] text-[11px] mt-0.5"
                    style={{ fontFamily: "'Raleway', sans-serif" }}>{sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right form */}
          <div className={`lg:col-span-3 transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
            <form onSubmit={handleSubmit}
              className="p-8 space-y-4 relative"
              style={{
                background: "linear-gradient(145deg, #111, #0e0e0e)",
                border: "1px solid rgba(201,168,76,0.2)",
              }}>
              {/* Corner ornaments */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[#C9A84C]/40" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[#C9A84C]/40" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#6B5C3A] text-[9px] tracking-[0.2em] uppercase mb-2"
                    style={{ fontFamily: "'Raleway', sans-serif" }}>Your Name</label>
                  <input type="text" placeholder="Full name"
                    value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className="input-gold w-full px-4 py-3 text-sm rounded-sm" required />
                </div>
                <div>
                  <label className="block text-[#6B5C3A] text-[9px] tracking-[0.2em] uppercase mb-2"
                    style={{ fontFamily: "'Raleway', sans-serif" }}>Email</label>
                  <input type="email" placeholder="your@email.com"
                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    className="input-gold w-full px-4 py-3 text-sm rounded-sm" required />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#6B5C3A] text-[9px] tracking-[0.2em] uppercase mb-2"
                    style={{ fontFamily: "'Raleway', sans-serif" }}>Phone</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX"
                    value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                    className="input-gold w-full px-4 py-3 text-sm rounded-sm" />
                </div>
                <div>
                  <label className="block text-[#6B5C3A] text-[9px] tracking-[0.2em] uppercase mb-2"
                    style={{ fontFamily: "'Raleway', sans-serif" }}>Event Type</label>
                  <select value={form.event} onChange={e => setForm({ ...form, event: e.target.value })}
                    className="input-gold w-full px-4 py-3 text-sm rounded-sm appearance-none">
                    <option value="" style={{ background: "#111" }}>Select event type</option>
                    <option value="wedding" style={{ background: "#111" }}>Wedding</option>
                    <option value="corporate" style={{ background: "#111" }}>Corporate Event</option>
                    <option value="cultural" style={{ background: "#111" }}>Cultural Celebration</option>
                    <option value="social" style={{ background: "#111" }}>Social Gathering</option>
                    <option value="destination" style={{ background: "#111" }}>Destination Event</option>
                    <option value="other" style={{ background: "#111" }}>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[#6B5C3A] text-[9px] tracking-[0.2em] uppercase mb-2"
                  style={{ fontFamily: "'Raleway', sans-serif" }}>Tell Us About Your Event</label>
                <textarea placeholder="Share your vision, date, guest count, and any special requirements..."
                  rows={4} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  className="input-gold w-full px-4 py-3 text-sm rounded-sm resize-none" required />
              </div>

              {sent ? (
                <div className="text-center py-3 text-[#C9A84C] text-sm tracking-widest font-cinzel"
                  style={{ fontFamily: "'Cinzel', serif" }}>
                  ✦ Message Received — We'll be in touch soon.
                </div>
              ) : (
                <button type="submit"
                  className="btn-gold w-full py-4 text-xs tracking-[0.2em] uppercase rounded-sm flex items-center justify-center gap-2 cursor-pointer">
                  <Send size={14} />
                  Send Enquiry
                </button>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}