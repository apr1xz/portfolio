import SmoothScroll from "@/components/ui/smooth-scroll";
import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Hub from "@/components/sections/Hub";
import Music from "@/components/sections/Music";
import YouTube from "@/components/sections/YouTube";
import Discography from "@/components/sections/Discography";

export default function Home() {
  return (
    <SmoothScroll>
      <Header />
      <main className="w-full text-white relative bg-[#0a0a0a]">
        {/* Single fixed soft ambient gradient — no noise, no blobs */}
        <div
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255, 140, 60, 0.10), transparent 60%),
              radial-gradient(ellipse 70% 50% at 100% 30%, rgba(140, 80, 255, 0.06), transparent 60%),
              radial-gradient(ellipse 70% 50% at 0% 60%, rgba(60, 120, 255, 0.05), transparent 60%),
              radial-gradient(ellipse 80% 60% at 50% 100%, rgba(255, 100, 80, 0.06), transparent 60%)
            `,
          }}
        />

        <div className="relative z-10">
          <div id="top">
            <Hero />
          </div>
          <div id="about">
            <About />
          </div>
          <div id="skills">
            <Skills />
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
          <footer className="py-16 flex flex-col items-center justify-center gap-6">
            <div className="flex gap-8 text-sm font-mono tracking-wider">
              <a href="https://twitter.com/apr1x" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
                X
              </a>
              <a href="https://www.instagram.com/apr1xmusic" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white transition-colors">
                Instagram
              </a>
            </div>
            <p className="text-white/15 text-xs font-mono tracking-wider">
              &copy; 2025 Hello, My World.
            </p>
          </footer>
        </div>
      </main>
    </SmoothScroll>
  );
}
