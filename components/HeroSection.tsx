"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";

const HeroSection = () => {
  const { scrollY } = useScroll();
  const bgY = useTransform(scrollY, [0, 500], [0, -200]);

  const heroVariants: Variants = {
    hidden: { opacity: 0, y: 60 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    })
  };

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center pt-20">
      {/* Parallax Background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
          alt="Nosh smash burger close-up"
          fill
          priority
          quality={100}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-nosh-black/30 via-nosh-black/70 to-nosh-black" />

        {/* Grain Texture Overlay */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={heroVariants}
          className="bg-nosh-red px-4 py-1 mb-8"
        >
          <span className="text-white font-body text-[10px] font-bold uppercase tracking-[0.3em]">
            🔥 G-9/4 ISLAMABAD
          </span>
        </motion.div>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={heroVariants}
          className="text-nosh-cream font-display leading-[0.9] mb-6 select-none"
          style={{ fontSize: "clamp(64px, 12vw, 160px)" }}
        >
          BURGERS<br />
          THAT <span className="text-nosh-red">HIT</span><br />
          DIFFERENT.
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={heroVariants}
          className="text-nosh-gray font-body text-lg max-w-xl mb-10 leading-relaxed"
        >
          Premium smash burgers. Crispy fried chicken. Loaded fries.<br />
          Open until 3AM — because cravings don&apos;t keep hours.
        </motion.p>

        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={heroVariants}
          className="flex flex-col sm:flex-row gap-4"
        >
          <button className="bg-nosh-red hover:bg-nosh-red-hot text-white px-10 py-5 font-heading uppercase text-lg tracking-widest transition-colors flex items-center gap-2 group">
            Order on Foodpanda <span className="group-hover:translate-x-1 transition-transform">→</span>
          </button>
          <button className="border border-white hover:bg-white/10 text-white px-10 py-5 font-heading uppercase text-lg tracking-widest transition-colors">
            View Menu ↓
          </button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-nosh-red"
      >
        <ArrowDown className="w-8 h-8" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
