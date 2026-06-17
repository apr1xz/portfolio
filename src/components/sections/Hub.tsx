"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const hubItems = [
    { id: 1, title: "Shift Maker", category: "Web Site", url: "http://www.makeshiftptj.shop/index.php", image: "/shift-maker-thumb.png" },
    { id: 2, title: "Coming Soon", category: "Web App", url: "#" },
    { id: 3, title: "Coming Soon", category: "Creative Coding", url: "#" },
    { id: 4, title: "Coming Soon", category: "Web Site", url: "#" },
];

export default function Hub() {
    return (
        <section className="min-h-screen py-32 px-4 md:px-12 bg-transparent relative">
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="mb-20">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="block text-xs tracking-[0.4em] text-white/30 font-mono mb-4 uppercase"
                    >
                        Selected Projects
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white"
                    >
                        Work{" "}
                        <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-orange-200">
                            Hub
                        </span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {hubItems.map((item, index) => (
                        <a
                            key={item.id}
                            href={item.url}
                            target={item.url !== "#" ? "_blank" : "_self"}
                            rel={item.url !== "#" ? "noopener noreferrer" : ""}
                            className="block"
                        >
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ y: -4 }}
                                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 hover:border-white/20 transition-colors duration-500 cursor-pointer"
                            >
                                {item.image ? (
                                    <div className="absolute inset-0">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors duration-500" />
                                    </div>
                                ) : (
                                    <div className="absolute inset-0 bg-white/[0.03]">
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent" />
                                    </div>
                                )}

                                {/* Content overlay */}
                                <div className="absolute inset-0 p-8 flex flex-col justify-between z-10">
                                    <div className="flex items-center gap-2">
                                        <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                                        <span className="text-xs font-mono tracking-[0.2em] text-orange-400/80 uppercase">{item.category}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-orange-100 transition-colors duration-300">
                                            {item.title}
                                        </h3>
                                        {item.url !== "#" && (
                                            <motion.span
                                                initial={{ opacity: 0, x: -10 }}
                                                whileInView={{ opacity: 1, x: 0 }}
                                                className="inline-block mt-3 text-xs font-mono tracking-wider text-white/30 group-hover:text-white/60 transition-colors"
                                            >
                                                View Project →
                                            </motion.span>
                                        )}
                                    </div>
                                </div>

                                {/* Corner number */}
                                <span className="absolute top-6 right-6 font-serif italic text-4xl text-white/[0.04] group-hover:text-white/[0.08] transition-colors duration-500 z-10">
                                    0{index + 1}
                                </span>
                            </motion.div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
