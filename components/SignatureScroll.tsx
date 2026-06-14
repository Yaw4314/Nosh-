"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

const signatures = [
  {
    name: "SHROOMER SMASH",
    tagline: "The One They Keep Coming Back For",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349",
  },
  {
    name: "FLAMIN ZING",
    tagline: "Not For The Faint-Hearted",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d",
  },
  {
    name: "MIDNIGHT COMBO",
    tagline: "The 3AM Saviour",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
  },
  {
    name: "NOSH FRIES",
    tagline: "The Supporting Act That Steals The Show",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a",
  },
];

const SignatureScroll = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-nosh-black">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 px-24">
          {signatures.map((item, i) => (
            <SignatureCard key={i} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const SignatureCard = ({ item }: { item: typeof signatures[0] }) => {
  return (
    <div className="relative h-[70vh] w-[80vw] md:w-[45vw] shrink-0 overflow-hidden group">
      <Image
        src={item.image}
        alt={item.name}
        fill
        className="object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-nosh-black via-nosh-black/20 to-transparent" />

      <div className="absolute bottom-12 left-12 right-12">
        <h3 className="font-display text-nosh-red leading-none mb-4" style={{ fontSize: "clamp(48px, 5vw, 100px)" }}>
          {item.name}
        </h3>
        <p className="text-nosh-cream font-body text-xl uppercase tracking-widest opacity-80">
          {item.tagline}
        </p>
      </div>

      <div className="absolute top-12 left-12 font-heading text-nosh-cream/20 text-9xl select-none">
        0{signatures.indexOf(item) + 1}
      </div>
    </div>
  );
};

export default SignatureScroll;
