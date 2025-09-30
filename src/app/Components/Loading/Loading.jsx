"use client";
import { useEffect, useState } from "react";

export default function Loading() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setLoading(false), 800);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!loading) return null;

  return (
    <div
      className={`fixed inset-0 flex flex-col items-center justify-center 
        bg-gradient-to-br from-sky-100 via-peach-200 to-pink-50 
        z-50 transition-all duration-700 backdrop-blur-md
        ${fadeOut ? "opacity-0 scale-105" : "opacity-100 scale-100"}`}
    >
      {/* Resin Orb Spinner with new colors and subtle black accents */}
      <div className="relative w-28 h-28 mb-6">
        <div className="absolute inset-0 rounded-full 
          bg-gradient-to-tr from-sky-400 via-pink-300 to-mocha-green 
          shadow-[0_0_25px_rgba(135,206,235,0.5),inset_0_0_15px_rgba(0,0,0,0.1)] animate-spin-slow"></div>
        <div className="absolute inset-3 rounded-full bg-white/10 border-2 border-black shadow-inner shadow-black/10 animate-soft-glow"></div>
      </div>

      {/* Brand shimmer text with black shadow for depth */}
      <h1 className="text-2xl sm:text-3xl font-bold tracking-widest relative">
        <span className="animate-shimmer bg-gradient-to-r from-gray-900 via-black to-peach-400 bg-[length:200%_100%] text-transparent bg-clip-text drop-shadow-[0_0_12px_#87CEEB,0_2px_4px_rgba(0,0,0,0.1)]">
          SONALISINGHRAO
        </span>
      </h1>

      {/* Drip effect with subtle black shadow */}
      <div className="mt-8 w-2 h-10 bg-gradient-to-b from-sky-400 to-pink-300 rounded-full animate-drip shadow-[0_0_12px_#87CEEB,0_2px_4px_rgba(0,0,0,0.2)]"></div>

      {/* Loading text with black shadow for better readability */}
      <p className="mt-6 text-sm tracking-[0.3em] text-sky-700 font-medium animate-soft-blink drop-shadow-[0_0_6px_#87CEEB,0_1px_2px_rgba(0,0,0,0.15)]">
        LOADING
      </p>

      {/* Subtle black border around the entire loading screen */}
      <div className="absolute inset-0 pointer-events-none border-[12px] border-black/5 rounded-lg"></div>
    </div>
  );
}