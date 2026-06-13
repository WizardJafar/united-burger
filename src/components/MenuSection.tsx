"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import ScrollReveal from "./ScrollReveal";
import { cn, formatPrice } from "@/lib/utils";

interface MenuItem {
  name: string;
  type: string;
  description: string;
  price: number;
  badge?: string;
  gradient?: string;
}

interface MenuSectionProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  items: MenuItem[];
  dark?: boolean;
}

const cardVariants = {
  hidden: { y: 60, opacity: 0, scale: 0.9, rotateX: 10 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    scale: 1,
    rotateX: 0,
    transition: {
      type: "spring" as const,
      stiffness: 80,
      damping: 14,
      delay: i * 0.12,
    },
  }),
};

// Gradient backgrounds to simulate food photos — replace with real images later
const foodGradients = [
  "from-amber-700 via-orange-600 to-yellow-500",
  "from-red-700 via-red-500 to-orange-400",
  "from-yellow-700 via-amber-500 to-orange-400",
  "from-red-800 via-red-600 to-amber-500",
];

function MenuCard({ item, dark, index }: { item: MenuItem; dark?: boolean; index: number }) {
  const grad = item.gradient || foodGradients[index % foodGradients.length];

  return (
    <motion.div
      custom={index}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ amount: 0.2, once: true }}
      whileHover={{ y: -8, scale: 1.02, transition: { type: "spring", stiffness: 300 } }}
      className={cn(
        "group relative rounded-3xl overflow-hidden cursor-pointer hover-tilt hover-glow hover-zoom-img hover-shine",
        dark
          ? "bg-white/[0.06] backdrop-blur-md border border-white/10 hover:border-white/25 hover:shadow-2xl hover:shadow-white/5"
          : "bg-white/80 backdrop-blur-md border border-red-100/50 hover:border-red-200 hover:shadow-2xl hover:shadow-red-600/8"
      )}
    >
      {/* Food image area */}
      <div className={cn("relative h-40 bg-gradient-to-br overflow-hidden food-img", grad)}>
        {/* Burger icon overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0.6 }}
            whileInView={{ scale: 1, opacity: 0.2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            {item.type.includes("Burger") || item.type.includes("Smash") ? (
              <svg viewBox="0 0 80 80" className="w-24 h-24 text-white" fill="currentColor" opacity="0.25">
                <path d="M16 36h48c0-12-10-20-24-20S16 24 16 36z"/>
                <rect x="12" y="40" width="56" height="5" rx="2.5"/>
                <path d="M16 49h48c0 8-10 14-24 14S16 57 16 49z"/>
              </svg>
            ) : item.type.includes("Hot") || item.type.includes("hot") ? (
              <svg viewBox="0 0 80 80" className="w-24 h-24 text-white" fill="currentColor" opacity="0.25">
                <path d="M16 32c0-8 12-14 24-14s24 6 24 14H16zM14 36h52v5H14v-5zM18 45h44l-4 16H22l-4-16z"/>
              </svg>
            ) : (
              <svg viewBox="0 0 80 80" className="w-24 h-24 text-white" fill="none" stroke="currentColor" strokeWidth="3" opacity="0.25">
                <path d="M14 40h52M14 40c0 6 6 18 26 18s26-12 26-18M14 40c0-6 6-18 26-18s26 12 26 18"/>
              </svg>
            )}
          </motion.div>
        </div>

        {/* Shine effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.15] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

        {/* Badge */}
        {item.badge && (
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.3 + index * 0.1 }}
            className="absolute top-3 right-3 z-10"
          >
            <span className={cn(
              "text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-wider shadow-lg",
              dark ? "bg-[#FCD34D] text-[#1A1A1A] shadow-yellow-400/20" : "bg-white text-[#DC2626] shadow-black/10"
            )}>
              {item.badge}
            </span>
          </motion.div>
        )}

        {/* Price overlay on image */}
        <div className="absolute bottom-3 left-3">
          <div className={cn(
            "backdrop-blur-xl rounded-xl px-3 py-1.5 border",
            dark ? "bg-black/30 border-white/10" : "bg-white/70 border-white/40"
          )}>
            <span className={cn("text-lg font-black", dark ? "text-white" : "text-[#DC2626]")}>
              {formatPrice(item.price)}
            </span>
            <span className={cn("text-[10px] ml-1 font-medium", dark ? "text-white/40" : "text-[#DC2626]/40")}>
              so&apos;m
            </span>
          </div>
        </div>
      </div>

      <div className="p-5">
        {/* Category */}
        <span className={cn(
          "inline-block text-[10px] font-bold uppercase tracking-[0.15em] px-2.5 py-1 rounded-md mb-3",
          dark ? "bg-white/10 text-white/50" : "bg-[#DC2626]/[0.05] text-[#DC2626]/70"
        )}>
          {item.type}
        </span>

        {/* Name */}
        <h3 className={cn(
          "text-lg font-extrabold mb-1.5 transition-colors duration-200 group-hover:text-[#DC2626]",
          dark ? "text-white" : "text-[#1A1A1A]"
        )}>
          {item.name}
        </h3>

        {/* Description */}
        <p className={cn(
          "text-[13px] leading-relaxed",
          dark ? "text-white/35" : "text-[#1A1A1A]/35"
        )}>
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function MenuSection({
  id,
  title,
  icon,
  items,
  dark = false,
}: MenuSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn(
        "py-24 md:py-32 relative overflow-hidden",
        dark ? "bg-[#DC2626]" : "bg-white"
      )}
    >
      {dark && (
        <>
          <motion.div
            style={{ y: bgY }}
            className="absolute -top-20 -right-20 w-[500px] h-[500px] bg-white/[0.04] rounded-full"
          />
          <motion.div
            style={{ y: bgY }}
            className="absolute -bottom-20 -left-20 w-[350px] h-[350px] bg-white/[0.03] rounded-full"
          />
        </>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <ScrollReveal className="text-center mb-16" direction="scale">
          <motion.div
            whileInView={{ rotate: [0, -5, 5, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={cn(
              "inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6",
              dark ? "bg-white/[0.12] text-white" : "bg-[#DC2626]/[0.06] text-[#DC2626]"
            )}
          >
            {icon}
          </motion.div>
          <h2
            className={cn(
              "text-5xl sm:text-6xl md:text-7xl font-black tracking-tight",
              dark ? "text-white" : "text-[#1A1A1A]"
            )}
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            {title}
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className={cn(
              "h-[3px] mx-auto mt-6 rounded-full",
              dark ? "bg-white/30" : "bg-[#DC2626]"
            )}
          />
        </ScrollReveal>

        {/* Card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <MenuCard key={item.name + item.type} item={item} dark={dark} index={i} />
          ))}
        </div>
      </div>

      {dark && (
        <div className="absolute -bottom-px left-0 right-0">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-[40px] sm:h-[60px] block">
            <path d="M0 60V30C360 10 720 50 1080 30C1260 20 1380 10 1440 20V60H0Z" fill="white"/>
          </svg>
        </div>
      )}
    </section>
  );
}
