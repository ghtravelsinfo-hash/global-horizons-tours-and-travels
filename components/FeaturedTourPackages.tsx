"use client";

import { tourPath } from "@/lib/tour-details";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock3,
  MapPin,
  Sparkles,
} from "lucide-react";

import { packages as tours, bookingUrl } from "@/lib/tour-packages";

const packages = tours.map((tour, index) => ({ ...tour, number: index + 1 }));

export default function FeaturedTourPackages() {
  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#d9a737]/[0.025] blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* HEADER */}

        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-[#d9a737]" />

              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#14596a]">
                Handpicked Experiences
              </span>
            </div>

            <h2 className="mt-3 font-serif text-[36px] font-bold leading-[1.1] text-[#123f55] sm:text-5xl lg:text-[58px]">
              Journeys Worth
              <span className="italic font-medium text-[#d9a737]">
                {" "}
                Remembering.
              </span>
            </h2>
          </div>

          <Link
            href="/tour-packages"
            className="group inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#123f55]"
          >
            View All Packages

            <ArrowUpRight
              size={17}
              className="text-[#d9a737] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* PACKAGES */}

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {packages.map((tour) => (
            <article
              key={tour.title}
              className="group overflow-hidden rounded-2xl border border-[#e2ddd4] bg-[#faf9f6] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(18,63,85,0.12)]"
            >
              <div className="relative h-[230px] overflow-hidden">
                <Image
                  src={tour.image}
                  alt={tour.title}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                  unoptimized={tour.image.startsWith("https://")}
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#082f3b]/95 via-[#082f3b]/25 to-transparent" />

                <div className="absolute left-5 top-5">
                  <span className="border border-white/30 bg-[#123f55]/70 px-3 py-2 text-[8px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                    {tour.category}
                  </span>
                </div>

                <div className="absolute bottom-5 left-5 right-5">
                  <div className="flex items-center gap-2 text-white/75">
                    <MapPin size={14} />

                    <span className="text-[10px]">{tour.location}</span>
                  </div>

                  <h3 className="mt-2 font-sans text-[20px] font-semibold tracking-tight leading-snug text-white">
                    {tour.title}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-2 items-center gap-3 p-4">
                <p className="col-span-2 line-clamp-3 text-sm leading-6 text-[#465b63]">{tour.description}</p>
                <div className="col-span-2 flex items-center gap-2 text-[#687276]">
                  <Clock3 size={15} className="text-[#d9a737]" />

                  <span className="text-[11px] font-medium">
                    {tour.duration}
                  </span>
                </div>

                <a href={bookingUrl(tour)} target="_blank" rel="noopener noreferrer" aria-label={`Book ${tour.title} on WhatsApp`} className="rounded-full bg-[#087843] px-3 py-2 text-[10px] font-bold text-white hover:bg-[#065e35]">WhatsApp</a>
                <Link
                  href={tourPath(tour.number - 1)}
                  className="flex min-h-10 gap-1 px-3 text-xs font-bold items-center justify-center rounded-full border border-[#123f55]/15 text-[#123f55] transition-all duration-300 hover:bg-[#123f55] hover:text-white"
                  aria-label={`View ${tour.title}`}
                >
                  View Details <ArrowUpRight size={15} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM */}

        <div className="mt-8 flex items-center justify-center gap-3">
          <Sparkles size={13} className="text-[#d9a737]" />

          <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#879093]">
            Carefully Planned • Beautifully Experienced
          </p>
        </div>
      </div>
    </section>
  );
}