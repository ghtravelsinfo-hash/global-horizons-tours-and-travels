"use client";

import Link from "next/link";
import {
  Users,
  Briefcase,
  CheckCircle2,
  ArrowUpRight,
  CarFront,
} from "lucide-react";

import { vehicles } from "@/lib/fleet";

export default function Fleet() {
  return (
    <section
      id="fleet"
      className="relative overflow-hidden bg-[#faf9f5] py-20 sm:py-24 lg:py-28"
    >
      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[420px] w-[420px] rounded-full border border-[#e5b34d]/15" />

      <div className="pointer-events-none absolute right-[-180px] bottom-10 h-[450px] w-[450px] rounded-full bg-[#14596a]/[0.025] blur-3xl" />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 sm:px-8 md:px-10 lg:px-14 xl:px-16 2xl:px-20">

        {/* ================= HEADER ================= */}

        <div className="mx-auto max-w-3xl text-center">

          {/* Eyebrow */}
          <div className="flex items-center justify-center gap-4">

            <span className="h-[2px] w-10 bg-[#d9a737]" />

            <div className="flex items-center gap-2">

              <CarFront
                size={15}
                className="text-[#14596a]"
              />

              <span className="text-[10px] font-semibold uppercase tracking-[2px] text-[#14596a] sm:text-[11px] sm:tracking-[2.5px]">
                Premium Transportation
              </span>

            </div>

            <span className="h-[2px] w-10 bg-[#d9a737]" />

          </div>

          {/* Heading */}

          <h2 className="mt-6 font-serif text-[36px] font-bold leading-[1.12] text-[#123f55] sm:text-[46px] lg:text-[52px]">

            Travel in

            <span className="italic text-[#d9a737]">
              {" "}Comfort
            </span>

          </h2>

          <p className="mt-5 text-[15px] leading-7 text-[#657176] sm:text-[16px]">
            Some images are AI illustrations. Please confirm the vehicle, seating and luggage space before booking.
          </p>

        </div>

        {/* ================= FLEET CARDS ================= */}

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 xl:gap-8">

          {vehicles.map((vehicle, index) => (

            <article
              key={vehicle.title}
              id={vehicle.image.split("/").pop()?.split(".")[0]}
              className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#e7e1d7] bg-white shadow-[0_12px_30px_rgba(20,89,106,0.06)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_25px_55px_rgba(20,89,106,0.15)]"
            >

              {/* ================= IMAGE ================= */}

              <div className="relative aspect-[3/2] bg-white">
                <img
                  src={vehicle.image}
                  alt={`${vehicle.title} rental in Aurangabad`}
                  loading="lazy"
                  className="h-full w-full object-contain px-3 pt-8 pb-1"
                />
                <span className="absolute left-5 top-3 text-xs font-bold uppercase tracking-widest text-[#14596a]">
                  {String(index + 1).padStart(2, "0")} · {vehicle.tag}
                </span>
              </div>

              {/* ================= CONTENT ================= */}

              <div className="flex flex-1 flex-col px-6 pb-6 pt-7">

                {/* Title */}

                <h3 className="font-serif text-[26px] font-bold text-[#123f55] transition duration-300 group-hover:text-[#14596a]">
                  {vehicle.title}
                </h3>

                {/* Gold Divider */}

                <div className="mt-4 h-px w-12 bg-[#e5b34d] transition-all duration-500 group-hover:w-20" />

                {/* Description */}

                <p className="mt-5 text-[14px] leading-6 text-[#687276]">
                  {vehicle.description}
                </p>

                {/* ================= VEHICLE DETAILS ================= */}

                <div className="mt-6 grid grid-cols-2 gap-3 border-y border-[#e9e4dc] py-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f2f5f5] text-[#14596a]">

                      <Users size={17} />

                    </div>

                    <div>

                      <p className="text-[9px] font-semibold uppercase tracking-[1px] text-[#9aa1a3]">
                        Capacity
                      </p>

                      <p className="mt-1 text-[13px] font-medium text-[#123f55]">
                        {vehicle.capacity}
                      </p>

                    </div>

                  </div>

                  <div className="flex items-center gap-3">

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f8f2e6] text-[#d9a737]">

                      <Briefcase size={16} />

                    </div>

                    <div>

                      <p className="text-[9px] font-semibold uppercase tracking-[1px] text-[#9aa1a3]">
                        Luggage
                      </p>

                      <p className="mt-1 text-[13px] font-medium text-[#123f55]">
                        {vehicle.bags}
                      </p>

                    </div>

                  </div>

                </div>

                {/* ================= FEATURES ================= */}

                <div className="mt-6 space-y-4 flex-1">

                  {vehicle.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-start gap-3"
                    >

                      <CheckCircle2
                        size={18}
                        strokeWidth={1.8}
                        className="mt-[2px] shrink-0 text-[#d9a737]"
                      />

                      <span className="text-[13px] leading-6 text-[#687276]">
                        {feature}
                      </span>

                    </div>

                  ))}

                </div>

                {/* ================= CTA ================= */}

                <Link
                  href={vehicle.path ?? "/transport-request-quote"}
                  className="group/button mt-8 flex h-[52px] items-center justify-center gap-3 border border-[#14596a] text-[11px] font-bold uppercase tracking-[1.5px] text-[#14596a] transition duration-300 hover:bg-[#14596a] hover:text-white"
                >

                  {vehicle.path ? "View rental details" : "Request a Quote"}

                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover/button:translate-x-1 group-hover/button:-translate-y-1"
                  />

                </Link>

              </div>

            </article>

          ))}

        </div>

        {/* ================= BOTTOM TEXT ================= */}

        <div className="mt-14 flex items-center justify-center gap-3 text-center text-[10px] uppercase tracking-[2px] text-[#8b9698] sm:text-[11px]">

          <span className="h-px w-10 bg-[#d9a737]/60" />

          Travel Beyond Ordinary

          <span className="h-px w-10 bg-[#d9a737]/60" />

        </div>

      </div>
    </section>
  );
}