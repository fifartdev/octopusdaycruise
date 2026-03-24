import { Mail, MapPin, Instagram, Facebook } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Itinerary", href: "#itinerary" },
  { label: "Inclusions", href: "#inclusions" },
  { label: "Pricing", href: "#pricing" },
  { label: "Book Now", href: "#book" },
];

export function Footer() {
  return (
    <footer className="bg-midnight text-white border-t-4 border-turquoise">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
            <Image
              src="/logo.png"
              alt="Octopus One Day Cruise"
              width={300}
              height={300}
              className="h-16 w-auto brightness-0 invert"
            />
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              Sail the Athenian Riviera aboard ALMYRA, our handcrafted traditional
              wooden Kaiki. An authentic Greek experience you will never forget.
            </p>
            <div className="flex flex-col gap-2 text-sm text-white/70">
              <a
                href="mailto:hello@octopusdaycruise.com"
                className="flex items-center gap-2 hover:text-turquoise transition-colors"
              >
                <Mail className="w-4 h-4 text-turquoise" />
                hello@octopusdaycruise.com
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-turquoise shrink-0" />
                Last pier, Kallithea Marina, Athens
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-turquoise mb-4">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/70 text-sm hover:text-turquoise transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & info */}
          <div>
            <h3 className="font-display text-lg font-semibold text-turquoise mb-4">
              Follow the Journey
            </h3>
            <div className="flex gap-4 mb-6">
              <a
                href="#"
                aria-label="Instagram"
                className="p-2 rounded-full bg-white/10 hover:bg-turquoise transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="p-2 rounded-full bg-white/10 hover:bg-turquoise transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <div className="text-white/60 text-xs space-y-1">
              <p>Departures: Morning Bliss & Golden Hour Sunset</p>
              <p>Max 10 guests per sailing</p>
              <p>Free cancellation up to 48 hours before departure</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-center text-white/40 text-xs">
          © {new Date().getFullYear()} Octopus One Day Cruise. All rights reserved.
          Operated from Kallithea Marina, Athens, Greece.
        </div>
      </div>
    </footer>
  );
}
