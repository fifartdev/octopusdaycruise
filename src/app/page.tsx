import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Itinerary } from "@/components/sections/Itinerary";
import { Inclusions } from "@/components/sections/Inclusions";
import { Pricing } from "@/components/sections/Pricing";
import { BookingForm } from "@/components/sections/BookingForm";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Itinerary />
      <Inclusions />
      <Pricing />
      <BookingForm />
    </>
  );
}
