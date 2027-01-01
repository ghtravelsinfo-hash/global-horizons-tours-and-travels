import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import { vehicles } from "@/lib/fleet";

export default function HomeFleet() {
  return (
    <section id="fleet" className="bg-[#f7f5f1] py-14 sm:py-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-4xl font-bold text-[#123f55] sm:text-5xl">
              Our <span className="italic text-[#d9a737]">Fleet.</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#687276]">
              Choose a private vehicle for your journey from Aurangabad.
              Some images are AI illustrations; confirm seating and luggage space before booking.
            </p>
          </div>
          <Link href="/transport" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#14596a]">
            View all transport <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {vehicles.map((vehicle) => (
            <article key={vehicle.title} className="flex flex-col overflow-hidden rounded-2xl border border-[#e7e1d7] bg-white shadow-sm">
              <div className="relative aspect-[3/2] bg-gradient-to-b from-white to-[#f4f5f2]">
                <Image src={vehicle.image} alt={vehicle.title + " rental in Aurangabad"} fill sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw" className="object-contain p-4" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-xl font-bold text-[#123f55]">{vehicle.title}</h3>
                <p className="mt-2 text-sm text-[#687276]">{vehicle.capacity}</p>
                <Link href={vehicle.path ?? ("/transport#" + vehicle.image.split("/").pop()?.split(".")[0])} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#14596a] hover:underline">
                  View vehicle details <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
                <a href={whatsappLink()} className="mt-4 rounded-full bg-[#102a2b] px-4 py-3 text-center text-sm font-semibold text-white" aria-label={`Enquire about ${vehicle.title}`}>Enquire on WhatsApp</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
