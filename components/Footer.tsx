"use client";

import React from "react";
import { Flame, MapPin, Clock } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-nosh-black border-t border-nosh-border pt-32 pb-16">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-24">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <span className="text-3xl font-display text-nosh-red flex items-center gap-2">
                NOSH <Flame className="w-8 h-8 fill-nosh-red" />
              </span>
            </Link>
            <p className="text-nosh-gray font-body leading-relaxed">
              Premium smash burgers and more.<br />
              The best crunch in Islamabad.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading text-xl mb-8 tracking-widest">LINKS</h4>
            <ul className="space-y-4 font-body text-nosh-gray text-sm uppercase tracking-widest">
              <li><Link href="#menu" className="hover:text-nosh-red transition-colors">Menu</Link></li>
              <li><Link href="#gallery" className="hover:text-nosh-red transition-colors">Gallery</Link></li>
              <li><Link href="#story" className="hover:text-nosh-red transition-colors">Our Story</Link></li>
              <li><Link href="#" className="hover:text-nosh-red transition-colors">Order Now</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading text-xl mb-8 tracking-widest">VISIT US</h4>
            <div className="space-y-6 text-nosh-gray font-body">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 shrink-0 text-nosh-red" />
                <span>Taqwa Market, G-9/4, Islamabad</span>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 shrink-0 text-nosh-red" />
                <span>Open: 1PM – 3AM Daily</span>
              </div>
            </div>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-white font-heading text-xl mb-8 tracking-widest">FOLLOW</h4>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-nosh-charcoal flex items-center justify-center hover:bg-nosh-red transition-colors group">
                <span className="text-white font-bold">IG</span>
              </a>
              <a href="#" className="w-12 h-12 bg-nosh-charcoal flex items-center justify-center hover:bg-nosh-red transition-colors group">
                <span className="font-bold text-lg text-white">𝕏</span>
              </a>
              <a href="#" className="w-12 h-12 bg-nosh-charcoal flex items-center justify-center hover:bg-nosh-red transition-colors group">
                <span className="font-bold text-lg text-white">fp</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-16 border-t border-nosh-border gap-8">
          <p className="text-nosh-gray font-body text-xs uppercase tracking-[0.2em]">
            © 2025 NOSH BURGERS & MORE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-nosh-gray font-body text-xs uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
