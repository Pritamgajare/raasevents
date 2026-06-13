"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { X, Lock, User, Eye, EyeOff } from "lucide-react";

interface LoginModalProps {
  open: boolean;
  onClose: () => void;
}

export default function LoginModal({ open, onClose }: LoginModalProps) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setVisible(true);
      setError("");
      setUsername("");
      setPassword("");
    } else {
      const t = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Please enter both username and password.");
      return;
    }
    setLoading(true);
    setError("");
    await new Promise((r) => setTimeout(r, 800));
    if (username === "admin" && password === "12345") {
      localStorage.setItem("adminLoggedIn", "true");
      onClose();
      router.push("/admin");
    } else {
      setError("Invalid credentials. Please try again.");
      setLoading(false);
    }
  };

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center modal-backdrop transition-opacity duration-300 ${
        open ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={`relative w-full max-w-md mx-4 transition-all duration-300 ${
          open ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
        style={{
          background: "linear-gradient(145deg, #0f0f0f, #151515)",
          border: "1px solid rgba(201,168,76,0.3)",
          borderRadius: "2px",
          boxShadow: "0 0 60px rgba(201,168,76,0.08), 0 32px 64px rgba(0,0,0,0.8)",
        }}
      >
        {/* Top gold line */}
        <div className="gold-line" />

        {/* Corner ornaments */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-[#C9A84C]/50" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-[#C9A84C]/50" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-[#C9A84C]/50" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-[#C9A84C]/50" />

        <div className="p-10">
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-[#6B5C3A] hover:text-[#C9A84C] transition-colors"
          >
            <X size={18} />
          </button>

          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(201,168,76,0.1)",
                  border: "1px solid rgba(201,168,76,0.3)",
                }}
              >
                <Lock size={20} className="text-[#C9A84C]" />
              </div>
            </div>
            <h2
              className="font-cinzel text-xl tracking-[0.2em] gold-text mb-2"
              style={{ fontFamily: "'Cinzel', serif" }}
            >
              ADMIN PORTAL
            </h2>
            <div className="gold-line w-24 mx-auto" />
            <p
              className="text-[#6B5C3A] text-xs tracking-widest mt-3 uppercase"
              style={{ fontFamily: "'Raleway', sans-serif" }}
            >
              Authorised Access Only
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div className="relative">
              <User
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B5C3A]"
              />
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="input-gold w-full pl-10 pr-4 py-3 text-sm rounded-sm tracking-wide"
              />
            </div>

            <div className="relative">
              <Lock
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B5C3A]"
              />
              <input
                type={showPass ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                className="input-gold w-full pl-10 pr-11 py-3 text-sm rounded-sm tracking-wide"
              />
              <button
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6B5C3A] hover:text-[#C9A84C] transition-colors"
              >
                {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            {error && (
              <p
                className="text-red-400/80 text-xs text-center tracking-wide py-1"
                style={{ fontFamily: "'Raleway', sans-serif" }}
              >
                {error}
              </p>
            )}

            <button
              onClick={handleLogin}
              disabled={loading}
              className="btn-gold w-full py-3.5 rounded-sm text-xs tracking-[0.2em] uppercase mt-2 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-3.5 w-3.5" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                  </svg>
                  Verifying...
                </>
              ) : (
                "Enter Portal"
              )}
            </button>
          </div>
        </div>

        {/* Bottom gold line */}
        <div className="gold-line" />
      </div>
    </div>
  );
}