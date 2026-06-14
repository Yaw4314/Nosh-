"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const MidnightSpecial = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="midnight" className="relative py-40 overflow-hidden bg-nosh-black">
      {/* Radial Glow Effect */}
      <div className="absolute inset-0 pointer-events-none"
           style={{ background: "radial-gradient(ellipse at center, rgba(230, 51, 35, 0.15) 0%, rgba(10, 10, 10, 1) 70%)" }}
      />

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <span className="text-nosh-amber font-body font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-2">
            🌙 MIDNIGHT SPECIAL
          </span>
        </motion.div>

        <h2 className="text-nosh-cream font-heading mb-16 leading-none" style={{ fontSize: "clamp(48px, 8vw, 100px)" }}>
          &ldquo;THE DEAL THAT<br />BREAKS CURFEW.&rdquo;
        </h2>

        {/* Digital Clock */}
        <div className="font-display text-nosh-charcoal opacity-40 mb-16 select-none" style={{ fontSize: "clamp(100px, 20vw, 300px)" }}>
          {time || "00:00:00"}
        </div>

        {/* Deal Card */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="bg-nosh-dark border-2 border-nosh-red p-12 relative max-w-2xl w-full"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute inset-0 border-2 border-nosh-red blur-md pointer-events-none"
          />

          <div className="relative z-10">
            <h3 className="font-heading text-3xl text-white mb-8">
              Double Patty Shroom Burger<br />
              +<br />
              Nosh Signature Fries<br />
              +<br />
              Peach Iced Tea
            </h3>

            <div className="h-px bg-nosh-border w-full my-8" />

            <div className="text-nosh-red font-display text-5xl mb-8">
              Rs. 1,430 only
            </div>

            <button className="bg-nosh-red text-white px-10 py-5 font-heading uppercase text-xl tracking-widest hover:bg-nosh-red-hot transition-colors w-full">
              Order the Midnight Special →
            </button>

            <p className="mt-6 text-nosh-gray font-body text-sm uppercase tracking-widest">
              Available 12AM – 3AM daily
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MidnightSpecial;
