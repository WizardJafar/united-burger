"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { formatPrice } from "@/lib/utils";

interface ComboItem {
  id: number;
  name: string;
  items: string[];
  oldPrice: number;
  newPrice: number;
}

const combos: ComboItem[] = [
  { id: 1, name: "KOMBO 1", items: ["Qarsildoq Smash burger", "Fri", "Cola", "Sous"], oldPrice: 84000, newPrice: 78000 },
  { id: 3, name: "KOMBO 3", items: ["Tovuqli Burger", "Fri", "Cola", "Souse"], oldPrice: 66000, newPrice: 59000 },
  { id: 4, name: "KOMBO 4", items: ["Qarsildoq hotdog", "Fri", "Cola", "Sous"], oldPrice: 66000, newPrice: 60000 },
  { id: 5, name: "KOMBO 5", items: ["Lavash beef", "Fri", "Cola", "Sous"], oldPrice: 74000, newPrice: 68000 },
  { id: 6, name: "KOMBO 6", items: ["Lavash Tovuqli", "Fri", "Cola 0.4", "Souse"], oldPrice: 70000, newPrice: 65000 },
];

const cardVariants = {
  hidden: { y: 80, opacity: 0, scale: 0.85 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring" as const,
      stiffness: 70,
      damping: 14,
      delay: i * 0.1,
    },
  }),
};

export default function ComboSection() {
  return (
    <section id="combo" className="py-24 md:py-32 bg-[#FFF5F5] relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#DC2626]/[0.03] rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16" direction="scale">
          <motion.div
            whileInView={{ rotate: [0, -10, 10, 0], scale: [1, 1.1, 1] }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#DC2626]/[0.06] text-[#DC2626] mb-6"
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
          </motion.div>
          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-black text-[#1A1A1A] tracking-tight"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            KOMBO <span className="text-[#DC2626]">TAKLIFLAR</span>
          </h2>
          <p className="text-[#1A1A1A]/30 text-base mt-4 max-w-md mx-auto font-light">
            Tejang va mazali ovqatlaning!
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-[3px] bg-[#DC2626] mx-auto mt-6 rounded-full"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {combos.map((combo, i) => {
            const discount = Math.round(
              ((combo.oldPrice - combo.newPrice) / combo.oldPrice) * 100
            );
            return (
              <motion.div
                key={combo.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ amount: 0.2, once: true }}
                whileHover={{ y: -8, scale: 1.03, transition: { type: "spring", stiffness: 300 } }}
                className="relative rounded-3xl overflow-hidden cursor-pointer group hover-tilt hover-glow hover-shine"
              >
                <div className="bg-gradient-to-br from-[#DC2626] to-[#991B1B] p-7 relative">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-8 -right-8 w-28 h-28 bg-white/[0.06] rounded-full backdrop-blur-sm"
                  />
                  <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-white/[0.04] rounded-full" />

                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.3 + i * 0.1 }}
                    className="absolute top-4 right-4 bg-white text-[#DC2626] text-[11px] font-black px-3 py-1.5 rounded-lg shadow-lg flex items-center gap-1"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                    -{discount}%
                  </motion.div>

                  <h3
                    className="text-4xl font-black text-white mb-5 tracking-tight"
                    style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                  >
                    {combo.name}
                  </h3>

                  <div className="space-y-2 mb-7">
                    {combo.items.map((item) => (
                      <div key={item} className="flex items-center gap-2.5 text-white/60 text-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-white/30 flex-shrink-0" />
                        {item}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-end gap-4">
                    <span className="text-white/35 text-base line-through">
                      {formatPrice(combo.oldPrice)}
                    </span>
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      className="bg-white/90 backdrop-blur-sm rounded-xl px-5 py-2.5 shadow-xl"
                    >
                      <span className="text-2xl font-black text-[#DC2626]">
                        {formatPrice(combo.newPrice)}
                      </span>
                      <span className="text-[#DC2626]/40 text-xs font-medium ml-1">
                        so&apos;m
                      </span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Wave bottom — transition to footer */}
      <div className="absolute -bottom-px left-0 right-0">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="w-full h-[30px] sm:h-[50px] block">
          <path d="M0 50V20C240 5 480 35 720 20C960 8 1200 30 1440 15V50H0Z" fill="#1A1A1A"/>
        </svg>
      </div>
    </section>
  );
}
