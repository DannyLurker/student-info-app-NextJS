"use client";

import React from "react";
import Image from "next/image";
import { SectionTitle } from "../shared/SectionTitle";
import { ScrollReveal } from "../shared/ScrollReveal";

const activities = [
  {
    name: "Pramuka",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Olahraga",
    image:
      "https://images.unsplash.com/photo-1461896836934- voices-of-children-singing?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Seni & Musik",
    image:
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Rohani",
    image:
      "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Sains & Teknologi",
    image:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Kepemimpinan",
    image:
      "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80",
  },
];

export const ActivitiesSection: React.FC = () => {
  return (
    <section id="activities" className="py-20 md:py-28 bg-[#F9FAFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal delay={0}>
          <SectionTitle
            title="Aktivitas"
            subtitle="Berbagai kegiatan ekstrakurikuler yang mengembangkan bakat dan minat siswa"
          />
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((activity, index) => (
            <ScrollReveal
              key={activity.name}
              delay={0.1 + index * 0.1}
              direction="up"
            >
              <div className="group relative h-64 rounded-xl overflow-hidden cursor-pointer">
                <Image
                  src={activity.image}
                  alt={activity.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E3A8A]/90 via-[#1E3A8A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3
                    className="text-xl font-bold text-white"
                    style={{ fontFamily: "var(--font-plus-jakarta)" }}
                  >
                    {activity.name}
                  </h3>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
