"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Send, Anchor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

const today = new Date().toISOString().split("T")[0];

const bookingSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  date: z
    .string()
    .min(1, "Please select a date")
    .refine((d) => d >= today, { message: "Please choose a future date" }),
  sailingType: z.enum(["morning", "sunset"], "Please select a sailing"),
  numberOfGuests: z
    .string()
    .min(1, "Please select number of guests"),
  specialRequests: z.string().max(500, "Max 500 characters").optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export function BookingForm() {
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      date: "",
      sailingType: undefined,
      numberOfGuests: "",
      specialRequests: "",
    },
  });

  const { isSubmitting } = form.formState;

  // Pre-select sailing type from URL hash e.g. #book?type=morning
  useEffect(() => {
    const checkHash = () => {
      const hash = window.location.hash;
      if (hash.includes("type=morning")) {
        form.setValue("sailingType", "morning");
      } else if (hash.includes("type=sunset")) {
        form.setValue("sailingType", "sunset");
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, [form]);

  async function onSubmit(values: BookingFormValues) {
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          numberOfGuests: parseInt(values.numberOfGuests, 10),
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }

      toast.success("Booking request sent!", {
        description:
          "Thank you! We'll confirm availability and send details within 24 hours.",
        duration: 6000,
      });
      form.reset();
    } catch (err) {
      toast.error("Could not send your request", {
        description:
          err instanceof Error
            ? err.message
            : "Please try again or email us at hello@octopusdaycruise.com",
      });
    }
  }

  return (
    <section
      id="book"
      className="bg-aegean py-24"
      style={{
        backgroundImage:
          "radial-gradient(circle at 70% 30%, #00BCD420 0%, transparent 60%), radial-gradient(circle at 20% 80%, #005580aa 0%, transparent 50%)",
      }}
    >
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10">
          <span className="inline-flex items-center gap-2 bg-white/15 text-white text-sm font-semibold px-4 py-2 rounded-full tracking-wide uppercase mb-4">
            <Anchor className="w-4 h-4" />
            Reserve Your Spot
          </span>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white">
            Book Your Sailing
          </h2>
          <p className="text-white/70 mt-3 text-base">
            Fill in the form below and we'll confirm within 24 hours. Free cancellation
            up to 48 hours before departure.
          </p>
        </div>

        {/* Form card */}
        <Card className="rounded-3xl shadow-2xl border-0 overflow-hidden">
          <CardContent className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                {/* Name */}
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-midnight font-semibold">
                        Full Name
                      </FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g. Maria Papadopoulos"
                          className="rounded-xl border-sea-foam focus-visible:ring-aegean"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Email + Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-midnight font-semibold">
                          Email Address
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            placeholder="you@example.com"
                            className="rounded-xl border-sea-foam focus-visible:ring-aegean"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-midnight font-semibold">
                          Phone Number
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="+30 6xx xxx xxxx"
                            className="rounded-xl border-sea-foam focus-visible:ring-aegean"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Date + Sailing type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-midnight font-semibold">
                          Preferred Date
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="date"
                            min={today}
                            className="rounded-xl border-sea-foam focus-visible:ring-aegean"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="sailingType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-midnight font-semibold">
                          Sailing
                        </FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          value={field.value}
                        >
                          <FormControl>
                            <SelectTrigger className="rounded-xl border-sea-foam focus:ring-aegean">
                              <SelectValue placeholder="Select sailing" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="morning">
                              ☀️ Morning Bliss (10:00)
                            </SelectItem>
                            <SelectItem value="sunset">
                              🌅 Golden Hour Sunset (17:00)
                            </SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Number of guests */}
                <FormField
                  control={form.control}
                  name="numberOfGuests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-midnight font-semibold">
                        Number of Guests
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="rounded-xl border-sea-foam focus:ring-aegean">
                            <SelectValue placeholder="How many guests?" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                            <SelectItem key={n} value={String(n)}>
                              {n} {n === 1 ? "guest" : "guests"}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Special requests */}
                <FormField
                  control={form.control}
                  name="specialRequests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-midnight font-semibold">
                        Special Requests{" "}
                        <span className="text-muted-foreground font-normal">(optional)</span>
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Dietary requirements, occasions, mobility needs..."
                          className="rounded-xl border-sea-foam focus-visible:ring-aegean resize-none"
                          rows={3}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-aegean hover:bg-aegean-dark text-white rounded-full py-3 text-base font-semibold gap-2 shadow-lg mt-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending your request…
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Booking Request
                    </>
                  )}
                </Button>

                <p className="text-center text-muted-foreground text-xs pt-1">
                  We'll confirm within 24 hours. Free cancellation up to 48 hours before
                  departure. By submitting you agree to receive booking confirmation by
                  email.
                </p>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
