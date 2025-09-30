"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";

const HeroPage = () => {
  const [screenSize, setScreenSize] = useState("desktop");

  useEffect(() => {
    const checkDevice = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setScreenSize("mobile");
      } else if (width >= 768 && width < 1024) {
        setScreenSize("tablet");
      } else {
        setScreenSize("desktop");
      }
    };

    // Check on initial load
    checkDevice();

    // Add event listener for window resize
    window.addEventListener('resize', checkDevice);

    // Cleanup
    return () => window.removeEventListener('resize', checkDevice);
  }, []);

  const getVideoSource = () => {
    switch(screenSize) {
      case "mobile":
        return "/mb.mp4";
      case "tablet":
        return "/tb.mp4"; // Add your tablet video path
      case "desktop":
        return "/sonali.mp4";
      default:
        return "/sonali.mp4";
    }
  };

  return (
    <div className="mt-[50px] relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Add font to head or use a web font */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&display=swap');
        .cursive-elegant {
          font-family: 'Dancing Script', cursive;
          font-weight: 500;
        }
      `}</style>

      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover"
          style={{
            minWidth: '100%',
            minHeight: '100%',
            width: 'auto',
            height: 'auto',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)'
          }}
          key={screenSize} // This forces re-render when screen size changes
        >
          <source src={getVideoSource()} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/20 via-pink-900/15 to-peach-900/10"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4 py-20 w-full max-w-6xl mx-auto">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl mb-4 md:mb-6 tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
          <span className="cursive-elegant text-4xl sm:text-5xl md:text-6xl lg:text-7xl block">
            Custom Resin Arts by
          </span>
          <span className="text-sky-300 mt-2 block text-2xl sm:text-3xl md:text-4xl lg:text-5xl cursive-elegant">
            Sonali Singh Rao
          </span>
        </h1>
        
        <p className="text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mb-6 sm:mb-8 md:mb-10 font-semibold tracking-wide leading-relaxed text-gray-50 drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] px-2">
          Choose stunning resin art pieces and bring your imagination to life
          <br className="hidden sm:block" />
          Handmade, one of a kind resin creations
          <br className="hidden sm:block" />
          fully customizable.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full max-w-md sm:max-w-lg justify-center">
          <Link
            href="/new-arrivals"
            className="bg-[#788365] text-white py-2 sm:py-3 px-6 sm:px-8 text-sm sm:text-base md:text-lg tracking-wide transition-all duration-300 hover:from-sky-500 hover:to-pink-500 shadow-lg hover:shadow-xl border border-white/20 font-semibold text-center w-full sm:w-auto"
          >
            New Products
          </Link>
          <Link
            href="/about"
            className="bg-transparent border border-white/40 text-white py-2 sm:py-3 px-6 sm:px-8 rounded-sm text-sm sm:text-base md:text-lg tracking-wide transition-all duration-300 hover:bg-white/10 hover:border-white/60 backdrop-blur-sm text-center w-full sm:w-auto"
          >
            Learn More
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-pulse">
          <svg
            className="w-4 h-4 sm:w-5 sm:h-5 text-sky-300 drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default HeroPage;