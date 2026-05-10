"use client";

import React from "react";
import Link from "next/link";

const footerLinks = [
  { name: "Kebijakan Privasi", href: "#" },
  { name: "Syarat & Ketentuan", href: "#" },
  { name: "Kontak Kami", href: "#" },
  { name: "Peta Situs", href: "#" },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#111827] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          {/* Left: Logo and Copyright */}
          <div className="text-center md:text-left">
            <h3
              className="text-2xl font-bold text-white mb-2"
              style={{ fontFamily: "var(--font-plus-jakarta)" }}
            >
              SMK Advent
            </h3>
            <p className="text-gray-400 text-sm mb-2">
              Membangun Karakter, Iman, dan Masa Depan
            </p>
            <p className="text-gray-500 text-sm">
              &copy; 2024 Yayasan Pendidikan Advent Batam. Membangun Karakter,
              Iman, dan Masa Depan.
            </p>
          </div>

          {/* Right: Links */}
          <div className="flex flex-wrap justify-center gap-6">
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray-400 hover:text-white transition-colors text-sm"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
