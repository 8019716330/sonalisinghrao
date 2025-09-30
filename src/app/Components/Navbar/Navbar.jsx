"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import WhatsAppButton from "../Whatsapp/Whatsapp";
import { FaInstagram, FaYoutube } from "react-icons/fa";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("menu");
  const [lastScrollY, setLastScrollY] = useState(0);
  const [showNavbar, setShowNavbar] = useState(true);
  const navbarRef = useRef(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== "undefined") {
        if (window.scrollY > 100) {
          setShowNavbar(window.scrollY < lastScrollY);
        } else {
          setShowNavbar(true);
        }
        setLastScrollY(window.scrollY);
      }
    };
    window.addEventListener("scroll", controlNavbar);
    return () => window.removeEventListener("scroll", controlNavbar);
  }, [lastScrollY]);

  const navLinks = [
    { name: "HOME", href: "/" },
    { name: "ABOUT ME", href: "#About" },
    { name: "PRODUCTS", href: "#Prods", hasDropdown: true },
    { name: "GALLERY", href: "gallery" },
    { name: "CONTACT", href: "contact" },
  ];

  const categories = [
    { name: "All Products", href: "/all-products" },
    { name: "Side Table", href: "/side-table" },
    { name: "Center Table", href: "/center-table" },
    { name: "Dining Table", href: "/dining-table" },
    { name: "Conference Table", href: "/conference-table" },
    { name: "Wall Arts", href: "/wall-arts" },
    { name: "Clocks", href: "/clocks" },
    { name: "Sculptures", href: "/sculptures" },
  ];

  return (
    <>
      {/* Navbar */}
      <div
        ref={navbarRef}
        className={`w-full fixed top-0 left-0 z-40 transition-transform duration-300 
          bg-gradient-to-r from-[#5a6b4a] to-[#6c7d5c]
          ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}
      >
        {/* Top Social Icons */}
        <div className="flex justify-start gap-4 text-sm px-6 py-2">
          <Link
            href="https://www.instagram.com/sonalisinghrao/"
            className="p-2 rounded-full bg-[#F7EFE2] text-pink-600 shadow-[0_0_8px_rgba(0,0,0,0.2)] hover:scale-110 transition-transform border border-gray-300"
            aria-label="Instagram"
          >
            <FaInstagram />
          </Link>

          <Link
            href="https://www.youtube.com/@sonalisinghrao4834"
            className="p-2 rounded-full bg-[#F7EFE2] text-red-600 shadow-[0_0_8px_rgba(0,0,0,0.2)] hover:scale-110 transition-transform border border-gray-300"
            aria-label="YouTube"
          >
            <FaYoutube />
          </Link>
        </div>

        {/* Main Navbar */}
        <div className="flex justify-between items-center px-6 py-4">
          {/* Hamburger (mobile only) */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="hover:opacity-80 text-white/90 md:hidden"
          >
            <Menu size={26} />
          </button>

          {/* Brand Title */}
          <div className="flex-1 flex justify-center md:justify-start items-center">
            <Link
              href="/"
              className="text-2xl font-bold tracking-wider text-white drop-shadow-[0_0_6px_rgba(0,0,0,0.3)] hover:opacity-90 transition"
            >
              SONALISINGHRAO
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex gap-8 text-white font-semibold relative">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link
                    href={link.href}
                    className="hover:text-white hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.3)] transition"
                  >
                    {link.name}
                  </Link>
                  {dropdownOpen && (
                    <div className="absolute left-0 mt-1 w-56 bg-white/95 backdrop-blur-lg border border-gray-300 rounded-lg shadow-lg py-2 z-50">
                      {categories.map((cat) => (
                        <Link
                          key={cat.name}
                          href={cat.href}
                          className="block px-4 py-2 text-sm text-gray-800 hover:text-gray-900 hover:bg-gray-100 uppercase transition"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-white hover:drop-shadow-[0_0_6px_rgba(255,255,255,0.3)] transition"
                >
                  {link.name}
                </Link>
              )
            )}
          </div>
        </div>
      </div>

      {/* Sidebar (mobile menu) */}
      <div
        className={`fixed inset-0 z-50 transform transition-transform duration-300 md:hidden ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black/30"
          onClick={() => setSidebarOpen(false)}
        ></div>

        {/* Sidebar Panel */}
        <div className="bg-[#F7EFE2] relative backdrop-blur-lg border-r border-gray-300 w-80 h-full shadow-[0_0_20px_rgba(0,0,0,0.25)] flex flex-col">
          {/* Header Tabs */}
          <div className="flex justify-between items-center border-b border-gray-300 px-5 py-4">
            <div className="flex gap-6 font-semibold text-sm text-black">
              <button
                className={`pb-1 transition-colors ${
                  activeTab === "menu"
                    ? "border-b-2 border-white text-black"
                    : "hover:text-gray-900"
                }`}
                onClick={() => setActiveTab("menu")}
              >
                MENU
              </button>
              <button
                className={`pb-1 transition-colors ${
                  activeTab === "categories"
                    ? "border-b-2 border-white text-black"
                    : "hover:text-gray-500"
                }`}
                onClick={() => setActiveTab("categories")}
              >
                CATEGORIES
              </button>
            </div>
            <button
              onClick={() => setSidebarOpen(false)}
              className="border-black text-black"
            >
              <X size={22} />
            </button>
          </div>

          {/* Sidebar Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <ul className="space-y-4 text-black">
              {(activeTab === "menu" ? navLinks : categories).map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="block hover:text-gray-500 px-3 py-2 uppercase transition"
                    onClick={() => setSidebarOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* WhatsApp Button */}
      <WhatsAppButton />
    </>
  );
}