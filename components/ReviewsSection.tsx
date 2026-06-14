"use client";

import React, { useRef } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { text: "Never disappoints. Best burger in all of G-9. The Shroomer is insane.", author: "Ahsan K.", stars: 5 },
  { text: "Ordered at 2AM and they delivered faster than I expected. Packaging was perfect.", author: "Fatima R.", stars: 5 },
  { text: "Beats KFC's zinger. I said what I said.", author: "Bilal M.", stars: 5 },
  { text: "The Midnight Special combo is unbeatable value. 10/10.", author: "Huma S.", stars: 5 },
  { text: "Great quality, good prices. Nosh has spoiled me for other burgers.", author: "Usman T.", stars: 5 },
];

const ReviewsSection = () => {
  const constraintsRef = useRef(null);

  return (
    <section className="bg-nosh-dark py-40 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-nosh-cream font-heading mb-8 leading-none" style={{ fontSize: "clamp(40px, 6vw, 80px)" }}>
            ISLAMABAD SAID IT.<br />NOT US.
          </h2>
          <div className="inline-flex items-center gap-4 bg-nosh-charcoal px-6 py-3">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-nosh-amber text-nosh-amber" />
              ))}
            </div>
            <span className="text-nosh-cream font-body text-sm font-bold uppercase tracking-widest">
              4.9 / 5 · 1,000+ Reviews on Foodpanda
            </span>
          </div>
        </div>

        <div ref={constraintsRef} className="cursor-grab active:cursor-grabbing overflow-hidden">
          <motion.div
            drag="x"
            dragConstraints={constraintsRef}
            dragElastic={0.2}
            className="flex gap-8"
          >
            {reviews.map((review, i) => (
              <ReviewCard key={i} review={review} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ReviewCard = ({ review }: { review: typeof reviews[0] }) => {
  return (
    <div className="bg-nosh-charcoal p-12 w-[400px] shrink-0 border-b-4 border-transparent hover:border-nosh-red transition-colors relative group">
      <div className="font-display text-nosh-red text-9xl absolute -top-8 -left-2 opacity-10 group-hover:opacity-20 transition-opacity">
        &quot;
      </div>

      <div className="flex gap-1 mb-6">
        {[...Array(review.stars)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-nosh-amber text-nosh-amber" />
        ))}
      </div>

      <p className="text-nosh-cream font-body text-xl mb-12 relative z-10 italic">
        {review.text}
      </p>

      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-nosh-red flex items-center justify-center font-display text-xl text-white">
          {review.author[0]}
        </div>
        <div>
          <p className="text-white font-body font-bold text-sm uppercase tracking-widest">
            {review.author}
          </p>
          <p className="text-nosh-gray font-body text-xs uppercase tracking-[0.2em]">
            Verified Customer
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReviewsSection;
