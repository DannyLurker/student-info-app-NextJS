"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  className?: string;
  light?: boolean;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  className,
  light = false,
}) => {
  return (
    <div className={cn("text-center mb-12", className)}>
      <h2
        className={cn(
          "text-3xl md:text-4xl lg:text-5xl font-bold mb-4",
          light ? "text-white" : "text-[#111827]"
        )}
        style={{ fontFamily: "var(--font-plus-jakarta)" }}
      >
        {title}
      </h2>
      <div className="w-24 h-1 bg-[#2563EB] mx-auto rounded-full mb-4" />
      {subtitle && (
        <p
          className={cn(
            "text-lg max-w-2xl mx-auto",
            light ? "text-white/80" : "text-[#6B7280]"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
