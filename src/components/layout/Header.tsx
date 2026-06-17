"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
    { name: "Top", href: "#top" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Hub", href: "#hub" },
    { name: "Music", href: "#music" },
    { name: "Disco", href: "#disco" },
];

export default function Header() {
    // const pathname = usePathname();

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
        // Basic smooth scroll handler if Lenis doesn't catch fragment links automatically
        // or just to ensure smooth behavior.
        if (href.startsWith("#")) {
            e.preventDefault();
            const element = document.querySelector(href);
            if (element) {
                element.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8, ease: "easeOut" }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50"
        >
            <nav className="flex items-center gap-0.5 px-2 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-[8px] shadow-lg shadow-black/20">
                {navItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        onClick={(e) => handleScroll(e, item.href)}
                        className="relative px-3.5 py-2 text-xs font-mono tracking-wider text-white/60 hover:text-white transition-colors rounded-full hover:bg-white/10"
                    >
                        {item.name}
                    </Link>
                ))}
            </nav>
        </motion.header>
    );
}
