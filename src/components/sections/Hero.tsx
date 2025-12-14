"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
            {/* Background Gradient / Image Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-br from-black via-[#1a0b00] to-black z-0" />

            {/* Abstract Shapes (Placeholder for now) */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 2 }}
                className="absolute w-[500px] h-[500px] bg-orange-500/20 rounded-full blur-[100px] top-1/4 left-1/4"
            />

            <div className="relative z-10 text-center px-4">
                <motion.h1
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-6xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50"
                >
                    Hello,
                    <br />
                    My World
                </motion.h1>
                <motion.p
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="mt-6 text-lg md:text-xl text-white/60 tracking-widest uppercase"
                >
                    Portfolio 2025
                </motion.p>
            </div>
        </section>
    );
}
