"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "scale";
  delay?: number;
  once?: boolean;
  distance?: number;
}

export default function ScrollReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  once = true,
  distance = 50,
}: ScrollRevealProps) {
  const initial = {
    opacity: 0,
    filter: "blur(8px)",
    scale: direction === "scale" ? 0.85 : 1,
    x: direction === "left" ? -distance : direction === "right" ? distance : 0,
    y: direction === "up" ? distance : direction === "down" ? -distance : 0,
  };

  const animate = {
    opacity: 1,
    filter: "blur(0px)",
    scale: 1,
    x: 0,
    y: 0,
  };

  return (
    <motion.div
      initial={initial}
      whileInView={animate}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
        delay,
      }}
      viewport={{ amount: 0.15, once }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
