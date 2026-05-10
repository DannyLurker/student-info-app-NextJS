"use client";

import React, { useEffect } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: "up" | "down" | "left" | "right";
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className,
  delay = 0,
  duration = 0.6,
  direction = "up",
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-50px" });
  const controls = useAnimation();

  // Calculate initial offset based on direction
  const getInitialOffset = () => {
    switch (direction) {
      case "up":
        return { x: 0, y: 50 };
      case "down":
        return { x: 0, y: -50 };
      case "left":
        return { x: 50, y: 0 };
      case "right":
        return { x: -50, y: 0 };
      default:
        return { x: 0, y: 50 };
    }
  };

  const offset = getInitialOffset();

  const variants = {
    hidden: {
      opacity: 0,
      x: offset.x,
      y: offset.y,
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: "easeOut",
      },
    },
  };

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={variants}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
};

/*
Usage Examples:

<ScrollReveal delay={0.1} direction="up">
  <h2>Tentang Kami</h2>
</ScrollReveal>

<ScrollReveal delay={0.2} direction="left">
  <p>Deskripsi...</p>
</ScrollReveal>

<ScrollReveal delay={0} direction="right">
  <div className="card">Content</div>
</ScrollReveal>

<ScrollReveal delay={0.3} direction="down" duration={0.8}>
  <img src="..." />
</ScrollReveal>
*/
