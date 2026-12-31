"use client";
/* SPDX-License-Identifier: MIT
MIT License

Copyright (c) 2026 Yugha S. (Spy UI) — original portions and modifications only

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Code-only license; third-party assets and trademark rights are excluded.
*/
// Source: Spy UI – Animated React & Next.js UI Component Library | https://spyui.online

import React from "react";
import { motion } from "framer-motion";
import { Star, Smartphone, Download } from "lucide-react";

const neutralArt = (tone = "#64748b", accent = "#cbd5e1") =>
  "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="700" viewBox="0 0 900 700"><rect width="900" height="700" fill="${tone}"/><circle cx="680" cy="130" r="95" fill="${accent}" opacity=".6"/><path d="M0 530 260 240 450 465 630 310 900 565V700H0Z" fill="${accent}" opacity=".7"/><rect x="100" y="80" width="240" height="26" rx="13" fill="#ffffff" opacity=".35"/></svg>`);

export default function AppDownloadCta({ primaryUrl, secondaryUrl, primaryImage = neutralArt("#12433b","#6ee7b7"), secondaryImage = neutralArt("#172554","#93c5fd") }: { primaryUrl?: string; secondaryUrl?: string; primaryImage?: string; secondaryImage?: string } = {}) {
  return (
    <section className="w-full h-full min-h-[100vh] flex flex-col items-center justify-center p-4 md:p-8 bg-zinc-50 dark:bg-[#020202] font-sans">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="relative w-full rounded-[2.5rem] bg-white/60 dark:bg-zinc-900/40 border border-zinc-200 dark:border-white/10 overflow-hidden shadow-2xl dark:shadow-[0_0_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl">
          
          {/* Subtle Emerald Glow inside card */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/10 dark:bg-emerald-500/5 blur-[100px] rounded-full pointer-events-none translate-x-1/3 -translate-y-1/3" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center p-6 md:p-10 lg:p-12 pb-0 lg:pb-12 relative z-10">
            
            {/* Left: Content */}
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left z-20 pb-10 lg:pb-0 pt-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-center gap-1 text-emerald-500 mb-5"
              >
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" className="drop-shadow-sm" />
                ))}
                <span className="text-zinc-700 dark:text-zinc-200 ml-2 font-bold text-xs tracking-wide">Made for mobile</span>
              </motion.div>

              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white mb-5 leading-[1.15]"
              >
                Your entire workflow, <br />
                <span className="text-emerald-500 dark:text-emerald-400">now in your pocket.</span>
              </motion.h2>

              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-base text-zinc-600 dark:text-zinc-400 mb-8 max-w-md font-medium leading-relaxed"
              >
                Take your workflow wherever you go. Connect your own mobile app download links.
              </motion.p>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
              >
                <a href={primaryUrl ?? "#"} className="flex items-center justify-center gap-3 px-5 py-3 bg-zinc-900 dark:bg-white hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-black rounded-xl transition-all hover:scale-105 active:scale-95 shadow-xl group border border-transparent">
                  <Smartphone className="w-6 h-6" aria-hidden="true" />
                  <div className="text-left flex flex-col">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-zinc-400 dark:text-zinc-500 leading-none mb-1">Download for</span>
                    <span className="text-base font-extrabold leading-none">Mobile</span>
                  </div>
                </a>
                
                <a href={secondaryUrl ?? "#"} className="flex items-center justify-center gap-3 px-5 py-3 bg-white dark:bg-zinc-800/80 hover:bg-zinc-100 dark:hover:bg-zinc-700/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg group backdrop-blur-md">
                  <Download className="w-5 h-5" aria-hidden="true" />
                  <div className="text-left flex flex-col">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-zinc-500 dark:text-zinc-400 leading-none mb-1">Get it for</span>
                    <span className="text-base font-extrabold leading-none">Other devices</span>
                  </div>
                </a>
              </motion.div>
            </div>

            {/* Right: Mockup Phones */}
            <div className="relative h-[250px] lg:h-[350px] w-full flex items-start justify-center lg:justify-end">
              
              <motion.div
                initial={{ opacity: 0, y: 150, rotate: -5 }}
                whileInView={{ opacity: 1, y: 30, rotate: -5 }}
                viewport={{ once: true }}
                transition={{ duration: 1, type: "spring", bounce: 0.4 }}
                className="absolute left-1/2 lg:left-auto lg:right-[15%] -translate-x-1/2 lg:translate-x-0 top-0 w-[160px] md:w-[200px] aspect-[1/2] bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[5px] border-zinc-900 dark:border-zinc-950 overflow-hidden z-20"
              >
                {/* Neutral phone camera */}
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-black rounded-full z-20" />
                <img src={primaryImage} alt="App UI" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 150, rotate: 8 }}
                whileInView={{ opacity: 1, y: 60, rotate: 8 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.15, type: "spring", bounce: 0.4 }}
                className="absolute left-1/2 lg:left-auto lg:-right-[5%] -translate-x-1/4 lg:translate-x-0 top-0 w-[140px] md:w-[180px] aspect-[1/2] bg-zinc-900 rounded-[2rem] shadow-2xl border-[5px] border-zinc-800 dark:border-zinc-900 overflow-hidden hidden sm:block z-10"
              >
                <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-14 h-3 bg-black rounded-full z-20" />
                <img src={secondaryImage} alt="App UI Dark" className="w-full h-full object-cover opacity-90 grayscale-[0.2]" />
              </motion.div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
