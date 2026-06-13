"use client";

import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const menuCategories = [
  { name: "Smash Burgerlar", count: 3, price: "46 000" },
  { name: "Hot-doglar", count: 4, price: "35 000" },
  { name: "Lavashlar", count: 2, price: "39 000" },
  { name: "Sneklar", count: 10, price: "15 000" },
  { name: "Kombo takliflar", count: 5, price: "59 000" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white relative overflow-hidden">
      {/* CTA Section */}
      <section id="about" className="py-28 md:py-36 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#DC2626]/[0.03] rounded-full blur-[150px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h2
              initial={{ opacity: 0, y: 60, skewY: 3 }}
              whileInView={{ opacity: 1, y: 0, skewY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              className="text-5xl sm:text-7xl md:text-[7rem] lg:text-[9rem] font-black tracking-tight mb-6 leading-[0.85]"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <span className="text-white">BUYURTMA</span>
              <br />
              <span className="text-[#DC2626]">BERING</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-white/30 text-lg sm:text-xl max-w-lg mx-auto mb-14 font-light"
            >
              Bir qo&apos;ng&apos;iroq bilan eng mazali smash burgerlarni buyurtma qiling!
            </motion.p>

            <motion.a
              href="tel:+998774491111"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-4 bg-[#DC2626] hover:bg-[#B91C1C] text-white px-10 py-6 rounded-2xl font-black text-3xl sm:text-4xl transition-colors duration-200 shadow-2xl shadow-red-600/25 cursor-pointer hover-press"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              77 449-11-11
            </motion.a>

            {/* Quick stats row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
              className="flex items-center justify-center gap-8 mt-12"
            >
              {[
                { value: "20+", label: "Menyu pozitsiyalari" },
                { value: "30", label: "min yetkazish" },
                { value: "4.9", label: "reyting" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-white font-black text-2xl" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>{stat.value}</p>
                  <p className="text-white/20 text-[11px] uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Info cards */}
          <div id="contact" className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-24">
            {[
              {
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>,
                title: "Ish vaqti",
                sub: "Har kuni",
                value: "09:00 — 03:00",
              },
              {
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>,
                title: "Manzil",
                sub: "Toshkent shahri",
                value: "Yetkazib berish mavjud",
              },
              {
                icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
                title: "Instagram",
                sub: "Bizni kuzating",
                value: "@united.burger.uz",
                href: "https://instagram.com/united.burger.uz",
              },
            ].map((card, i) => (
              <ScrollReveal key={card.title} delay={i * 0.15} direction={i === 0 ? "left" : i === 2 ? "right" : "up"}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="bg-white/[0.04] backdrop-blur-sm border border-white/[0.06] rounded-3xl p-7 text-center hover:border-white/15 hover:bg-white/[0.06] cursor-pointer hover-tilt hover-glow"
                >
                  <motion.div
                    whileInView={{ rotate: [0, -5, 5, 0] }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.1 }}
                    className="w-12 h-12 bg-[#DC2626]/15 rounded-xl flex items-center justify-center mx-auto mb-4 text-[#DC2626]"
                  >
                    {card.icon}
                  </motion.div>
                  <h3 className="font-bold text-base mb-1">{card.title}</h3>
                  <p className="text-white/25 text-sm">{card.sub}</p>
                  {card.href ? (
                    <a href={card.href} target="_blank" rel="noopener noreferrer" className="text-[#DC2626] font-bold text-sm mt-3 inline-block hover:underline cursor-pointer">
                      {card.value}
                    </a>
                  ) : (
                    <p className="text-[#DC2626] font-bold text-lg mt-3">{card.value}</p>
                  )}
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        <div className="mt-20" />
      </section>

      {/* Extended footer columns */}
      <section className="py-16 bg-[#1A1A1A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Brand column */}
            <ScrollReveal direction="left">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl bg-[#DC2626] flex items-center justify-center shadow-lg shadow-red-600/20">
                  <svg viewBox="0 0 40 40" className="w-7 h-7" fill="white">
                    <path d="M8 18h24c0-6-5-10-12-10S8 12 8 18z" />
                    <rect x="6" y="20" width="28" height="3" rx="1.5" />
                    <path d="M8 25h24c0 4-5 7-12 7S8 29 8 25z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-extrabold text-xl">United Burger</p>
                  <p className="text-[#DC2626] text-xs font-bold tracking-[0.2em] uppercase">Amerika vaybi</p>
                </div>
              </div>
              <p className="text-white/30 text-sm leading-relaxed mb-6">
                Smash Burger, Lavash va Hot-dog — barchasi sizning sevimli ta&apos;mda.
                Tez yetkazib berish Toshkent bo&apos;ylab.
              </p>
              <div className="flex items-center gap-3">
                <motion.a
                  href="https://instagram.com/united.burger.uz"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-[#DC2626] hover:border-[#DC2626]/30 transition-colors cursor-pointer"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </motion.a>
                <motion.a
                  href="https://t.me/united_burger_uz"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-[#DC2626] hover:border-[#DC2626]/30 transition-colors cursor-pointer"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.03-1.99 1.27-5.62 3.72-.53.37-1.01.55-1.44.54-.47-.01-1.38-.27-2.06-.49-.83-.27-1.49-.42-1.43-.88.03-.24.37-.49 1.02-.74 4.01-1.75 6.69-2.9 8.03-3.46 3.83-1.6 4.62-1.88 5.14-1.89.11 0 .37.03.54.17.14.12.18.28.2.45-.01.06.01.24 0 .38z"/></svg>
                </motion.a>
              </div>
            </ScrollReveal>

            {/* Menu column */}
            <ScrollReveal direction="up" delay={0.1}>
              <h3 className="text-white font-bold text-lg mb-6">Menyu</h3>
              <div className="space-y-3">
                {menuCategories.map((cat, i) => (
                  <motion.a
                    key={cat.name}
                    href="#menu"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.08 }}
                    whileHover={{ x: 4 }}
                    className="flex items-center justify-between py-2 border-b border-white/[0.04] group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-white/60 group-hover:text-white font-medium text-sm transition-colors duration-200">
                        {cat.name}
                      </span>
                      <span className="text-[10px] text-white/20 bg-white/[0.06] px-2 py-0.5 rounded">{cat.count}</span>
                    </div>
                    <span className="text-[#DC2626] font-bold text-sm">{cat.price}+</span>
                  </motion.a>
                ))}
              </div>
            </ScrollReveal>

            {/* Contact column */}
            <ScrollReveal direction="right" delay={0.2}>
              <h3 className="text-white font-bold text-lg mb-6">Aloqa</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#DC2626]/10 flex items-center justify-center text-[#DC2626] mt-0.5 flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Telefon</p>
                    <a href="tel:+998774491111" className="text-white font-bold text-base hover:text-[#DC2626] transition-colors cursor-pointer">+998 77 449-11-11</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#DC2626]/10 flex items-center justify-center text-[#DC2626] mt-0.5 flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Ish vaqti</p>
                    <p className="text-white font-bold text-base">09:00 — 03:00</p>
                    <p className="text-white/25 text-xs">Har kuni, dam olishsiz</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#DC2626]/10 flex items-center justify-center text-[#DC2626] mt-0.5 flex-shrink-0">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </div>
                  <div>
                    <p className="text-white/30 text-xs uppercase tracking-wider mb-1">Manzil</p>
                    <p className="text-white font-bold text-base">Toshkent shahri</p>
                    <p className="text-white/25 text-xs">Yetkazib berish mavjud</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Bottom bar */}
      <div className="py-6 bg-[#1A1A1A] border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/15 text-xs">&copy; 2026 United Burger. Barcha huquqlar himoyalangan.</p>
          <div className="flex items-center gap-6">
            <a href="#menu" className="text-white/25 text-xs hover:text-white/50 transition-colors cursor-pointer hover-underline">Menyu</a>
            <a href="#combo" className="text-white/25 text-xs hover:text-white/50 transition-colors cursor-pointer hover-underline">Kombo</a>
            <a href="#contact" className="text-white/25 text-xs hover:text-white/50 transition-colors cursor-pointer hover-underline">Aloqa</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
