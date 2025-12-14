"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Placeholder data for hub items
const hubItems = [
    { id: 1, title: "Shift Maker", category: "Web Site", url: "http://www.makeshiftptj.shop/index.php", image: "/shift-maker-thumb.png" },
    { id: 2, title: "準備中", category: "Web App", url: "#" },
    { id: 3, title: "準備中", category: "Creative Coding", url: "#" },
    { id: 4, title: "準備中", category: "Web Site", url: "#" },
];

export default function Hub() {
    return (
        <section className="min-h-screen py-24 px-4 md:px-12 bg-black relative">
            <div className="max-w-7xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-6xl font-bold mb-12 text-white/90"
                >
                    Hub
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                    {hubItems.map((item, index) => (
                        <a
                            key={item.id}
                            href={item.url}
                            target={item.url !== "#" ? "_blank" : "_self"}
                            rel={item.url !== "#" ? "noopener noreferrer" : ""}
                            className="block"
                        >
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                whileHover={{ scale: 1.02 }}
                                className="group relative aspect-video bg-white/5 rounded-xl overflow-hidden cursor-pointer"
                            >
                                {item.image && (
                                    <div className="absolute inset-0">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-black/50 group-hover:bg-black/40 transition-colors duration-300" />
                                    </div>
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-6 flex flex-col justify-end z-10">
                                    <span className="text-sm text-orange-400 mb-2">{item.category}</span>
                                    <h3 className="text-2xl font-bold text-white group-hover:text-orange-200 transition-colors">
                                        {item.title}
                                    </h3>
                                </div>
                            </motion.div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
