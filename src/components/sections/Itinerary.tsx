"use client";

import { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sun, Sunset, Anchor, Waves, UtensilsCrossed, Wine, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const morningItinerary = [
  { time: "09:00", icon: MapPin, title: "Board at Kallithea Marina", desc: "Meet ALMYRA at the last pier. Our crew welcomes you aboard with refreshments." },
  { time: "09:30", icon: Anchor, title: "Set Sail", desc: "Cast off into the Saronic Gulf. Feel the breeze as Athens fades behind you." },
  { time: "10:30", icon: Waves, title: "Hidden Cove Swim Stop", desc: "Drop anchor at secluded Hydrousa Cove — crystal clear water, total serenity." },
  { time: "12:00", icon: UtensilsCrossed, title: "Greek Meze on Deck", desc: "Our hostess serves a spread of traditional meze: olives, feta, grilled octopus, fresh bread." },
  { time: "12:45", icon: Wine, title: "Wine & Relaxation", desc: "Sip local wine or cold Mythos beer as you drift along the Athenian Riviera." },
  { time: "13:30", icon: MapPin, title: "Return to Marina", desc: "Sail back with memories that last a lifetime. Transfer to your hotel available." },
];

const sunsetItinerary = [
  { time: "16:30", icon: MapPin, title: "Board at Kallithea Marina", desc: "Arrive at the last pier. Our crew is ready with cold drinks to kick off the evening." },
  { time: "17:00", icon: Anchor, title: "Set Sail into the Afternoon", desc: "ALMYRA slips away from the marina into the golden afternoon light." },
  { time: "18:00", icon: Waves, title: "Swim & Snorkelling Stop", desc: "Anchor at a secluded cove for a swim in warm, turquoise-clear Saronic waters." },
  { time: "19:00", icon: Wine, title: "Wine & Meze as the Sun Descends", desc: "Watch the horizon blaze orange and pink while savoring chilled wine and local delicacies." },
  { time: "19:45", icon: Sunset, title: "Golden Hour Sailing", desc: "The most beautiful 45 minutes on the Aegean — sail through the sunset spectacle." },
  { time: "20:30", icon: MapPin, title: "Return Under the Stars", desc: "Glide back to Kallithea Marina beneath a canopy of stars. Transfer available." },
];

function Timeline({ items }: { items: typeof morningItinerary }) {
  return (
    <div className="relative mt-8">
      {/* Vertical line */}
      <div className="absolute left-[22px] top-0 bottom-0 w-0.5 bg-sea-foam" />
      <ol className="space-y-6">
        {items.map((item, i) => {
          const Icon = item.icon;
          return (
            <li key={i} className="timeline-item relative flex gap-5 items-start">
              {/* Dot */}
              <div className="relative z-10 shrink-0 w-11 h-11 rounded-full bg-turquoise-light border-2 border-turquoise flex items-center justify-center">
                <Icon className="w-4 h-4 text-aegean" />
              </div>
              {/* Content */}
              <div className="pb-2">
                <span className="inline-block text-xs font-semibold text-turquoise uppercase tracking-widest mb-1">
                  {item.time}
                </span>
                <h4 className="font-display text-lg font-semibold text-midnight">
                  {item.title}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed mt-0.5">
                  {item.desc}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function Itinerary() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".itinerary-heading", {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const animateTimeline = () => {
    gsap.from(".timeline-item", {
      x: -20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: "power2.out",
    });
  };

  return (
    <section ref={sectionRef} id="itinerary" className="bg-white py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="itinerary-heading text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-turquoise-light text-aegean text-sm font-semibold px-4 py-2 rounded-full tracking-wide uppercase mb-4">
            <Anchor className="w-4 h-4" />
            What to Expect
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-midnight">
            Your Day on the Water
          </h2>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
            Two departures daily, each designed to give you the very best of the
            Athenian Riviera.
          </p>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="morning" onValueChange={animateTimeline}>
          <TabsList className="grid grid-cols-2 w-full max-w-sm mx-auto mb-10 bg-turquoise-light rounded-full p-1">
            <TabsTrigger
              value="morning"
              className="rounded-full gap-2 data-[state=active]:bg-aegean data-[state=active]:text-white data-[state=active]:shadow transition-all"
            >
              <Sun className="w-4 h-4" />
              Morning Bliss
            </TabsTrigger>
            <TabsTrigger
              value="sunset"
              className="rounded-full gap-2 data-[state=active]:bg-aegean data-[state=active]:text-white data-[state=active]:shadow transition-all"
            >
              <Sunset className="w-4 h-4" />
              Golden Hour
            </TabsTrigger>
          </TabsList>

          <TabsContent value="morning">
            <div className="bg-sand rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-2">
                <Sun className="w-5 h-5 text-aegean" />
                <p className="text-sm font-semibold text-aegean">
                  Departure: 09:00 · Duration: ~4.5 hours
                </p>
              </div>
              <p className="text-muted-foreground text-sm">
                Perfect for swimmers and those who want to make the most of the morning
                calm.
              </p>
              <Timeline items={morningItinerary} />
            </div>
          </TabsContent>

          <TabsContent value="sunset">
            <div className="bg-sand rounded-3xl p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-2">
                <Sunset className="w-5 h-5 text-aegean" />
                <p className="text-sm font-semibold text-aegean">
                  Departure: 16:30 · Duration: ~4 hours
                </p>
              </div>
              <p className="text-muted-foreground text-sm">
                Ideal for couples and sunset chasers — the Saronic Gulf at dusk is
                unforgettable.
              </p>
              <Timeline items={sunsetItinerary} />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
