"use client";

import { motion } from "framer-motion";

export default function Music() {
    return (
        <section className="min-h-[80vh] flex items-center justify-center bg-[#050505] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-orange-900/10 to-transparent pointer-events-none" />

            <div className="px-4 md:px-12 max-w-5xl mx-auto text-center relative z-10">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="block text-sm tracking-[0.2em] text-orange-500 mb-4"
                >
                    ARTIST / PRODUCER
                </motion.span>

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-8xl font-bold mb-8 leading-tight"
                >
                    Music is Life
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed"
                >
                    私は趣味として、DTMを用いた楽曲制作に注力してきました。「Apr1x」という名義で、主にプログレッシブハウスというジャンルの楽曲を制作しています。
                </motion.p>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed mt-6"
                >
                    制作においては、単に音を重ねるだけでなく、聴き手の感情を動かす「ストーリー性」を重視しています。映画のような没入感と高揚感を両立させるため、最新のトレンド（現代的なサウンド要素）を研究しつつ、細部のメロディや音質調整にまで徹底してこだわっています。この活動を通じて、一つの作品を完成まで導く遂行力と、ユーザー（リスナー）の視点に立ってコンテンツを作り込む客観的視点を養いました。
                </motion.p>
            </div>
        </section>
    );
}
