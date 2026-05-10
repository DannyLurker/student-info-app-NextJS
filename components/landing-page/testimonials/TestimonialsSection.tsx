"use client";

import React from "react";
import Image from "next/image";
import { SectionTitle } from "../shared/SectionTitle";
import { ScrollReveal } from "../shared/ScrollReveal";
import { Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "SMK Advent Batam tidak hanya mengajarkan ilmu pengetahuan, tetapi juga membentuk karakter dan iman saya. Saya bangga menjadi alumni SMK Advent Batam.",
    name: "Sarah Angelina",
    role: "Alumni 2020",
    avatar: "https://ui-avatars.com/api/?name=Sarah+Angelina&background=1E3A8A&color=fff",
  },
  {
    quote:
      "Sebagai orang tua, saya merasa tenang menitipkan pendidikan anak saya di SMK Advent Batam. Guru-gurunya sangat peduli dan profesional.",
    name: "Budi Santoso",
    role: "Orang Tua Siswa",
    avatar: "https://ui-avatars.com/api/?name=Budi+Santoso&background=2563EB&color=fff",
  },
  {
    quote:
      "Fasilitas lengkap dan lingkungan yang kondusif membuat belajar menjadi menyenangkan. SMK Advent Batam adalah tempat terbaik untuk tumbuh.",
    name: "Daniel Pratama",
    role: "Siswa Kelas 12",
    avatar: "https://ui-avatars.com/api/?name=Daniel+Pratama&background=1E40AF&color=fff",
  },
];

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0}>
          <SectionTitle
            title="Testimoni"
            subtitle="Apa kata mereka tentang pengalaman di Yayasan Pendidikan Advent Batam"
          />
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal
              key={testimonial.name}
              delay={0.1 + index * 0.15}
              direction="up"
            >
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow h-full">
                <Quote className="w-8 h-8 text-[#2563EB]/30 mb-4" />
                <p className="text-[#6B7280] leading-relaxed mb-6">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className="relative w-12 h-12 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                  <div>
                    <div
                      className="font-bold text-[#111827]"
                      style={{ fontFamily: "var(--font-plus-jakarta)" }}
                    >
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-[#6B7280]">
                      {testimonial.role}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
