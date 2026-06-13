"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import { formatPrice } from "@/lib/utils";

interface MultiSnack {
  name: string;
  variants: { size: string; price: number }[];
}

interface SimpleSnack {
  name: string;
  price: number;
}

const multiSnacks: MultiSnack[] = [
  { name: "Pishloqli toplar", variants: [{ size: "X3", price: 17000 }, { size: "X5", price: 23000 }] },
  { name: "Strips", variants: [{ size: "X3", price: 24000 }, { size: "X7", price: 48000 }, { size: "X12", price: 78000 }] },
  { name: "Qanotlar", variants: [{ size: "X3", price: 24000 }, { size: "X7", price: 48000 }, { size: "X12", price: 78000 }] },
  { name: "Naggets", variants: [{ size: "X3", price: 17000 }, { size: "X5", price: 22000 }] },
];

const simpleSnacks: SimpleSnack[] = [
  { name: "Kartoshkali koptokchalar", price: 15000 },
  { name: "Jaydari", price: 15000 },
  { name: "Pishloqli yostiqchalar", price: 28000 },
  { name: "Fri", price: 15000 },
  { name: "Piyozli uzuklar", price: 20000 },
  { name: "Kartoshka vafli", price: 20000 },
];

const cardVariants = {
  hidden: { y: 50, opacity: 0, scale: 0.9 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 90, damping: 14, delay: i * 0.08 },
  }),
};

const chipVariants = {
  hidden: { y: 30, opacity: 0, scale: 0.85 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 120, damping: 14, delay: i * 0.05 },
  }),
};

export default function SnacksSection() {
  return (
    <section className="py-24 md:py-32 bg-[#DC2626] relative overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-1/3 right-1/4 w-[200px] h-[200px] bg-white/[0.03] rounded-full blur-[80px]" />

      {/* Wave top */}
      <div className="absolute -top-px left-0 right-0 rotate-180">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="w-full h-[30px] sm:h-[50px] block">
          <path d="M0 50V15C320 0 640 40 960 25C1200 15 1360 5 1440 15V50H0Z" fill="white"/>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal className="text-center mb-16" direction="scale">
          <motion.div
            whileInView={{ rotate: [0, -8, 8, 0] }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-white/[0.12] text-white mb-6"
          >
            <svg viewBox="0 0 24 24" className="w-7 h-7" fill="currentColor">
              <path d="M18 3H6a2 2 0 00-2 2v2h16V5a2 2 0 00-2-2zM4 9v7l2 5h12l2-5V9H4zm6 6H8v-2h2v2zm4 0h-2v-2h2v2zm4 0h-2v-2h2v2z"/>
            </svg>
          </motion.div>
          <h2
            className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tight"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            SNEKLAR
          </h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 48 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="h-[3px] bg-white/30 mx-auto mt-6 rounded-full"
          />
        </ScrollReveal>

        {/* Multi-variant snacks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {multiSnacks.map((snack, i) => (
            <motion.div
              key={snack.name}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.2, once: true }}
              whileHover={{ y: -6, transition: { type: "spring", stiffness: 300 } }}
              className="bg-white/[0.1] backdrop-blur-xl rounded-3xl overflow-hidden border border-white/15 hover:border-white/30 cursor-pointer hover-tilt hover-shine"
            >
              <div className="p-5">
                <h3 className="text-sm font-extrabold text-white mb-4">{snack.name}</h3>
                <div className="space-y-2">
                  {snack.variants.map((v) => (
                    <div key={v.size} className="flex items-center justify-between bg-white/[0.06] rounded-xl px-3.5 py-2.5 border border-white/[0.06]">
                      <span className="text-[11px] font-bold text-white/30 bg-white/[0.1] px-2 py-0.5 rounded">{v.size}</span>
                      <span className="text-sm font-black text-[#FCD34D]">{formatPrice(v.price)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Simple snacks */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {simpleSnacks.map((snack, i) => (
            <motion.div
              key={snack.name}
              custom={i}
              variants={chipVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ amount: 0.2, once: true }}
              whileHover={{ y: -4, scale: 1.05, transition: { type: "spring", stiffness: 400 } }}
              className="bg-white/[0.08] backdrop-blur-xl rounded-2xl p-4 text-center border border-white/10 hover:border-white/25 cursor-pointer hover-tilt"
            >
              <h4 className="text-xs font-bold text-white/60 mb-2 leading-tight min-h-[2.5rem] flex items-center justify-center">
                {snack.name}
              </h4>
              <span className="text-lg font-black text-[#FCD34D]">{formatPrice(snack.price)}</span>
            </motion.div>
          ))}
        </div>

        {/* Extras */}
        <ScrollReveal delay={0.2} className="mt-10 flex flex-wrap justify-center gap-4">
          {[
            { label: "+syr", price: "3 000" },
            { label: "+xalapeno", price: "3 000" },
          ].map((extra) => (
            <motion.div
              key={extra.label}
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="bg-white text-[#DC2626] rounded-2xl px-6 py-4 flex items-center gap-3 shadow-xl shadow-black/10 cursor-pointer hover-shine"
            >
              <div className="w-9 h-9 rounded-xl bg-[#DC2626]/10 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#DC2626]/50 block">{extra.label}</span>
                <span className="block font-black text-xl">{extra.price}</span>
              </div>
            </motion.div>
          ))}
        </ScrollReveal>
      </div>

      {/* Wave bottom */}
      <div className="absolute -bottom-px left-0 right-0">
        <svg viewBox="0 0 1440 50" preserveAspectRatio="none" className="w-full h-[30px] sm:h-[50px] block">
          <path d="M0 50V20C360 5 720 40 1080 20C1260 12 1380 5 1440 15V50H0Z" fill="#FFF5F5"/>
        </svg>
      </div>
    </section>
  );
}
