"use client";

import React from "react";
import Image from "next/image";
import { SectionTitle } from "../shared/SectionTitle";
import { ScrollReveal } from "../shared/ScrollReveal";
import { Award, Users, Calendar } from "lucide-react";

const highlights = [
  {
    icon: Calendar,
    value: "30+",
    label: "Tahun Berdiri",
  },
  {
    icon: Users,
    value: "3,000+",
    label: "Total Siswa",
  },
  {
    icon: Award,
    value: "A",
    label: "Akreditasi",
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0}>
          <SectionTitle
            title="Tentang Kami"
            subtitle="Mengenal lebih dekat Yayasan Pendidikan Advent Batam dan komitmen kami dalam mencetak generasi unggul"
          />
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <ScrollReveal delay={0.1} direction="left">
            <div>
              <p className="text-[#6B7280] text-lg leading-relaxed mb-6">
                Yayasan Pendidikan Advent Batam (YPAB) adalah lembaga pendidikan
                Kristen yang telah berdiri sejak tahun 1990-an, memberikan
                pendidikan berkualitas dari tingkat dasar hingga menengah. Kami
                percaya bahwa pendidikan yang baik tidak hanya mengutamakan
                kecerdasan intelektual, tetapi juga pembentukan karakter yang
                berlandaskan nilai-nilai Kristiani.
              </p>
              <p className="text-[#6B7280] text-lg leading-relaxed mb-8">
                Dengan dukungan fasilitas modern dan tenaga pengajar profesional,
                kami berkomitmen untuk membantu setiap siswa mengembangkan
                potensi mereka secara optimal, baik dalam bidang akademik maupun
                non-akademik.
              </p>

              {/* Highlight Cards */}
              <div className="grid grid-cols-3 gap-4">
                {highlights.map((item, index) => (
                  <ScrollReveal
                    key={item.label}
                    delay={0.2 + index * 0.1}
                    direction="up"
                  >
                    <div className="bg-[#F9FAFB] rounded-xl p-4 text-center border border-[#E5E7EB]">
                      <item.icon className="w-6 h-6 text-[#2563EB] mx-auto mb-2" />
                      <div className="text-2xl font-bold text-[#1E3A8A]">
                        {item.value}
                      </div>
                      <div className="text-sm text-[#6B7280]">{item.label}</div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Image */}
          <ScrollReveal delay={0.2} direction="right">
            <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80"
                alt="YPAB School Building"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
