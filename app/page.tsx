'use client';

import { useRef } from 'react';
import HeroCanvas from '@/components/HeroCanvas';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ChevronDown } from 'lucide-react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Setup simple scroll animations
      const sections = gsap.utils.toArray('.story-section') as HTMLElement[];

      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 100 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              end: 'bottom 20%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Parallax effect on the background elements
      gsap.to('.parallax-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: container.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true
        }
      });
    },
    { scope: container }
  );

  return (
    <div ref={container} className="relative min-h-screen bg-axym-black selection:bg-axym-purple">
      {/* 3D Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        <HeroCanvas />

        {/* Overlay Content */}
        <div className="z-10 text-center pointer-events-none px-4">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter text-axym-light mb-4 drop-shadow-2xl">
            AXYM
          </h1>
          <p className="text-xl md:text-3xl font-medium tracking-widest text-axym-light/80 uppercase">
            The Operating System for Human Potential
          </p>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 z-10 animate-bounce text-axym-light/50">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Storytelling Content */}
      <div className="relative z-10 bg-axym-black">

        {/* Glassmorphic Divider */}
        <div className="h-32 bg-gradient-to-b from-transparent to-axym-black pointer-events-none" />

        <section className="story-section min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden">
           <div className="absolute inset-0 opacity-20 parallax-bg" style={{
                backgroundImage: 'radial-gradient(circle at 50% 50%, #681B8E 0%, transparent 50%)'
           }} />
          <div className="max-w-4xl mx-auto text-center relative z-10 p-12 rounded-3xl bg-axym-dark-gray/20 backdrop-blur-xl border border-axym-light/10 shadow-[0_0_50px_rgba(104,27,142,0.15)]">
            <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight text-axym-light">
              Redefining <span className="text-transparent bg-clip-text bg-gradient-to-r from-axym-purple to-axym-light">Biology</span>
            </h2>
            <p className="text-xl md:text-2xl text-axym-light/80 leading-relaxed font-light">
              We engineer the intersection of luxury biotechnology and daily human performance.
              Our monolith architecture monitors, adapts, and enhances your biological metrics
              in real-time.
            </p>
          </div>
        </section>

        <section className="story-section min-h-screen flex items-center justify-center px-6 py-24">
          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1 relative">
              <div className="absolute inset-0 bg-axym-purple blur-[100px] opacity-20 rounded-full" />
              <div className="aspect-square rounded-2xl bg-gradient-to-tr from-axym-dark-gray to-[#1a1a24] border border-axym-light/5 relative z-10 overflow-hidden flex items-center justify-center shadow-2xl">
                 {/* Abstract visual representation */}
                 <div className="w-1/2 h-1/2 bg-axym-black rounded-full shadow-[inset_0_0_50px_rgba(104,27,142,0.5)] border border-axym-purple/30 animate-pulse" />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight text-axym-light">
                Carbon Fiber Precision
              </h2>
              <p className="text-xl md:text-2xl text-axym-light/80 leading-relaxed font-light mb-8">
                Built with the same materials that send humanity to Mars. Every interface,
                every sensor, designed with absolute zero tolerance for imperfection.
              </p>
              <button className="px-8 py-4 bg-axym-light text-axym-black font-bold tracking-widest uppercase text-sm rounded-full hover:bg-axym-purple hover:text-white transition-all duration-300">
                Explore the Hardware
              </button>
            </div>
          </div>
        </section>

        {/* Footer Area Placeholder */}
        <footer className="py-12 border-t border-axym-dark-gray/30 text-center">
            <p className="text-axym-light/40 text-sm tracking-widest font-medium uppercase">&copy; {new Date().getFullYear()} AXYM. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
