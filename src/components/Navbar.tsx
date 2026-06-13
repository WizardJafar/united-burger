"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 30);
  });

  // Lock body scroll when menu open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const links = [
    { label: "Menyu", href: "#menu" },
    { label: "Kombo", href: "#combo" },
    { label: "Biz haqimizda", href: "#about" },
    { label: "Aloqa", href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
        className={cn(
          "fixed top-3 left-3 right-3 z-50 transition-all duration-700 rounded-[20px]",
          scrolled
            ? "bg-white/[0.55] backdrop-blur-[40px] backdrop-saturate-[180%] shadow-[0_8px_32px_rgba(0,0,0,0.08)] border border-white/[0.35]"
            : "bg-white/[0.08] backdrop-blur-[20px] backdrop-saturate-150 border border-white/[0.15]"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 lg:h-[60px]">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 group cursor-pointer">
              <motion.div
                whileHover={{ rotate: [0, -8, 8, 0] }}
                transition={{ duration: 0.5 }}
                className="w-9 h-9 rounded-[10px] bg-[#DC2626] flex items-center justify-center shadow-md shadow-red-600/20"
              >
                <svg viewBox="0 0 40 40" className="w-[22px] h-[22px]" fill="white">
                  <path d="M8 18h24c0-6-5-10-12-10S8 12 8 18z" />
                  <rect x="6" y="20" width="28" height="3" rx="1.5" />
                  <path d="M8 25h24c0 4-5 7-12 7S8 29 8 25z" />
                </svg>
              </motion.div>
              <span className={cn(
                "font-extrabold text-[15px] tracking-tight transition-colors duration-500",
                scrolled ? "text-[#1A1A1A]" : "text-white"
              )}>
                United<span className="text-[#DC2626]">.</span>
              </span>
            </a>

            {/* Desktop nav — pill style */}
            <div className="hidden lg:flex items-center">
              <div className={cn(
                "flex items-center gap-0.5 rounded-full px-1 py-1 transition-colors duration-500",
                scrolled ? "bg-black/[0.04]" : "bg-white/[0.08]"
              )}>
                {links.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.06 }}
                    className={cn(
                      "px-4 py-1.5 text-[13px] font-semibold rounded-full transition-all duration-300 cursor-pointer",
                      scrolled
                        ? "text-[#1A1A1A]/55 hover:text-[#1A1A1A] hover:bg-black/[0.05]"
                        : "text-white/60 hover:text-white hover:bg-white/[0.12]"
                    )}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              {/* Phone — pill button */}
              <motion.a
                href="tel:+998774491111"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="hidden sm:flex items-center gap-1.5 bg-[#DC2626] text-white text-[13px] font-bold pl-3 pr-4 py-2 rounded-full shadow-md shadow-red-600/20 cursor-pointer"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                Buyurtma
              </motion.a>

              {/* Hamburger — animated */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className={cn(
                  "lg:hidden w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer",
                  scrolled ? "bg-black/[0.05] text-[#1A1A1A]" : "bg-white/[0.12] text-white"
                )}
                aria-label="Toggle menu"
              >
                <div className="flex flex-col items-center justify-center gap-[5px] w-4">
                  <motion.span
                    animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                    className="block w-full h-[1.5px] bg-current rounded-full origin-center"
                  />
                  <motion.span
                    animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                    className="block w-3 h-[1.5px] bg-current rounded-full"
                  />
                  <motion.span
                    animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                    className="block w-full h-[1.5px] bg-current rounded-full origin-center"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Full-screen mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#1A1A1A]/60 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex flex-col items-center justify-center h-full gap-2 px-8">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="text-white text-3xl font-black tracking-tight cursor-pointer hover:text-[#DC2626] transition-colors"
                  style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="tel:+998774491111"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 flex items-center gap-2 bg-[#DC2626] text-white px-8 py-4 rounded-2xl font-bold text-lg cursor-pointer"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                77 449-11-11
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
