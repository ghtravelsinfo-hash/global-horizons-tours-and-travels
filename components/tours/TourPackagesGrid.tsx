"use client";

import Link from "next/link";
import { tourPath } from "@/lib/tour-details";
import { FaWhatsapp } from "react-icons/fa";
import { useState } from "react";
import { packages, bookingUrl } from "@/lib/tour-packages";
import TourCategories from "./TourCategories";
import {
  Clock3,
  MapPin,
  Users,
  Sparkles,
} from "lucide-react";

export default function TourPackagesGrid() {
  const [active, setActive] = useState("all");
  return (
    <section className="bg-[#f7f5f1] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">

        {/* Header */}

        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <Sparkles size={13} className="text-[#e7ae3c]" />

            <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#14596a]">
              Featured Packages
            </span>
          </div>

          <h2 className="mt-5 font-serif text-[38px] font-bold text-[#123f55] sm:text-5xl">
            Journeys Worth

            <span className="italic font-medium text-[#d9a737]">
              Remembering.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-7 text-[#687276]">
            Explore thoughtfully designed travel experiences created for
            unforgettable moments and extraordinary destinations.
          </p>
        </div>

        {/* Grid */}

        <TourCategories active={active} setActive={setActive} />
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {packages.map((tour, index) => (active === "all" || tour.category.split(" & ").includes(active)) && (
            <article id={`tour-${index + 1}`}
              key={tour.title}
              className="group flex flex-col overflow-hidden rounded-[28px] border border-[#e2ddd5] bg-white shadow-[0_15px_45px_rgba(18,63,85,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-[#e7ae3c]/50 hover:shadow-[0_30px_70px_rgba(18,63,85,0.14)]"
            >
              {/* Image */}

              <div className="relative h-[250px] overflow-hidden">
                <img
                  src={tour.image}
                  loading="lazy"
                  alt={tour.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0e4655]/70 via-transparent to-transparent" />

                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#0e4655]/70 px-3 py-2 text-[9px] font-bold uppercase tracking-[0.15em] text-white backdrop-blur-md">
                  0{index + 1}
                </span>

                <span className="absolute bottom-5 left-5 rounded-full bg-[#e7ae3c] px-4 py-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#0e4655]">
                  {tour.category}
                </span>
              </div>

              {/* Content */}

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <h3 className="font-sans text-[22px] font-semibold tracking-tight leading-snug text-[#123f55]">
                  {tour.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-[14px] leading-6 text-[#465b63]">
                  {tour.description}
                </p>

                <div className="mt-5 space-y-3">
                  <InfoRow
                    icon={<MapPin size={15} />}
                    text={tour.location}
                  />

                  <InfoRow
                    icon={<Clock3 size={15} />}
                    text={tour.duration}
                  />

                  <InfoRow
                    icon={<Users size={15} />}
                    text={tour.travelers}
                  />
                </div>

                <div className="mt-auto space-y-3 pt-7"><Link href={tourPath(index)} className="flex min-h-12 items-center justify-center rounded-full border border-[#14596a] font-bold text-[#14596a]">View Details</Link>
                  <a
                    href={bookingUrl(tour)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Book on WhatsApp — ${tour.title} (opens in a new tab)`}
                    className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#087843] px-3 py-3 text-center text-xs font-bold tracking-wide text-white transition-colors hover:bg-[#065e35] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087843]"
                  >
                    <FaWhatsapp size={21} aria-hidden="true" />
                    BOOK ON WHATSAPP
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3 text-[13px] text-[#6d777a]">
      <span className="text-[#d9a737]">
        {icon}
      </span>

      {text}
    </div>
  );
}
