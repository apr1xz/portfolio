"use client";

import { motion } from "framer-motion";

export default function YouTube() {
    return (
        <section className="py-32 bg-transparent relative">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="max-w-6xl mx-auto px-4 relative z-10"
            >
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="block text-xs tracking-[0.4em] text-white/30 font-mono mb-4 uppercase"
                        >
                            Channel
                        </motion.span>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                            YouTube{" "}
                            <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-red-300 to-rose-200">
                                Channel
                            </span>
                        </h2>
                    </div>
                    <a href="https://www.youtube.com/@apr1x" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 text-sm font-mono tracking-wider text-white/30 hover:text-white/70 transition-colors">
                        View Channel
                        <span className="text-red-400">→</span>
                    </a>
                </div>

                <div className="aspect-video w-full rounded-2xl overflow-hidden border border-white/10 relative group">
                    <iframe
                        className="w-full h-full"
                        src="https://www.youtube.com/embed/2e1gfuKObdU?si=pKQg2efx8i3SFE_o"
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    ></iframe>
                </div>
            </motion.div>
        </section>
    );
}
