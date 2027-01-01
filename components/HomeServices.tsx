"use client";

import Link from "next/link";
import {
  Compass,
  MapPinned,
  Car,
  Plane,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    title: "Tour Packages",
    eyebrow: "Curated Experiences",
    description:
      "Carefully designed travel experiences that bring together beautiful destinations, comfort and memorable moments.",
    icon: Compass,
    href: "/tour-packages",
    accent: "gold",
  },
  {
    title: "Custom Travel",
    eyebrow: "Made For You",
    description:
      "Personalised journeys designed around your destination preferences, travel style, schedule and expectations.",
    icon: MapPinned,
    href: "/enquiry",
    accent: "teal",
  },
  {
    title: "Transportation",
    eyebrow: "Travel With Comfort",
    description:
      "Reliable private transportation, airport transfers and professional travel solutions for every journey.",
    icon: Car,
    href: "/transport",
    accent: "teal",
  },
  {
    title: "Travel Assistance",
    eyebrow: "Always Supported",
    description:
      "Professional assistance and thoughtful planning to make your travel experience smooth from start to finish.",
    icon: Plane,
    href: "/services",
    accent: "gold",
  },
];

export default function HomeServices() {
  return (
    <section className="relative overflow-hidden bg-[#f7f5f1] py-10 sm:py-12">
      {/* BACKGROUND */}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[8%] top-0 h-full w-px bg-gradient-to-b from-transparent via-[#d9a737]/15 to-transparent" />

        <div className="absolute right-[8%] top-0 h-full w-px bg-gradient-to-b from-transparent via-[#14596a]/10 to-transparent" />

        <div className="absolute -left-52 top-1/3 h-[500px] w-[500px] rounded-full border border-[#d9a737]/10" />

        <div className="absolute -right-52 bottom-[-180px] h-[600px] w-[600px] rounded-full border border-[#14596a]/10" />
      </div>

      <div className="relative mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* HEADER */}

        <div className="mx-auto mb-6 max-w-4xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-[#d9a737] sm:w-12" />

            <span className="text-[9px] font-bold uppercase tracking-[0.28em] text-[#14596a] sm:text-[10px]">
              What We Offer
            </span>

            <span className="h-px w-8 bg-[#d9a737] sm:w-12" />
          </div>

          <h2 className="mt-3 font-serif text-3xl font-bold leading-[1.15] tracking-[-0.02em] text-[#123f55] sm:text-4xl lg:text-[44px]">
            Every Journey.
            <span className="italic font-medium text-[#d9a737]">
              {" "}
              Thoughtfully Planned.
            </span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-[14px] leading-6 text-[#687276] sm:text-[15px]">
            From unforgettable holidays to reliable transportation, our
            services are designed to make every part of your journey easier,
            more comfortable and more memorable.
          </p>
        </div>

        {/* GRID */}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            const isGold = service.accent === "gold";

            return (
              <Link
                key={service.title}
                href={service.href}
                className="group relative flex min-h-[240px] flex-col overflow-hidden border border-[#d9d4ca] bg-[#fbfaf8] p-4 transition-all duration-500 hover:-translate-y-2 hover:border-[#d9a737]/50 hover:bg-white hover:shadow-[0_24px_60px_rgba(18,63,85,0.10)] sm:p-5"
              >
                <div
                  className={`relative flex h-11 w-11 items-center justify-center rounded-full border transition-all duration-500 group-hover:scale-105 ${
                    isGold
                      ? "border-[#d9a737]/30 bg-[#fbf4e3] text-[#c99528]"
                      : "border-[#14596a]/20 bg-[#eaf3f4] text-[#14596a]"
                  }`}
                >
                  <Icon size={23} strokeWidth={1.6} />
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <span
                    className={`h-px w-8 ${
                      isGold ? "bg-[#d9a737]" : "bg-[#14596a]"
                    }`}
                  />

                  <span
                    className={`text-[8px] font-bold uppercase tracking-[0.24em] ${
                      isGold ? "text-[#b98a2c]" : "text-[#14596a]"
                    }`}
                  >
                    {service.eyebrow}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-[22px] font-bold leading-[1.1] text-[#123f55]">
                  {service.title}
                </h3>

                <p className="mt-3 text-[13px] leading-6 text-[#687276]">
                  {service.description}
                </p>

                <div className="flex-grow" />

                <div className="mt-4 flex items-center justify-between border-t border-[#d9d4ca]/80 pt-3">
                  <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#123f55]">
                    Explore Service
                  </span>

                  <ArrowUpRight
                    size={17}
                    className={`transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 ${
                      isGold ? "text-[#d9a737]" : "text-[#14596a]"
                    }`}
                  />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 flex justify-center">
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 border border-[#123f55]/20 px-6 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#123f55] transition-all duration-300 hover:border-[#d9a737] hover:bg-[#d9a737] hover:text-white"
          >
            Explore All Services

            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}