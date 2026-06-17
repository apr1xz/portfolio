"use client";

import { motion } from "framer-motion";

export default function Music() {
    return (
        <section className="min-h-[80vh] flex items-center justify-center bg-transparent relative overflow-hidden">
            {/* Decorative rings */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.06, scale: 1 }}
                transition={{ duration: 2 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/10"
            />
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 0.04, scale: 1 }}
                transition={{ duration: 2, delay: 0.3 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-orange-400/10"
            />

            <div className="px-4 md:px-12 max-w-5xl mx-auto text-center relative z-10">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="block text-xs tracking-[0.4em] text-orange-400/60 font-mono mb-6 uppercase"
                >
                    Artist / Producer
                </motion.span>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-4"
                >
                    <span className="block text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white">Music is</span>
                    <span className="block font-serif italic text-5xl md:text-7xl lg:text-8xl text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-rose-300 to-amber-200 mt-1">Life</span>
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="w-16 h-px bg-gradient-to-r from-transparent via-orange-400/50 to-transparent mx-auto my-8"
                />

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-base md:text-lg text-white/50 max-w-2xl mx-auto leading-relaxed"
                >
                    「Apr1x」名義でプログレッシブハウスを制作。聴き手の感情を動かす「ストーリー性」を重視し、映画のような没入感と高揚感を両立させるサウンドを追求しています。
                </motion.p>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-base md:text-lg text-white/50 max-w-2xl mx-auto leading-relaxed mt-4"
                >
                    この活動を通じて、一つの作品を完成まで導く遂行力と、ユーザーの視点に立ってコンテンツを作り込む客観的視点を養いました。
                </motion.p>
            </div>
        </section>
    );
}
