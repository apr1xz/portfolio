"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section className="py-32 px-4 md:px-12 bg-transparent relative">
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="mb-16">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="block text-xs tracking-[0.4em] text-white/30 font-mono mb-4 uppercase"
                    >
                        About Me
                    </motion.span>

                    <motion.h2
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white"
                    >
                        Designed With Attention,{" "}
                        <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-orange-300 to-amber-200">
                            Created For Ideas
                        </span>
                    </motion.h2>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
                    {/* Card 1 — Large */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="md:col-span-2 group relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10 overflow-hidden hover:border-white/20 transition-colors duration-500"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-2 h-2 rounded-full bg-orange-400" />
                                <span className="text-xs font-mono tracking-[0.2em] text-white/40 uppercase">Driven by Curiosity</span>
                            </div>
                            <p className="text-white/70 leading-relaxed text-base md:text-lg max-w-xl">
                                一度始めたことは、納得するまでやり遂げる粘り強さがあります。新しいことへの好奇心が強く、気になったらまず手を動かしてみる行動力を大切にしています。
                            </p>
                            <p className="text-white/70 leading-relaxed text-base md:text-lg max-w-xl mt-4">
                                わからないことはとことん調べ、自分の手で試して理解を深めます。
                            </p>
                        </div>

                        {/* Decorative corner element */}
                        <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden">
                            <div className="absolute -top-16 -right-16 w-32 h-32 rounded-full border border-white/5" />
                            <div className="absolute -top-8 -right-8 w-20 h-20 rounded-full border border-orange-400/10" />
                        </div>
                    </motion.div>

                    {/* Card 2 — Tall accent */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="group relative rounded-2xl border border-white/10 bg-gradient-to-b from-orange-500/[0.06] to-transparent p-8 overflow-hidden hover:border-orange-400/30 transition-colors duration-500 flex flex-col justify-between min-h-[280px]"
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10">
                            <span className="font-serif italic text-6xl md:text-7xl text-transparent bg-clip-text bg-gradient-to-b from-orange-300/60 to-orange-300/10 leading-none block">
                                &ldquo;
                            </span>
                            <p className="font-serif italic text-xl md:text-2xl text-white/80 leading-snug mt-2">
                                Create from zero,<br />build to one.
                            </p>
                        </div>
                        <div className="relative z-10 mt-6">
                            <div className="w-8 h-px bg-orange-400/40" />
                        </div>
                    </motion.div>

                    {/* Card 3 — Creative */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                        className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 overflow-hidden hover:border-white/20 transition-colors duration-500"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-2 h-2 rounded-full bg-violet-400" />
                                <span className="text-xs font-mono tracking-[0.2em] text-white/40 uppercase">Creative</span>
                            </div>
                            <p className="text-white/70 leading-relaxed text-base">
                                ゼロからイチを生み出す企画やクリエイティブな作業が好きで、継続的に学び続ける姿勢を持っています。
                            </p>
                        </div>
                    </motion.div>

                    {/* Card 4 — IT Skills */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="md:col-span-2 group relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 md:p-10 overflow-hidden hover:border-white/20 transition-colors duration-500"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-2 h-2 rounded-full bg-cyan-400" />
                                <span className="text-xs font-mono tracking-[0.2em] text-white/40 uppercase">Full-Stack Development</span>
                            </div>
                            <p className="text-white/70 leading-relaxed text-base md:text-lg max-w-2xl">
                                HTML / CSS / JavaScript / Python / PHP / Next.js / Swift / Java などの言語を学習・活用。AIを駆使した効率的な学習やFigmaによるUI設計を取り入れ、フルスタック開発に取り組んでいます。
                            </p>
                        </div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
}
