"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Tentang", href: "#about" },
  { name: "Jenjang", href: "#facilities" },
  { name: "Nilai", href: "#values" },
  { name: "Aktivitas", href: "#activities" },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-gray-900/95 backdrop-blur-md shadow-lg"
          : "bg-gray-900/80 backdrop-blur-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            className="text-white font-bold text-xl md:text-2xl tracking-tight"
            style={{ fontFamily: "var(--font-plus-jakarta)" }}
          >
            <img src="/logo-ypab.png" alt="SMK Advent Batam" className="h-12 md:h-16" />
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                className="text-white/80 hover:text-white transition-colors font-medium text-sm"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="px-5 py-2 border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-gray-900 transition-all duration-200 text-sm">
              Masuk Portal
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.href)}
                  className="text-white/80 hover:text-white transition-colors font-medium text-left py-2"
                >
                  {link.name}
                </button>
              ))}
              <button className="mt-2 px-5 py-2 border-2 border-white text-white rounded-lg font-medium hover:bg-white hover:text-gray-900 transition-all duration-200 text-center text-sm">
                Masuk Portal
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
