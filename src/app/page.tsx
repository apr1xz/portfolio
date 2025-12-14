import SmoothScroll from "@/components/ui/smooth-scroll";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Hub from "@/components/sections/Hub";
import Music from "@/components/sections/Music";
import YouTube from "@/components/sections/YouTube";
import Discography from "@/components/sections/Discography";

export default function Home() {
  return (
    <SmoothScroll>
      <Header />
      <main className="w-full bg-[#050505] text-white">
        <div id="top">
          <Hero />
        </div>
        <div id="hub">
          <Hub />
        </div>
        <div id="music">
          <Music />
        </div>
        <div id="youtube">
          <YouTube />
        </div>
        <div id="disco">
          <Discography />
        </div>
        <footer className="py-12 bg-black border-t border-white/10 flex flex-col items-center justify-center gap-6">
          <div className="flex gap-8">
            <a href="https://twitter.com/apr1x" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">
              X (Twitter)
            </a>
            <a href="https://www.instagram.com/apr1xmusic" target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white transition-colors">
              Instagram
            </a>
          </div>
          <p className="text-white/20 text-sm">
            &copy; 2025 Hello, My World. All Rights Reserved.
          </p>
        </footer>
      </main>
    </SmoothScroll>
  );
}
