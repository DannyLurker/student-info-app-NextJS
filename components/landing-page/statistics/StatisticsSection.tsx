"use client";

import React, { useRef, useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "../shared/ScrollReveal";

const stats = [
  {
    value: 60,
    suffix: "%+",
    label: "Alumni Berprestasi",
  },
  {
    value: 3000,
    suffix: "+",
    label: "Siswa Terdaftar",
  },
  {
    value: 30,
    suffix: "+",
    label: "Tahun Berdiri",
  },
  {
    value: 98,
    suffix: "%",
    label: "Tingkat Kelulusan",
  },
];

interface AnimatedCounterProps {
  value: number;
  suffix: string;
  isInView: boolean;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  suffix,
  isInView,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

export const StatisticsSection: React.FC = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });

  return (
    <section className="py-20 md:py-28 bg-[#1E3A8A]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <ScrollReveal
              key={stat.label}
              delay={index * 0.1}
              direction="up"
            >
              <div className="text-center">
                <div
                  className={cn(
                    "text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2",
                    "tabular-nums"
                  )}
                  style={{ fontFamily: "var(--font-plus-jakarta)" }}
                >
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    isInView={isInView}
                  />
                </div>
                <div className="text-white/80 text-sm md:text-base font-medium">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
