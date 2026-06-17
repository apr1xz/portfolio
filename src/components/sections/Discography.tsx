"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";

const releases = [
    {
        id: 1,
        title: "Blind Faith",
        artwork: "/artworks/blind_faith.jpg",
        url: "https://avexedm.lnk.to/blind-faithTW",
    },
    {
        id: 2,
        title: "Horizon",
        artwork: "/artworks/horizon.jpg",
        url: "https://artists.landr.com/horizon_apr1x",
    },
    {
        id: 3,
        title: "HIGH",
        artwork: "/artworks/high.jpg",
        url: "https://artists.landr.com/high_single",
    },
    {
        id: 4,
        title: "Anywhere",
        artwork: "/artworks/anywhere.jpg",
        url: "https://artists.landr.com/057914001692",
    },
    {
        id: 5,
        title: "Awaking",
        artwork: "/artworks/awaking.png",
        url: "https://artists.landr.com/990591650565",
    },
    {
        id: 6,
        title: "Departure",
        artwork: "/artworks/departure.jpg",
        url: "https://artists.landr.com/990591646308",
    },
    {
        id: 7,
        title: "Stardust",
        artwork: "/artworks/stardust.png",
        url: "https://artists.landr.com/apr1x-stardust",
    },
    {
        id: 8,
        title: "You & I",
        artwork: "/artworks/you_and_i.jpg",
        url: "https://artists.landr.com/057914001692",
    },
];

const platforms = [
    { name: "Spotify", url: "https://onl.sc/WnTXXE7" },
    { name: "SoundCloud", url: "https://soundcloud.com/apr1x" },
    { name: "Apple Music", url: "#" },
];

export default function Discography() {
    const [activeIndex, setActiveIndex] = useState(4);
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    const handleSlideClick = (index: number) => {
        const release = releases[index];
        if (release?.url) {
            window.open(release.url, "_blank", "noopener,noreferrer");
        }
    };

    if (!isMounted) {
        return (
            <section className="min-h-screen py-24 bg-transparent overflow-hidden flex flex-col justify-center">
                <div className="max-w-7xl mx-auto px-4">
                    <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-white/90">Discography</h2>
                    <div className="h-[400px] flex items-center justify-center">
                        <div className="text-white/30">Loading...</div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen py-24 bg-transparent overflow-hidden flex flex-col justify-center">
            <div className="max-w-7xl mx-auto px-4 w-full">
                <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-white/90">Discography</h2>
            </div>

            <div className="relative coverflow-container w-full">
                <Swiper
                    effect={"coverflow"}
                    grabCursor={true}
                    centeredSlides={true}
                    slidesPerView={"auto"}
                    initialSlide={4}
                    speed={600}
                    coverflowEffect={{
                        rotate: 25,
                        stretch: 0,
                        depth: 250,
                        modifier: 1,
                        slideShadows: true,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[EffectCoverflow, Pagination]}
                    className="w-full py-8"
                    onSlideChange={(swiper: SwiperType) => setActiveIndex(swiper.realIndex)}
                >
                    {releases.map((release, index) => {
                        const distance = Math.abs(index - activeIndex);
                        let blurPx = 0;
                        let opacity = 1;
                        if (distance === 3) { blurPx = 4; opacity = 0.85; }
                        else if (distance === 4) { blurPx = 14; opacity = 0.25; }
                        else if (distance >= 5) { blurPx = 24; opacity = 0; }
                        return (
                        <SwiperSlide
                            key={release.id}
                            className="discography-slide"
                            style={{
                                filter: `blur(${blurPx}px)`,
                                opacity,
                                transition: "filter 0.4s ease, opacity 0.4s ease",
                                pointerEvents: distance >= 4 ? "none" : "auto",
                            }}
                        >
                            <div
                                onClick={() => handleSlideClick(index)}
                                className="relative cursor-pointer group"
                                style={{ perspective: "1000px" }}
                            >
                                {/* Main Album Cover */}
                                <div
                                    className="relative aspect-square rounded-xl overflow-hidden shadow-2xl border border-white/10"
                                    style={{
                                        transformStyle: "preserve-3d",
                                    }}
                                >
                                    <Image
                                        src={release.artwork}
                                        alt={release.title}
                                        fill
                                        className="object-cover"
                                    />
                                    {/* Click overlay with icon */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                                        <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 border border-white/30 hover:bg-white/30 transition-colors">
                                            <ExternalLink className="text-white" size={28} />
                                        </div>
                                    </div>
                                </div>

                                {/* Reflection */}
                                <div
                                    className="relative h-12 w-full rounded-b-xl overflow-hidden mt-1"
                                    style={{
                                        transform: "scaleY(-1)",
                                        maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 30%)",
                                        WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0.25) 0%, transparent 30%)",
                                    }}
                                >
                                    <Image
                                        src={release.artwork}
                                        alt=""
                                        fill
                                        className="object-cover object-bottom opacity-30 blur-[1px]"
                                    />
                                </div>
                            </div>
                        </SwiperSlide>
                        );
                    })}
                </Swiper>

                {/* Active Song Title */}
                <div className="text-center mt-4">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeIndex}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                                {releases[activeIndex]?.title}
                            </h3>
                            <p className="text-sm text-white/50">Apr1x</p>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 w-full">
                <div className="flex flex-wrap justify-center gap-6 mt-16">
                    {platforms.map((platform, index) => (
                        <motion.a
                            key={platform.name}
                            href={platform.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + index * 0.1 }}
                            className="flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:scale-105"
                        >
                            <span className="font-medium">{platform.name}</span>
                            <ExternalLink size={16} className="text-white/50" />
                        </motion.a>
                    ))}
                </div>
            </div>

            {/* Custom pagination styles */}
            <style jsx global>{`
                .coverflow-container {
                    width: 100%;
                    overflow: hidden;
                }
                .coverflow-container .swiper {
                    overflow: visible;
                }
                .swiper-pagination {
                    position: relative !important;
                    margin-top: 1.5rem !important;
                }
                .swiper-pagination-bullet {
                    width: 5px !important;
                    height: 5px !important;
                    background: rgba(255, 255, 255, 0.4) !important;
                    opacity: 1 !important;
                    margin: 0 3px !important;
                    transition: all 0.3s ease !important;
                    border-radius: 50% !important;
                }
                .swiper-pagination-bullet-active {
                    background: #3b82f6 !important;
                }
                .discography-slide {
                    width: 280px !important;
                    max-width: 80vw;
                }
                @media (max-width: 767px) {
                    .discography-slide {
                        width: 200px !important;
                        max-width: 60vw;
                    }
                }
            `}</style>
        </section>
    );
}
