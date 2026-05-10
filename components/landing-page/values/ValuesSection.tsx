"use client";

import React from "react";
import { SectionTitle } from "../shared/SectionTitle";
import { ScrollReveal } from "../shared/ScrollReveal";
import { Heart, BookOpen, Users, GraduationCap } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Karakter",
    description:
      "Membangun kepribadian yang integritas, jujur, dan bertanggung jawab melalui pendidikan karakter yang menyeluruh.",
  },
  {
    icon: BookOpen,
    title: "Iman",
    description:
      "Menguatkan dasar iman Kristen melalui pembelajaran Alkitab, doa, dan kegiatan rohani yang menginspirasi.",
  },
  {
    icon: GraduationCap,
    title: "Akademik",
    description:
      "Menyelenggarakan pendidikan akademik berkualitas dengan kurikulum modern dan metode pembelajaran inovatif.",
  },
  {
    icon: Users,
    title: "Komunitas",
    description:
      "Menciptakan lingkungan belajar yang inklusif, menghargai keberagaman, dan membangun kerjasama tim.",
  },
];

export const ValuesSection: React.FC = () => {
  return (
    <section id="values" className="py-20 md:py-28 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0}>
          <SectionTitle
            title="Nilai-Nilai Kami"
            subtitle="Empat pilar utama yang menjadi fondasi dalam setiap aspek pendidikan di SMK Advent Batam"
          />
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <ScrollReveal
              key={value.title}
              delay={0.1 + index * 0.1}
              direction="up"
            >
              <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-[#2563EB] hover:shadow-md transition-shadow h-full">
                <div className="w-12 h-12 bg-[#1E3A8A]/10 rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-[#2563EB]" />
                </div>
                <h3
                  className="text-xl font-bold text-[#111827] mb-2"
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  {value.title}
                </h3>
                <p className="text-[#6B7280] text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
