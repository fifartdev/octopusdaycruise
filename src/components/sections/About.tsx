"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Anchor, Heart, Users } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".about-badge", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
      gsap.from(".about-image-wrap", {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
      gsap.from(".about-text", {
        x: 60,
        opacity: 0,
        duration: 1,
        delay: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
      gsap.from(".about-stat", {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: ".about-stats", start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="bg-sand py-24 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Badge */}
        <div className="about-badge flex justify-center mb-12">
          <span className="inline-flex items-center gap-2 bg-turquoise-light text-aegean text-sm font-semibold px-4 py-2 rounded-full tracking-wide uppercase">
            <Anchor className="w-4 h-4" />
            Our Story
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Visual panel */}
          <div className="about-image-wrap relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-4/3">
              <Image
                src="/images/image-1.jpg"
                alt="ALMYRA — traditional wooden Kaiki at Kallithea Marina"
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 max-w-[200px]">
              <div className="p-2 bg-turquoise-light rounded-xl">
                <Heart className="w-5 h-5 text-aegean fill-aegean" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Rated</p>
                <p className="font-semibold text-midnight text-sm">Exceptional ★★★★★</p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="about-text flex flex-col gap-6">
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-midnight leading-tight">
              A Piece of Living
              <br />
              <span className="text-aegean italic">Maritime History</span>
            </h2>

            <p className="font-body text-muted-foreground leading-relaxed">
              ALMYRA is not just a boat — she is a hand-crafted wooden Kaiki, a vessel
              that has sailed these waters for generations. While others rush on modern
              yachts, we invite you to slow down and feel the Aegean as it was meant to
              be experienced.
            </p>

            <p className="font-body text-muted-foreground leading-relaxed">
              Departing from the last pier of Kallithea Marina, we navigate the
              crystal-clear waters of the Saronic Gulf. Whether you choose our
              <strong className="text-aegean"> Morning Bliss</strong> for refreshing
              swims in hidden coves, or our{" "}
              <strong className="text-aegean">Golden Hour Sunset</strong> to witness
              the sun melting into the horizon, the feeling of salt air on a wooden deck
              is simply unmatched.
            </p>

            <div className="flex items-start gap-3 bg-turquoise-light rounded-2xl p-5">
              <Users className="w-5 h-5 text-aegean mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-midnight text-sm mb-1">
                  Greek Philoxenia on Every Voyage
                </p>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Our Captain and dedicated Host/Hostess treat every guest like family —
                  serving authentic meze, chilled wine, and stories of Greek maritime
                  tradition. This is the true spirit of Philoxenia.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="about-stats grid grid-cols-2 sm:grid-cols-4 gap-6 mt-20">
          {[
            { value: "2", label: "Daily Sailings", sub: "Morning & Sunset" },
            { value: "8", label: "Max Guests", sub: "Intimate experience" },
            { value: "€120", label: "From per person", sub: "All-inclusive" },
            { value: "24h", label: "Free Cancellation", sub: "Full refund" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="about-stat text-center bg-white rounded-2xl shadow-sm p-6 border border-sea-foam"
            >
              <p className="font-display text-4xl font-bold text-aegean">{stat.value}</p>
              <p className="font-semibold text-midnight text-sm mt-1">{stat.label}</p>
              <p className="text-muted-foreground text-xs mt-0.5">{stat.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
