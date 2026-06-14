"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuData, MenuItem } from "@/lib/menuData";
import Image from "next/image";
import { cn } from "@/lib/utils";

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "smash", label: "Smash Burgers" },
    { id: "zing", label: "Zing Burgers" },
    { id: "chicken", label: "Fried Chicken" },
    { id: "wraps", label: "Wraps" },
    { id: "fries", label: "Fries" },
    { id: "drinks", label: "Drinks" },
  ];

  const filteredItems = activeCategory === "all"
    ? menuData
    : menuData.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="bg-nosh-black py-32">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <span className="text-nosh-red font-body font-bold uppercase tracking-[0.3em] mb-4 block">
            THE MENU
          </span>
          <h2 className="text-nosh-cream font-heading leading-tight" style={{ fontSize: "clamp(40px, 6vw, 80px)" }}>
            CRAFTED WITH<br />OBSESSION.
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-4 mb-16 no-scrollbar overflow-x-auto pb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "px-8 py-3 font-heading uppercase text-sm tracking-widest transition-all relative",
                activeCategory === cat.id
                  ? "text-white"
                  : "text-nosh-gray hover:text-white border border-nosh-border"
              )}
            >
              {cat.label}
              {activeCategory === cat.id && (
                <motion.div
                  layoutId="active-cat"
                  className="absolute inset-0 bg-nosh-red -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

const MenuCard = ({ item }: { item: MenuItem }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -10 }}
      className="bg-nosh-charcoal group relative overflow-hidden"
    >
      {/* Image Container */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <Image
          src={item.image || "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"}
          alt={item.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {item.popular && (
          <div className="absolute top-4 right-4 bg-nosh-amber text-nosh-black px-3 py-1 font-heading text-xs uppercase tracking-tighter font-bold">
            POPULAR
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-8 border-l-0 group-hover:border-l-4 border-nosh-red transition-all">
        <h3 className="font-heading text-2xl text-nosh-cream mb-2">{item.name}</h3>
        <p className="text-nosh-gray font-body text-sm mb-6 line-clamp-2 h-10">
          {item.description}
        </p>

        <div className="flex items-center justify-between pt-6 border-t border-nosh-border">
          <span className="font-display text-2xl text-nosh-red">
            Rs. {item.price}
          </span>
          <button className="text-white font-heading uppercase text-sm tracking-widest hover:text-nosh-red transition-colors">
            + Add to Order
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default MenuSection;
