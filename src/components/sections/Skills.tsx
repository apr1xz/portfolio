"use client";

import { motion } from "framer-motion";

const skillCategories = [
    {
        label: "Languages",
        accent: "from-blue-500/20 to-cyan-500/10",
        dot: "bg-blue-400",
        items: ["HTML", "CSS", "JavaScript", "TypeScript", "Python", "PHP", "Swift", "Java"],
    },
    {
        label: "Frameworks",
        accent: "from-violet-500/20 to-purple-500/10",
        dot: "bg-violet-400",
        items: ["Next.js", "React", "Node.js", "Tailwind CSS"],
    },
    {
        label: "Tools & Design",
        accent: "from-orange-500/20 to-amber-500/10",
        dot: "bg-orange-400",
        items: ["Figma", "Git", "AI-Driven Dev", "DTM / Logic Pro"],
    },
];

export default function Skills() {
    return (
        <section className="py-32 px-4 md:px-12 bg-transparent relative">
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 gap-6">
                    <div>
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="block text-xs tracking-[0.4em] text-white/30 font-mono mb-4 uppercase"
                        >
                            Tech Stack
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white"
                        >
                            The Tools{" "}
                            <span className="font-serif italic text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-200">
                                I Use
                            </span>
                        </motion.h2>
                    </div>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-white/30 text-sm font-mono max-w-xs"
                    >
                        Constantly learning, always building.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={category.label}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                            className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 overflow-hidden hover:border-white/20 transition-all duration-500"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-b ${category.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-8">
                                    <div className={`w-2 h-2 rounded-full ${category.dot}`} />
                                    <h3 className="text-xs font-mono tracking-[0.2em] text-white/40 uppercase">
                                        {category.label}
                                    </h3>
                                </div>

                                <div className="space-y-3">
                                    {category.items.map((skill, skillIndex) => (
                                        <motion.div
                                            key={skill}
                                            initial={{ opacity: 0, x: -10 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{
                                                duration: 0.3,
                                                delay: catIndex * 0.1 + skillIndex * 0.05,
                                            }}
                                            className="flex items-center gap-3 group/item"
                                        >
                                            <div className="w-5 h-px bg-white/10 group-hover/item:bg-orange-400/40 transition-colors duration-300" />
                                            <span className="text-white/60 text-sm md:text-base group-hover/item:text-white/90 transition-colors duration-300">
                                                {skill}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* Corner number */}
                            <span className="absolute bottom-4 right-6 font-serif italic text-5xl text-white/[0.03] group-hover:text-white/[0.06] transition-colors duration-500">
                                0{catIndex + 1}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
