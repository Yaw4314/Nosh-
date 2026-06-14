"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const WhyNosh = () => {
  const panels = [
    {
      title: "THE SMASH TECHNIQUE",
      description: "Both patties hit 400°C iron simultaneously. Smashed flat. Maillard reaction kicks in within seconds. Result: crust you can hear, juices that don't escape.",
    },
    {
      title: "4.9 STARS. 1,000+ REVIEWS.",
      description: "Not bought. Not faked. Just Islamabad telling you what they actually think about the best burger in G-9.",
    },
    {
      title: "OPEN WHEN THE CITY SLEEPS",
      description: "1PM to 3AM. For the night owls, the post-party crowd, the late shift workers, and everyone who just needs something real.",
    },
  ];

  return (
    <section className="bg-nosh-dark min-h-screen">
      <div className="flex flex-col md:flex-row">
        {/* Left: Sticky Image */}
        <div className="md:w-1/2 h-[50vh] md:h-screen md:sticky md:top-0">
          <Image
            src="https://images.unsplash.com/photo-1571091718767-18b5b1457add"
            alt="Cooking smash burger"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-nosh-black/40" />
        </div>

        {/* Right: Scrolling Content */}
        <div className="md:w-1/2 px-6 py-24 md:px-24 md:py-0">
          {panels.map((panel, i) => (
            <div key={i} className="md:h-screen flex flex-col justify-center mb-24 md:mb-0">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ amount: 0.5 }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="font-heading text-nosh-red text-5xl md:text-7xl mb-8 leading-tight">
                  {panel.title}
                </h2>
                <p className="text-nosh-gray font-body text-xl md:text-2xl leading-relaxed">
                  {panel.description}
                </p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyNosh;
