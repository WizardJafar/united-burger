"use client";

import { motion } from "framer-motion";

export default function Hero() {
  const titleVariants = {
    hidden: { opacity: 0, y: 80, skewY: 5 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      skewY: 0,
      transition: { duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    }),
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-[#DC2626] via-[#C41E1E] to-[#991B1B]">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.1, 1], x: [0, 30, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-32 -right-32 w-[700px] h-[700px] bg-white/[0.05] rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.15, 1], x: [0, -20, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-white/[0.04] rounded-full"
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-white/[0.03] rounded-full blur-3xl"
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, white 0px, white 1px, transparent 1px, transparent 40px)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-12">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 bg-white/[0.15] backdrop-blur-sm border border-white/25 text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.15em] uppercase mb-10"
            >
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              Smash Burger &middot; Lavash &middot; Hot-dog
            </motion.div>

            <div className="overflow-hidden mb-8">
              <h1
                className="text-[3.5rem] sm:text-[5rem] md:text-[6.5rem] lg:text-[8rem] font-black leading-[0.85] tracking-[-0.03em]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                <motion.span custom={0} variants={titleVariants} initial="hidden" animate="visible" className="block text-white">
                  AMERIKA
                </motion.span>
                <motion.span custom={1} variants={titleVariants} initial="hidden" animate="visible" className="block text-[#FCD34D]">
                  VAYBI
                </motion.span>
                <motion.span custom={2} variants={titleVariants} initial="hidden" animate="visible" className="block text-white">
                  SHU YERDA
                </motion.span>
              </h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="text-white/80 text-lg sm:text-xl max-w-md mx-auto lg:mx-0 mb-12 leading-relaxed"
            >
              Oddiy fast food dan zeriksangiz — yagona yechim{" "}
              <span className="text-[#FCD34D] font-extrabold">UNITED</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#menu"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center justify-center gap-2.5 bg-white text-[#DC2626] px-8 py-4 rounded-xl font-extrabold text-base shadow-xl shadow-black/10 cursor-pointer"
              >
                Menyu ko&apos;rish
                <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
              </motion.a>
              <motion.a
                href="tel:+998774491111"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 hover:border-white/80 text-white px-8 py-4 rounded-xl font-bold text-base backdrop-blur-sm hover:bg-white/10 transition-colors duration-200 cursor-pointer"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Buyurtma berish
              </motion.a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="flex items-center gap-6 mt-14 justify-center lg:justify-start"
            >
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
                09:00 — 03:00
              </div>
              <div className="w-px h-4 bg-white/25" />
              <div className="flex items-center gap-2 text-white/50 text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                Toshkent
              </div>
            </motion.div>
          </div>

          {/* Right side — 3D layered burger composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, type: "spring", stiffness: 50 }}
            className="flex-1 relative hidden lg:flex items-center justify-center"
          >
            <div className="relative w-[460px] h-[500px]">
              {/* Rotating outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                className="absolute inset-6 rounded-full border border-dashed border-white/[0.12]"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
                className="absolute inset-14 rounded-full border border-dashed border-white/[0.08]"
              />

              {/* Central large burger icon */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-[70px] rounded-full bg-white/[0.08] backdrop-blur-xl border border-white/15 flex items-center justify-center shadow-2xl"
              >
                <div className="text-center">
                  <svg viewBox="0 0 80 80" className="w-28 h-28 mx-auto mb-2" fill="white">
                    <path d="M16 36h48c0-12-10-20-24-20S16 24 16 36z" opacity="0.9"/>
                    <rect x="14" y="38" width="52" height="3" rx="1.5" fill="#FCD34D" opacity="0.8"/>
                    <rect x="12" y="43" width="56" height="4" rx="2" opacity="0.7"/>
                    <path d="M16 51h48c0 8-10 14-24 14S16 59 16 51z" opacity="0.9"/>
                  </svg>
                  <p className="text-white font-black text-2xl tracking-wide" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>United</p>
                </div>
              </motion.div>

              {/* Orbiting glass cards */}
              {/* Top-right — combo card */}
              <motion.div
                animate={{ y: [-5, 7, -5], x: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.08 }}
                className="absolute -top-2 right-2 bg-white/[0.14] backdrop-blur-2xl border border-white/25 rounded-2xl p-4 shadow-2xl cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-xl bg-[#FCD34D]/25 flex items-center justify-center">
                    <svg viewBox="0 0 24 24" className="w-5 h-5 text-[#FCD34D]" fill="currentColor"><path d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                  </div>
                  <div>
                    <p className="text-white font-bold text-xs">Kombo</p>
                    <p className="text-[#FCD34D] font-black text-sm">-10%</p>
                  </div>
                </div>
              </motion.div>

              {/* Left — rating */}
              <motion.div
                animate={{ y: [4, -6, 4], x: [-3, 3, -3] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                whileHover={{ scale: 1.1 }}
                className="absolute top-[30%] -left-6 bg-white/[0.16] backdrop-blur-2xl border border-white/25 rounded-2xl px-5 py-3.5 shadow-xl cursor-pointer"
              >
                <div className="flex items-center gap-1.5 mb-1">
                  {[1,2,3,4,5].map(s => (
                    <svg key={s} viewBox="0 0 24 24" className="w-3.5 h-3.5 text-[#FCD34D]" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
                  ))}
                </div>
                <p className="text-white font-black text-sm">4.9 <span className="text-white/40 font-normal text-xs">(2.3k)</span></p>
              </motion.div>

              {/* Bottom-left — delivery */}
              <motion.div
                animate={{ y: [-4, 6, -4] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                whileHover={{ scale: 1.1 }}
                className="absolute bottom-8 left-4 bg-white/[0.14] backdrop-blur-2xl border border-white/20 rounded-2xl px-4 py-3 shadow-xl cursor-pointer"
              >
                <div className="flex items-center gap-2 text-white">
                  <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/50 uppercase tracking-wider">Yetkazish</p>
                    <p className="text-sm font-bold">30 min</p>
                  </div>
                </div>
              </motion.div>

              {/* Bottom-right — price tag */}
              <motion.div
                animate={{ y: [3, -5, 3], rotate: [-2, 2, -2] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                whileHover={{ scale: 1.08 }}
                className="absolute bottom-2 right-8 bg-white/[0.14] backdrop-blur-2xl border border-white/20 rounded-2xl p-4 shadow-xl cursor-pointer"
              >
                <p className="text-white/50 text-[10px] uppercase tracking-wider mb-0.5">dan boshlab</p>
                <p className="text-white font-black text-2xl" style={{ fontFamily: "'Bebas Neue', sans-serif" }}>
                  35 000 <span className="text-sm font-normal text-white/40">so&apos;m</span>
                </p>
              </motion.div>

              {/* Top-left — Instagram link */}
              <motion.div
                animate={{ y: [2, -4, 2] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                whileHover={{ scale: 1.1 }}
                className="absolute top-10 left-0 bg-white/[0.14] backdrop-blur-2xl border border-white/20 rounded-2xl px-4 py-2.5 shadow-xl cursor-pointer"
              >
                <div className="flex items-center gap-2 text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  <span className="text-xs font-bold">@united.burger.uz</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase font-semibold">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <svg className="w-5 h-5 text-white/40" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
        </motion.div>
      </motion.div>

      {/* Wave divider */}
      <div className="absolute -bottom-px left-0 right-0">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-[40px] sm:h-[60px] block">
          <path d="M0 60V20C240 0 480 40 720 30C960 20 1200 0 1440 20V60H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}
