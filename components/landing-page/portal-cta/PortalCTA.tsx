"use client";

import React from "react";
import { SectionTitle } from "../shared/SectionTitle";
import { ScrollReveal } from "../shared/ScrollReveal";
import { GraduationCap, Presentation, Shield, ArrowRight } from "lucide-react";

const portals = [
  {
    icon: GraduationCap,
    title: "Portal Siswa",
    description:
      "Akses nilai, jadwal pelajaran, tugas, dan informasi akademik lainnya",
    color: "bg-[#2563EB]",
  },
  {
    icon: Presentation,
    title: "Portal Guru",
    description:
      "Kelola kelas, input nilai, dan koordinasi dengan siswa dan orang tua",
    color: "bg-[#1E40AF]",
  },
  {
    icon: Shield,
    title: "Admin Access",
    description:
      "Panel administrasi untuk manajemen sekolah dan sistem terintegrasi",
    color: "bg-[#1E3A8A]",
  },
];

export const PortalCTA: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0}>
          <SectionTitle
            title="Akses Portal"
            subtitle="Masuk ke sistem sesuai peran Anda untuk mengakses fitur yang tersedia"
          />
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {portals.map((portal, index) => (
            <ScrollReveal
              key={portal.title}
              delay={0.1 + index * 0.15}
              direction="up"
            >
              <div className={`${portal.color} rounded-2xl p-8 text-white hover:shadow-xl transition-shadow cursor-pointer group h-full`}>
                <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <portal.icon className="w-8 h-8 text-white" />
                </div>
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  {portal.title}
                </h3>
                <p className="text-white/80 mb-6 leading-relaxed">
                  {portal.description}
                </p>
                <button className="inline-flex items-center text-white font-semibold group-hover:gap-2 transition-all">
                  Masuk
                  <ArrowRight className="w-5 h-5 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
