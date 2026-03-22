"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Card, CardContent } from "@/components/ui/card";
import {
  Users,
  UtensilsCrossed,
  Wine,
  Droplets,
  Waves,
  Wifi,
  ShieldCheck,
  FileCheck,
  Car,
  CalendarX,
} from "lucide-react";
import { Anchor } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const inclusions = [
  {
    icon: Users,
    title: "Professional Crew",
    desc: "Experienced Captain & dedicated Host/Hostess",
  },
  {
    icon: UtensilsCrossed,
    title: "Greek Meze",
    desc: "Traditional local delicacies, fresh fruit & snacks",
  },
  {
    icon: Wine,
    title: "Local Wine & Beverages",
    desc: "Wine, beer, or Ouzo — up to 2 glasses per person",
  },
  {
    icon: Droplets,
    title: "Water & Soft Drinks",
    desc: "Unlimited bottled water and cold soft drinks",
  },
  {
    icon: Waves,
    title: "Beach Towels",
    desc: "Fresh towels provided for every guest",
  },
  {
    icon: Wifi,
    title: "Onboard Wi-Fi",
    desc: "Stay connected — or don't, it's your choice",
  },
  {
    icon: ShieldCheck,
    title: "Life Jackets",
    desc: "All necessary safety gear for a secure journey",
  },
  {
    icon: FileCheck,
    title: "Passenger Insurance",
    desc: "Full coverage for the entire duration",
  },
  {
    icon: Car,
    title: "Hotel Transfer",
    desc: "Pick-up & drop-off from your Athens hotel",
  },
  {
    icon: CalendarX,
    title: "Free Cancellation",
    desc: "Full refund up to 24 hours before departure",
  },
];

export function Inclusions() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".inclusions-heading", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
      gsap.from(".inclusion-card", {
        y: 35,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".inclusions-grid",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="inclusions" className="bg-turquoise-light pb-24">
      {/* Banner image */}
      <div className="relative w-full h-[60vh] mb-12 overflow-hidden">
        <Image
          src="/images/secluded-Hydrousa-Cove.jpg"
          alt="Secluded Hydrousa Cove — one of our swim stops"
          fill
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-b from-midnight/20 via-transparent to-turquoise-light" />
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="font-display text-white text-3xl sm:text-4xl font-bold drop-shadow-lg italic">
            Hydrousa Cove · Our Secret Swim Stop
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="inclusions-heading text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-white text-aegean text-sm font-semibold px-4 py-2 rounded-full tracking-wide uppercase mb-4 shadow-sm">
            <Anchor className="w-4 h-4" />
            Everything Included
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-midnight">
            Nothing Hidden, Everything Generous
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Every ticket includes everything below — no surprise extras, no hidden fees.
            Just pure Aegean hospitality.
          </p>
        </div>

        {/* Grid */}
        <div className="inclusions-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {inclusions.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="inclusion-card bg-white border-sea-foam hover:border-aegean hover:shadow-md transition-all duration-200 group"
              >
                <CardContent className="p-5 flex flex-col items-center text-center gap-3">
                  <div className="p-3 bg-turquoise-light rounded-xl group-hover:bg-aegean/10 transition-colors">
                    <Icon className="w-5 h-5 text-aegean" />
                  </div>
                  <div>
                    <p className="font-semibold text-midnight text-sm leading-snug">
                      {item.title}
                    </p>
                    <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
