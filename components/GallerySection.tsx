"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  { src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", alt: "Signature Smash", span: "row-span-2 col-span-2" },
  { src: "https://images.unsplash.com/photo-1550547660-d9450f859349", alt: "Burger Detail", span: "row-span-1 col-span-1" },
  { src: "https://images.unsplash.com/photo-1571091718767-18b5b1457add", alt: "The Stack", span: "row-span-1 col-span-1" },
  { src: "https://images.unsplash.com/photo-1553979459-d2229ba7433a", alt: "Loaded Fries", span: "row-span-1 col-span-2" },
  { src: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d", alt: "Fried Chicken", span: "row-span-2 col-span-1" },
  { src: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd", alt: "Burger Close", span: "row-span-1 col-span-1" },
];

const GallerySection = () => {
  return (
    <section id="gallery" className="bg-nosh-black py-40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-nosh-cream font-heading mb-4" style={{ fontSize: "clamp(40px, 6vw, 80px)" }}>
            THE VIBE.
          </h2>
          <p className="text-nosh-gray font-body text-xl">
            Real food. Real people. Real cravings.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 grid-rows-3 gap-4 h-[1200px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`${img.span} relative group overflow-hidden`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <motion.div
                initial={{ y: "100%" }}
                whileHover={{ y: 0 }}
                className="absolute inset-0 bg-nosh-red/80 flex items-center justify-center p-6"
              >
                <span className="text-white font-heading text-2xl uppercase tracking-widest text-center">
                  {img.alt}
                </span>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
