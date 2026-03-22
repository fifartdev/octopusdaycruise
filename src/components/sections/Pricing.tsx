"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sun,
  Sunset,
  Check,
  Anchor,
  Users,
  Clock,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const sharedInclusions = [
  "Captain & Host/Hostess crew",
  "Traditional Greek meze",
  "Local wine, beer or Ouzo (2 glasses)",
  "Unlimited water & soft drinks",
  "Beach towels & onboard Wi-Fi",
  "Life jackets & insurance",
  "Hotel transfer (pick-up & drop-off)",
  "Free cancellation up to 24 hours",
];

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".pricing-heading", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
      gsap.from(".pricing-card", {
        scale: 0.95,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: { trigger: ".pricing-grid", start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="pricing" className="bg-sand py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="pricing-heading text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-turquoise-light text-aegean text-sm font-semibold px-4 py-2 rounded-full tracking-wide uppercase mb-4">
            <Anchor className="w-4 h-4" />
            Choose Your Sailing
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-midnight">
            Two Perfect Experiences
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Both sailings are all-inclusive — the only difference is the time of day
            and the magic it brings.
          </p>
        </div>

        {/* Cards */}
        <div className="pricing-grid grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Morning Bliss */}
          <Card className="pricing-card border-sea-foam shadow-sm hover:shadow-xl transition-shadow duration-300 rounded-3xl overflow-hidden">
            <CardHeader className="bg-gradient-to-br from-aegean-dark to-aegean text-white p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-2xl">
                  <Sun className="w-7 h-7 text-white" />
                </div>
                <Badge className="bg-white/20 text-white border-0 text-xs">
                  09:00 departure
                </Badge>
              </div>
              <h3 className="font-display text-2xl font-bold">Morning Bliss</h3>
              <p className="text-white/70 text-sm mt-1">
                Swim in secluded coves under the morning sun
              </p>
              <div className="mt-5 flex items-end gap-1">
                <span className="font-display text-4xl font-bold">€120</span>
                <span className="text-white/70 text-sm mb-1">/ person</span>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="flex gap-5 mb-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-aegean" />
                  ~4.5 hours
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-aegean" />
                  Max 8 guests
                </span>
              </div>
              <ul className="space-y-2.5">
                {sharedInclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-aegean mt-0.5 shrink-0" />
                    <span className="text-midnight">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="px-8 pb-8">
              <Button
                asChild
                className="w-full bg-aegean hover:bg-aegean-dark text-white rounded-full py-3 font-semibold gap-2"
              >
                <Link href="#book?type=morning">
                  <Sun className="w-4 h-4" />
                  Book Morning Bliss
                </Link>
              </Button>
            </CardFooter>
          </Card>

          {/* Golden Hour Sunset */}
          <Card className="pricing-card border-aegean ring-2 ring-aegean shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-3xl overflow-hidden relative">
            {/* Most popular badge */}
            <div className="absolute top-4 right-4 z-10">
              <Badge className="bg-turquoise text-white border-0 text-xs font-semibold px-3 py-1">
                Most Popular
              </Badge>
            </div>

            <CardHeader className="bg-gradient-to-br from-midnight via-aegean-dark to-aegean text-white p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white/20 rounded-2xl">
                  <Sunset className="w-7 h-7 text-white" />
                </div>
                <Badge className="bg-white/20 text-white border-0 text-xs">
                  16:30 departure
                </Badge>
              </div>
              <h3 className="font-display text-2xl font-bold">Golden Hour Sunset</h3>
              <p className="text-white/70 text-sm mt-1">
                Sail into the most breathtaking sunset on the Aegean
              </p>
              <div className="mt-5 flex items-end gap-1">
                <span className="font-display text-4xl font-bold">€120</span>
                <span className="text-white/70 text-sm mb-1">/ person</span>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="flex gap-5 mb-6 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-aegean" />
                  ~4 hours
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-aegean" />
                  Max 8 guests
                </span>
              </div>
              <ul className="space-y-2.5">
                {sharedInclusions.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check className="w-4 h-4 text-aegean mt-0.5 shrink-0" />
                    <span className="text-midnight">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="px-8 pb-8">
              <Button
                asChild
                className="w-full bg-turquoise hover:bg-aegean text-white rounded-full py-3 font-semibold gap-2 shadow-lg"
              >
                <Link href="#book?type=sunset">
                  <Sunset className="w-4 h-4" />
                  Book Golden Hour Sunset
                </Link>
              </Button>
            </CardFooter>
          </Card>
        </div>

        {/* Fine print */}
        <p className="text-center text-muted-foreground text-xs mt-8">
          Prices are per person. Private charter of the full boat (up to 8 guests) available upon request —
          contact <a href="mailto:hello@octopusdaycruise.com" className="text-aegean underline underline-offset-2">hello@octopusdaycruise.com</a>
        </p>
      </div>
    </section>
  );
}
