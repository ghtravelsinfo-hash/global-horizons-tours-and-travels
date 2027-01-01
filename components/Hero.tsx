import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone, MessageCircle } from "lucide-react";
import { SITE, whatsappLink } from "@/lib/site";
export default function Hero(){
return <section className="trial-hero relative isolate overflow-hidden bg-[#092f35] text-white">
<div className="absolute inset-0 -z-10"><Image src="/Container.png" alt="" fill priority sizes="100vw" className="trial-hero-image object-cover"/><div className="absolute inset-0 bg-gradient-to-r from-[#082c33] via-[#082c33]/85 to-[#082c33]/20"/><div className="absolute inset-0 bg-gradient-to-t from-[#082c33]/70 to-transparent"/></div>
<div className="mx-auto flex min-h-[560px] max-w-[1440px] items-center px-6 py-20 lg:min-h-[640px] lg:px-16"><div className="max-w-3xl trial-intro">
<p className="mb-6 text-xs font-semibold uppercase tracking-[.25em] text-[#f3d18a]">Maharashtra · Heritage · Private journeys</p>
<h1 className="font-serif text-4xl font-bold leading-[1.08] sm:text-6xl lg:text-7xl">Tours, Travels &amp; Taxi Service <span className="block italic font-normal text-[#f3d18a]">in Aurangabad.</span></h1>
<p className="mt-6 max-w-xl text-base leading-7 text-white/90">Discover Ajanta and Ellora, Shirdi and Chhatrapati Sambhajinagar with Global Horizons Tours &amp; Travels. Private tours, airport transfers and cars with drivers.</p>
<div className="mt-8 flex flex-wrap gap-3"><Link href="#featured-tours" className="inline-flex items-center gap-3 rounded-full bg-[#f3d18a] px-6 py-4 font-bold text-[#082c33]">Explore tours <ArrowUpRight size={19}/></Link><a href={whatsappLink()} className="inline-flex items-center gap-2 rounded-full border border-white/50 px-5 py-4 font-semibold"><MessageCircle size={19}/> WhatsApp</a><a href={"tel:"+SITE.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-white/50 px-5 py-4 font-semibold"><Phone size={18}/> Call</a></div>
</div></div><div className="relative border-t border-white/20 px-6 py-4 text-xs tracking-widest text-white/80 lg:px-16">AJANTA &nbsp; / &nbsp; ELLORA &nbsp; / &nbsp; SHIRDI &nbsp; / &nbsp; AURANGABAD</div></section>
}