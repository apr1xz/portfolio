"use client";

import { motion } from "framer-motion";

export default function YouTube() {
    return (
        <section className="py-32 bg-black relative">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="max-w-6xl mx-auto px-4"
            >
                <div className="flex items-end justify-between mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold">YouTube Channel</h2>
                    <a href="https://www.youtube.com/@apr1x" target="_blank" rel="noopener noreferrer" className="hidden md:block text-orange-400 hover:text-white transition-colors">
                        View Channel →
                    </a>
                </div>

                <div className="aspect-video w-full bg-white/5 rounded-2xl flex items-center justify-center relative group overflow-hidden">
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
