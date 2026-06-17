"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">

            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 1 }}
                    className="text-xs font-mono tracking-[0.4em] text-white/30 mb-8 uppercase"
                >
                    Portfolio 2025 — Developer & Artist
                </motion.p>

                <motion.h1
                    initial={{ y: 60, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="mb-6"
                >
                    <span className="block text-6xl md:text-8xl lg:text-[9rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 leading-[0.9]">
                        Hello,
                    </span>
                    <span className="block font-serif italic text-5xl md:text-7xl lg:text-[7rem] text-transparent bg-clip-text bg-gradient-to-br from-orange-200 via-white to-orange-300/80 leading-[1.1] mt-2">
                        My World
                    </span>
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 1 }}
                    className="w-24 h-px bg-gradient-to-r from-transparent via-orange-400/60 to-transparent mx-auto my-8"
                />

                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="text-base md:text-lg text-white/40 font-mono tracking-wider"
                >
                    Developer / Artist / Creator
                </motion.p>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute -bottom-32 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <span className="text-[10px] font-mono tracking-[0.3em] text-white/20 uppercase">Scroll</span>
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="w-px h-8 bg-gradient-to-b from-white/20 to-transparent"
                    />
                </motion.div>
            </div>
        </section>
    );
}
