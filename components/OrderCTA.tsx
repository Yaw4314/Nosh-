"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const OrderCTA = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundColor = useTransform(
    scrollYProgress,
    [0.1, 0.4],
    ["#0A0A0A", "#E63323"]
  );

  const textColor = useTransform(
    scrollYProgress,
    [0.1, 0.4],
    ["#F5F0E8", "#0A0A0A"]
  );

  const subtextColor = useTransform(
    scrollYProgress,
    [0.1, 0.4],
    ["#8A8A8A", "#0A0A0A"]
  );

  return (
    <motion.section
      ref={containerRef}
      style={{ backgroundColor }}
      className="py-40 flex flex-col items-center text-center px-6 transition-colors duration-100"
    >
      <motion.h2
        className="font-display leading-none mb-8"
        style={{ fontSize: "clamp(64px, 12vw, 160px)", color: textColor }}
      >
        STOP READING.<br />START EATING.
      </motion.h2>

      <motion.p
        className="font-body text-xl md:text-2xl mb-16 max-w-2xl leading-relaxed"
        style={{ color: subtextColor }}
      >
        Order on Foodpanda now. Delivered hot to your door.<br />
        Experience the best smash burgers in Islamabad.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="bg-nosh-black text-white px-16 py-6 font-heading text-2xl uppercase tracking-widest hover:bg-nosh-charcoal transition-colors"
      >
        Order on Foodpanda →
      </motion.button>

      <motion.a
        href="#"
        className="mt-12 font-body text-sm uppercase tracking-[0.3em] underline underline-offset-8 opacity-60 hover:opacity-100 transition-opacity"
        style={{ color: textColor }}
      >
        Or visit us at Taqwa Market, G-9/4, Islamabad
      </motion.a>
    </motion.section>
  );
};

export default OrderCTA;
