"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { Flame, Star, Moon } from "lucide-react";

const BrandStatement = () => {
  const text = "WE DON'T DO AVERAGE.";
  const words = text.split(" ");

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const wordVariants: Variants = {
    hidden: { opacity: 0, filter: "blur(10px)", y: 20 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
    },
  };

  const features = [
    {
      icon: <Flame className="w-10 h-10 text-nosh-red" />,
      title: "SMASH TECHNIQUE",
      description: "Patties pressed on scorching iron. Juices locked in. Crust perfected.",
    },
    {
      icon: <Star className="w-10 h-10 text-nosh-amber" />,
      title: "4.9 RATED",
      description: "Over 1,000+ reviews. Best burger in G-9. Period.",
    },
    {
      icon: <Moon className="w-10 h-10 text-white" />,
      title: "OPEN TILL 3AM",
      description: "When every other place has closed, we're still cooking.",
    },
  ];

  return (
    <section id="story" className="bg-nosh-dark py-40 overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={containerVariants}
          className="flex flex-wrap justify-center gap-x-8 mb-32"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariants}
              className="font-display leading-none text-nosh-cream"
              style={{ fontSize: "clamp(48px, 10vw, 120px)" }}
            >
              {word}
            </motion.span>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="font-heading text-2xl text-nosh-cream mb-4 tracking-wider">
                {feature.title}
              </h3>
              <p className="text-nosh-gray font-body leading-relaxed max-w-xs">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandStatement;
