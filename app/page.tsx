"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Check,
  Star,
  Clock,
  Bot,
  Calendar,
  MessageSquare,
  Sparkles,
  ArrowRight,
  GaugeCircle,
  Receipt,
  Users,
  PhoneCall,
  Scissors,
  Utensils,
  Wrench,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

/* ---------- helpers ---------- */
const Fade = ({
  delay = 0,
  children,
}: {
  delay?: number;
  children: React.ReactNode;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
  >
    {children}
  </motion.div>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-medium">
    <Sparkles className="h-3.5 w-3.5" /> {children}
  </span>
);

const Li = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2">
    <Check className="mt-1 h-4 w-4 shrink-0" /> <span>{children}</span>
  </li>
);

const DemoFlow = ({
  steps,
}: {
  steps: { icon: any; title: string; text: string }[];
}) => (
  <div className="grid gap-4 md:grid-cols-3">
    {steps.map((s, i) => (
      <Card key={i} className="rounded-2xl shadow-sm">
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <s.icon className="h-4 w-4" /> Step {i + 1}
          </div>
          <CardTitle className="text-lg">{s.title}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          {s.text}
        </CardContent>
      </Card>
    ))}
  </div>
);

/* ---------- page ---------- */
export default function AISMBLanding() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-white to-slate-50 text-slate-900">
      {/* NAV */}
      <header className="sticky top-0 z-30 border-b backdrop-blur supports-[backdrop-filter]:bg-white/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-black text-white">
              <Bot className="h-4 w-4" />
            </div>
            <span className="font-semibold">Your AI Ops</span>
          </div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#benefits" className="hover:opacity-70">Benefits</a>
            <a href="#demos" className="hover:opacity-70">Demos</a>
            <a href="#pricing" className="hover:opacity-70">Pricing</a>
            <a href="#contact" className="hover:opacity-70">Contact</a>
          </nav>
          <Button className="rounded-xl" asChild>
            <a href="#contact">Book Free Demo</a>
          </Button>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <Fade>
            <div className="space-y-6">
              <Badge>AI automation for local businesses</Badge>
              <h1 className="text-3xl font-bold leading-tight md:text-5xl">
                Automate reviews, bookings, and follow-ups —{" "}
                <span className="underline decoration-wavy decoration-yellow-400">
                  without the tech headache
                </span>
              </h1>
              <p className="text-slate-600 md:text-lg">
                We set up smart assistants for barbers, restaurants, gyms, and
                contractors so you get more customers and spend less time on
                admin.
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="rounded-xl" asChild>
                  <a href="#contact">Get a Free 15-min Demo</a>
                </Button>
                <Button size="lg" variant="outline" className="rounded-xl" asChild>
                  <a href="#demos">See Live Demos</a>
                </Button>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Star className="h-4 w-4" /> Clients see 30–60% more reviews in 30 days
              </div>
            </div>
          </Fade>

          <Fade delay={0.1}>
            <Card className="rounded-2xl border shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <GaugeCircle className="h-5 w-5" /> Automation Snapshot
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { k: "Reviews", v: "+46%" },
                    { k: "No-shows", v: "−28%" },
                    { k: "Bookings", v: "+21%" },
                  ].map((m, i) => (
                    <div key={i} className="rounded-xl border p-3 text-center">
                      <div className="text-2xl font-semibold">{m.v}</div>
                      <div className="text-xs text-slate-500">{m.k}</div>
                    </div>
                  ))}
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <div className="mb-2 flex items-center gap-2 font-medium">
                    <MessageSquare className="h-4 w-4" /> Example SMS
                  </div>
                  <div className="rounded-lg border bg-white p-3 text-sm">
                    Hi Sarah! Thanks for visiting <b>Fade Room</b>. Mind leaving a quick ⭐⭐⭐⭐⭐ review? It helps a ton:{" "}
                    <span className="underline">link.review</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Clock className="h-3.5 w-3.5" /> Set up once, runs 24/7
                </div>
              </CardContent>
            </Card>
          </Fade>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="mx-auto max-w-6xl px-4 pb-12">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { icon: Star, title: "More 5-Star Reviews", text: "Automated requests via text & email after each visit." },
            { icon: Calendar, title: "Fewer No-Shows", text: "Smart reminders + easy rescheduling reduce missed appointments." },
            { icon: Receipt, title: "Done-For-You", text: "We build, connect, and maintain everything for you." },
          ].map((b, i) => (
            <Card key={i} className="rounded-2xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl">
                  <b.icon className="h-5 w-5" /> {b.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">{b.text}</CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* DEMOS */}
      <section id="demos" className="mx-auto max-w-6xl px-4 py-16">
        <Fade>
          <div className="mb-8 text-center">
            <Badge>Live demo mockups</Badge>
            <h2 className="mt-3 text-2xl font-bold md:text-4xl">Pick a niche to preview the automation</h2>
            <p className="mx-auto mt-2 max-w-2xl text-slate-600">
              Show this section on sales calls and walk-ins. It explains the exact flow a customer experiences.
            </p>
          </div>
        </Fade>

        <Tabs defaultValue="barber" className="w-full">
          <TabsList className="mx-auto mb-6 grid max-w-2xl grid-cols-4">
            <TabsTrigger value="barber" className="flex items-center gap-2"><Scissors className="h-4 w-4" /> Barber</TabsTrigger>
            <TabsTrigger value="restaurant" className="flex items-center gap-2"><Utensils className="h-4 w-4" /> Restaurant</TabsTrigger>
            <TabsTrigger value="contractor" className="flex items-center gap-2"><Wrench className="h-4 w-4" /> Contractor</TabsTrigger>
            <TabsTrigger value="gym" className="flex items-center gap-2"><Users className="h-4 w-4" /> Gym</TabsTrigger>
          </TabsList>

          <TabsContent value="barber" className="space-y-6">
            <DemoFlow steps={[
              { icon: MessageSquare, title: "Client DMs 'book' on Instagram", text: "Bot replies instantly with available times and services." },
              { icon: Calendar, title: "Auto-schedule + remind", text: "Booking added to calendar. SMS reminders 24h & 2h before." },
              { icon: Star, title: "Auto-request a review", text: "After visit, a friendly text asks for a Google review." },
            ]} />
          </TabsContent>

          <TabsContent value="restaurant" className="space-y-6">
            <DemoFlow steps={[
              { icon: Utensils, title: "Owner drops specials/ingredients", text: "Simple form → AI writes menu descriptions in your brand voice." },
              { icon: MessageSquare, title: "Auto-create social posts", text: "Instagram & Facebook posts with hashtags generated weekly." },
              { icon: Star, title: "Loyalty + reviews", text: "Post-meal SMS gathers feedback & 5-star reviews." },
            ]} />
          </TabsContent>

          <TabsContent value="contractor" className="space-y-6">
            <DemoFlow steps={[
              { icon: PhoneCall, title: "Lead submits quick quote form", text: "Form captures job type, photos, timeline, budget." },
              { icon: Bot, title: "AI sends ballpark estimate", text: "Personalized email/SMS with range + next steps in minutes." },
              { icon: Calendar, title: "Auto-book onsite visit", text: "Scheduler link + reminders reduce back-and-forth." },
            ]} />
          </TabsContent>

          <TabsContent value="gym" className="space-y-6">
            <DemoFlow steps={[
              { icon: Users, title: "Lead takes goals quiz", text: "Collects goals, equipment, time available." },
              { icon: Bot, title: "AI builds 4-week plan", text: "Plan + grocery list emailed instantly." },
              { icon: MessageSquare, title: "Weekly check-ins", text: "Automated accountability texts boost retention." },
            ]} />
          </TabsContent>
        </Tabs>
      </section>

      {/* PRICING */}
      <section id="pricing" className="mx-auto max-w-6xl px-4 py-16">
        <Fade>
          <div className="mb-10 text-center">
            <Badge>Simple, transparent pricing</Badge>
            <h2 className="mt-3 text-2xl font-bold md:text-4xl">Pick a plan, we handle the rest</h2>
          </div>
        </Fade>
        <div className="grid gap-6 md:grid-cols-3">
          <Card className="rounded-2xl border shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Starter</CardTitle>
              <div className="text-3xl font-bold">$200<span className="text-base font-medium text-slate-500">/mo</span></div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-slate-700">
                <Li>3 AI social posts/week</Li>
                <Li>Automated Google review requests</Li>
                <Li>Monthly check-in & support</Li>
              </ul>
              <Button className="mt-6 w-full rounded-xl" asChild>
                <a href="#contact">Get Started</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border-2 border-black shadow-lg">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">Growth</CardTitle>
                <span className="rounded-full bg-black px-3 py-1 text-xs font-medium text-white">Most Popular</span>
              </div>
              <div className="text-3xl font-bold">$500<span className="text-base font-medium text-slate-500">/mo</span></div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-slate-700">
                <Li>Everything in Starter</Li>
                <Li>AI booking bot (IG/FB/web)</Li>
                <Li>Email & SMS follow-ups</Li>
                <Li>Monthly performance report</Li>
              </ul>
              <Button className="mt-6 w-full rounded-xl" asChild>
                <a href="#contact">Choose Growth</a>
              </Button>
            </CardContent>
          </Card>

          <Card className="rounded-2xl border shadow-sm">
            <CardHeader>
              <CardTitle className="text-xl">Premium</CardTitle>
              <div className="text-3xl font-bold">$1,000<span className="text-base font-medium text-slate-500">/mo</span></div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-slate-700">
                <Li>Full automation setup (email, invoices, loyalty)</Li>
                <Li>AI ad copy (FB/Google)</Li>
                <Li>Priority 24/7 support</Li>
              </ul>
              <Button className="mt-6 w-full rounded-xl" asChild>
                <a href="#contact">Talk to Sales</a>
              </Button>
            </CardContent>
          </Card>
        </div>
        <p className="mt-4 text-center text-xs text-slate-500">All plans include setup. Cancel anytime.</p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-12">
        <h3 className="mb-6 text-center text-2xl font-bold">FAQ</h3>
        <Accordion type="single" collapsible className="rounded-2xl border bg-white p-2">
          <AccordionItem value="item-1">
            <AccordionTrigger>Do I need new software?</AccordionTrigger>
            <AccordionContent>
              No. We connect to tools you already use (Google Calendar, Instagram, Gmail). If you don’t have them, we’ll set them up.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>How fast can we start?</AccordionTrigger>
            <AccordionContent>
              Discovery call today, demo this week, live within 5–7 days for most packages.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Is my customer data safe?</AccordionTrigger>
            <AccordionContent>
              Yes. We follow least-access practices and only automate what’s necessary. You keep ownership of your accounts and data.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-4xl px-4 pb-20">
        <div className="rounded-2xl border bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold">Book a Free 15-Minute Demo</h3>
            <Badge>No hard sales — promise</Badge>
          </div>

          {/* ✅ Formspree wired + anti-spam */}
          <form
            action="https://formspree.io/f/mzzvlzjj"
            method="POST"
            className="grid gap-3 md:grid-cols-2"
          >
            <Input name="name" placeholder="Your name" required />
            <Input name="email" type="email" placeholder="Email" required />
            <Input
              name="business"
              placeholder="Business type (barber, restaurant, etc.)"
              className="md:col-span-2"
            />
            <Textarea
              name="message"
              placeholder="What’s the #1 thing you want to automate?"
              className="md:col-span-2"
            />

            {/* Optional niceties */}
            <input type="hidden" name="_subject" value="New demo request" />
            {/* <input type="hidden" name="_next" value="/thanks" /> */}

            {/* Honeypot for bots */}
            <input
              type="text"
              name="_gotcha"
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <Button type="submit" className="md:col-span-2 rounded-xl">
              Request Demo <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>

          <p className="mt-2 text-xs text-slate-500">
            By submitting, you agree to be contacted about your demo. We never share your info.
          </p>
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Your AI Ops. All rights reserved.
        </p>
      </section>
    </div>
  );
}
