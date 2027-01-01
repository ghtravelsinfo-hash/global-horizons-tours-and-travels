"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const slides = [
  ["/Container.png", "Ajanta Caves"],
  ["/packages/ellora-caves-aurangabad.png", "Ellora Caves"],
  ["/hero6.jpg", "Private road trips"],
];

import {
  ArrowRight,
  MessageSquare,
  BadgeCheck,
  Car,
  Map,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const start = useRef<[number, number] | null>(null);

  function select(index: number) {
    setPaused(true);
    setCurrent((index + slides.length) % slides.length);
  }

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => { if (motion.matches) setPaused(true); };
    stop();
    motion.addEventListener("change", stop);
    return () => motion.removeEventListener("change", stop);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setCurrent(i => (i + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <>
      <section
        aria-label="Travel highlights"
        aria-roledescription="carousel"
        className="relative isolate min-h-[760px] overflow-hidden bg-[#071f28]"
        onTouchStart={e => {
          const t = e.touches[0];
          start.current = e.touches.length === 1 ? [t.clientX, t.clientY] : null;
        }}
        onTouchEnd={e => {
          if (!start.current) return;
          const [x, y] = start.current;
          start.current = null;
          const dx = e.changedTouches[0].clientX - x;
          if (Math.abs(dx) > Math.max(48, Math.abs(e.changedTouches[0].clientY - y))) {
            select(current + (dx < 0 ? 1 : -1));
          }
        }}
      >
        {slides.map(([src, label], i) => (
          <div key={src} aria-hidden="true"
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${current === i ? "opacity-100" : "opacity-0"}`}>
            <Image src={src} alt={label} fill sizes="100vw" priority={i === 0}
              className={`object-cover motion-safe:transition-transform motion-safe:duration-[7000ms] motion-safe:ease-linear ${current === i && !paused ? "motion-safe:scale-[1.07]" : ""}`} />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-[#061b22]/80 via-[#071f28]/60 to-[#071f28]/85" />
        <div className="relative z-10 flex min-h-[760px] items-center justify-center px-5 pt-32 pb-24 sm:px-6">
          <div className="mx-auto w-full max-w-5xl text-center text-white">
            <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 shadow-2xl backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f3bd4e] opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#f3bd4e]" />
              </span>
              <Sparkles size={15} className="text-[#f3bd4e]" />
              <span className="font-serif text-[11px] font-bold tracking-[2.5px] text-white sm:text-xs">
                20+ YEARS OF TRAVEL EXPERIENCE
              </span>
            </div>

            <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Tours, Travels &amp;{" "}
              <span className="whitespace-nowrap">Taxi Service</span>{" "}
              <br />
              <span className="relative inline-block italic text-[#e5b64d]">
                in Aurangabad
                <span className="absolute -bottom-2 left-1/2 h-px w-3/4 -translate-x-1/2 bg-[#e5b64d]/60" />
              </span>
            </h1>

            <div className="mx-auto mt-10 flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-gradient-to-r from-transparent to-[#f1bd4e]" />
              <span className="h-2 w-2 rotate-45 border border-[#f1bd4e]" />
              <span className="h-px w-12 bg-gradient-to-l from-transparent to-[#f1bd4e]" />
            </div>

            <p className="mx-auto mt-8 max-w-3xl text-[15px] leading-7 text-white/80 sm:text-base md:text-[17px] md:leading-8">
              Plan a private tour of Ajanta and Ellora, a trip to Shirdi or a day of
              sightseeing in Aurangabad (Chhatrapati Sambhajinagar).{" "}
              <span className="font-medium text-white">Global Horizons Tours &amp; Travels</span>{" "}
              also offers airport transfers and car rentals with a driver.
            </p>

            <div className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/enquiry"
                className="group relative flex h-[60px] min-w-[220px] items-center justify-center gap-3 overflow-hidden rounded-full bg-[#b9471e] px-8 font-serif text-[12px] font-bold tracking-[1.5px] text-white shadow-xl shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                <span className="absolute inset-0 translate-y-full bg-[#963714] transition-transform duration-300 group-hover:translate-y-0" />
                <span className="relative z-10">PLAN YOUR TRIP</span>
                <ArrowRight size={18} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
              <a
                href="https://wa.me/917770069004"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-[60px] min-w-[220px] items-center justify-center gap-3 rounded-full border border-white/30 bg-white/10 px-8 font-serif text-[12px] font-bold tracking-[1.5px] text-white shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white hover:text-[#123f55]"
              >
                <MessageSquare size={18} className="transition-transform duration-300 group-hover:scale-110" />
                WHATSAPP US
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-6 left-3 z-20 flex w-[min(274px,calc(100%_-_108px))] sm:left-1/2 sm:-translate-x-1/2 items-center rounded-full border border-white/25 bg-black/30 px-1 text-white backdrop-blur-sm [&_button]:min-w-0 [&_button]:grid [&_button]:size-11 [&_button]:cursor-pointer [&_button]:place-items-center [&_button:hover]:text-[#f3bd4e]">
          <button type="button" aria-label={paused ? "Play slides" : "Pause slides"} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>
          <button type="button" aria-label="Previous slide" onClick={() => select(current - 1)}><ChevronLeft size={18} /></button>
          {slides.map(([, name], i) => (
            <button type="button" key={name} aria-label={name} aria-current={current === i} onClick={() => select(i)}>
              <span className={`h-1 rounded-full transition-all ${current === i ? "w-6 sm:w-9 bg-[#f3bd4e]" : "w-5 bg-white/60"}`} />
            </button>
          ))}
          <button type="button" aria-label="Next slide" onClick={() => select(current + 1)}><ChevronRight size={18} /></button>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#145a6b]">
        <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
          <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white" />
          <div className="absolute -bottom-32 -right-20 h-80 w-80 rounded-full border-[50px] border-white" />
        </div>
        <div className="relative mx-auto max-w-[1170px] px-5 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3">
            <div className="group flex items-center gap-5 border-b border-white/15 py-8 transition md:border-b-0 md:border-r md:pr-8">
              <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#286b79] shadow-lg transition duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                <BadgeCheck size={31} strokeWidth={1.7} className="text-[#f1bd4e]" />
              </div>
              <div>
                <p className="font-serif text-[17px] font-bold text-[#f1bd4e]">20+ Years</p>
                <p className="mt-1.5 text-[11px] font-medium tracking-[1.5px] text-white/70">HERITAGE EXPERIENCE</p>
              </div>
            </div>
            <div className="group flex items-center gap-5 border-b border-white/15 py-8 transition md:border-b-0 md:border-r md:px-8">
              <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#286b79] shadow-lg transition duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                <Car size={31} strokeWidth={1.7} className="text-[#f1bd4e]" />
              </div>
              <div>
                <p className="font-serif text-[17px] font-bold text-[#f1bd4e]">Private Transport</p>
                <p className="mt-1.5 text-[11px] font-medium tracking-[1.5px] text-white/70">LUXURY FLEET</p>
              </div>
            </div>
            <div className="group flex items-center gap-5 py-8 transition md:pl-8">
              <div className="flex h-[68px] w-[68px] shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#286b79] shadow-lg transition duration-300 group-hover:-translate-y-1 group-hover:scale-105">
                <Map size={31} strokeWidth={1.7} className="text-[#f1bd4e]" />
              </div>
              <div>
                <p className="font-serif text-[17px] font-bold text-[#f1bd4e]">Custom Journeys</p>
                <p className="mt-1.5 text-[11px] font-medium tracking-[1.5px] text-white/70">TAILORED ITINERARIES</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
