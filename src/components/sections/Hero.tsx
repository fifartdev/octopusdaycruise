"use client";

import { useRef, useLayoutEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { Sun, Sunset, ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered entrance
      gsap.from(".hero-content > *", {
        y: 50,
        opacity: 0,
        duration: 1.1,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.3,
      });

      // Parallax on scroll
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 30,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div ref={bgRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/images/hero-image.jpg"
          alt="ALMYRA sailing on the Athenian Riviera"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Base dark tint for overall legibility */}
        <div className="absolute inset-0 bg-midnight/30" />
        {/* Gradient overlay — heavier at top and bottom */}
        <div className="absolute inset-0 bg-linear-to-b from-midnight/50 via-midnight/10 to-midnight/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center hero-content">
        <p className="text-turquoise font-body text-sm font-semibold tracking-[0.2em] uppercase mb-4">
          Kallithea Marina · Athens Riviera
        </p>

        <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
          Sail Into the
          <br />
          <span className="text-turquoise italic">Aegean Dream</span>
        </h1>

        <p className="font-body text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Private day cruises aboard <strong className="text-white">ALMYRA</strong> — a
          beautifully restored traditional wooden Kaiki. Greek meze, local wine, hidden
          coves, and a crew that treats you like family.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            asChild
            size="lg"
            className="bg-white text-aegean hover:bg-turquoise-light font-semibold rounded-full px-8 py-3 text-base gap-2 shadow-lg"
          >
            <Link href="#book?type=morning">
              <Sun className="w-5 h-5" />
              Morning Bliss
            </Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-2 border-white text-white hover:bg-white hover:text-aegean font-semibold rounded-full px-8 py-3 text-base gap-2 bg-white/10 backdrop-blur-sm"
          >
            <Link href="#book?type=sunset">
              <Sunset className="w-5 h-5" />
              Golden Hour Sunset
            </Link>
          </Button>
        </div>

        <p className="text-white/50 text-sm mt-8">
          From <span className="text-white font-semibold">€120</span> per person · Max 8 guests · Free cancellation
        </p>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        aria-label="Scroll to next section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce cursor-pointer p-2 rounded-full hover:bg-white/10 transition-colors"
      >
        <ChevronDown className="w-6 h-6 text-white/70" />
      </button>
    </section>
  );
}
