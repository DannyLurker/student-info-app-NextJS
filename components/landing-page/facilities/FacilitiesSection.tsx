"use client";

import React from "react";
import { SectionTitle } from "../shared/SectionTitle";
import { ScrollReveal } from "../shared/ScrollReveal";
import {
  FlaskConical,
  BookOpen,
  Dumbbell,
  Building2,
  Church,
  Utensils,
} from "lucide-react";

const facilities = [
  {
    icon: FlaskConical,
    name: "Laboratorium",
    description: "Lab sains modern untuk praktikum fisika, kimia, dan biologi",
  },
  {
    icon: BookOpen,
    name: "Perpustakaan",
    description: "Koleksi buku lengkap dengan ruang baca yang nyaman",
  },
  {
    icon: Dumbbell,
    name: "Lapangan Olahraga",
    description: "Fasilitas olahraga multifungsi untuk berbagai aktivitas",
  },
  {
    icon: Building2,
    name: "Aula Serbaguna",
    description: "Ruang acara kapasitas besar untuk pertemuan dan pertunjukan",
  },
  {
    icon: Church,
    name: "Kapel",
    description: "Tempat ibadah dan kegiatan rohani komunitas sekolah",
  },
  {
    icon: Utensils,
    name: "Kantin",
    description: "Area makan bersih dengan menu sehat dan bergizi",
  },
];

export const FacilitiesSection: React.FC = () => {
  return (
    <section id="facilities" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0}>
          <SectionTitle
            title="Fasilitas"
            subtitle="Fasilitas modern dan lengkap untuk mendukung proses pembelajaran optimal"
          />
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {facilities.map((facility, index) => (
            <ScrollReveal
              key={facility.name}
              delay={0.1 + index * 0.1}
              direction="up"
            >
              <div className="group bg-[#F9FAFB] rounded-xl p-6 hover:bg-[#1E3A8A] transition-all duration-300 cursor-pointer h-full">
                <div className="w-14 h-14 bg-[#1E3A8A]/10 group-hover:bg-white/20 rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <facility.icon className="w-7 h-7 text-[#2563EB] group-hover:text-white transition-colors" />
                </div>
                <h3
                  className="text-xl font-bold text-[#111827] group-hover:text-white mb-2 transition-colors"
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  {facility.name}
                </h3>
                <p className="text-[#6B7280] group-hover:text-white/80 text-sm leading-relaxed transition-colors">
                  {facility.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
