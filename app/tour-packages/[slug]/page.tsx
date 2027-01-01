import TourBooking from "@/components/TourBooking";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/seo/JsonLd";
import { packages, bookingUrl } from "@/lib/tour-packages";
import { tourDetails, tourPath } from "@/lib/tour-details";
import { buildMetadata, breadcrumbLd } from "@/lib/seo";
import { SITE, absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return tourDetails.map(({slug}) => ({slug})); }
export async function generateMetadata({params}: Props) {
 const {slug}=await params;
 const i=tourDetails.findIndex(d=>d.slug===slug);
 if(i<0) return {};
 const t=packages[i], d=tourDetails[i];
 return buildMetadata({title:`${t.title} from Aurangabad`,description:t.description,path:tourPath(i),image:t.image,keywords:[d.keyword,"private tours from Aurangabad"],noindex:process.env.VERCEL_ENV==="preview"});
}
export default async function TourDetail({params}: Props) {
 const {slug}=await params;
 const i=tourDetails.findIndex(d=>d.slug===slug);
 if(i<0) notFound();
 const t=packages[i], d=tourDetails[i];
 const crumbs=[{name:"Home",path:"/"},{name:"Tour packages",path:"/tour-packages"},{name:t.title,path:tourPath(i)}];
 return <><Navbar/><main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
 <JsonLd data={breadcrumbLd(crumbs)}/>
 <JsonLd data={{"@context":"https://schema.org","@type":"TouristTrip",name:t.title,description:t.description,url:absoluteUrl(tourPath(i)),provider:{"@type":"TravelAgency","@id":absoluteUrl("/")+"#business",name:SITE.name,url:absoluteUrl("/")},image:absoluteUrl(t.image),touristType:t.travelers,itinerary:{"@type":"ItemList",itemListElement:d.places.map((name,index)=>({"@type":"ListItem",position:index+1,item:{"@type":"Place",name}}))}}}/>
 <nav aria-label="Breadcrumb" className="mb-5 text-sm text-[#14596a]"><Link href="/">Home</Link> / <Link href="/tour-packages">Tour packages</Link> / {d.keyword}</nav>
 <div className="grid gap-8 lg:grid-cols-2 lg:items-center"><div className="relative aspect-[4/3] overflow-hidden rounded-xl"><Image src={t.image} alt={`${t.title} – ${d.places.join(", ")}`} priority fill sizes="(max-width:1023px) 100vw, 50vw" unoptimized={t.image.startsWith("https://")} className="object-cover"/></div><div><p className="text-sm font-bold text-[#14596a]">{t.category} · {t.duration}</p><h1 className="mt-3 font-serif text-3xl font-bold text-[#123f55] sm:text-5xl">{t.title}</h1><p className="mt-4 leading-7">{t.description}</p><p className="mt-3 text-sm">{t.location} · {t.travelers}</p><div className="mt-6 flex flex-wrap gap-3"><a className="rounded-lg bg-[#087843] px-5 py-3 font-bold text-white" href={bookingUrl(t)} target="_blank" rel="noopener noreferrer">WhatsApp for booking</a><a className="rounded-lg border border-[#14596a] px-5 py-3 font-bold text-[#14596a]" href={"tel:"+SITE.phoneHref}>Call Now</a></div></div></div>
 <div className="mt-10 grid gap-8 lg:grid-cols-[2fr_1fr]"><div className="space-y-8">
 <section><h2 className="font-serif text-2xl font-bold text-[#123f55]">Tour itinerary</h2><p className="mt-2 text-sm">Suggested itinerary, subject to confirmation before booking.</p><ol className="mt-4 space-y-3">{d.days.map(day=><li key={day} className="rounded-lg border p-4 leading-7">{day}</li>)}</ol></section>
 <section><h2 className="font-serif text-2xl font-bold text-[#123f55]">Places covered</h2><ul className="mt-3 list-disc space-y-2 pl-5">{d.places.map(place=><li key={place}>{place}</li>)}</ul></section>
 <section><h2 className="font-serif text-2xl font-bold text-[#123f55]">Pickup and drop</h2><p className="mt-3 leading-7">Arrange pickup from your Aurangabad hotel, airport or railway station. Confirm pickup time, final drop location and any outstation drop charges before booking.</p></section>
 <section><h2 className="font-serif text-2xl font-bold text-[#123f55]">Inclusions and exclusions</h2><p className="mt-3 leading-7">Request a written quote for private vehicle, driver, fuel, tolls and parking. Confirm whether accommodation, meals, entrance tickets, local guides, temple arrangements and other charges are included; these are not assumed to be part of the package.</p></section>
 <section><h2 className="font-serif text-2xl font-bold text-[#123f55]">Important travel information</h2><p className="mt-3 leading-7">{d.note}</p></section>
 <JsonLd data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:[{"@type":"Question",name:d.question,acceptedAnswer:{"@type":"Answer",text:d.answer}},{"@type":"Question",name:"How much does this tour cost?",acceptedAnswer:{"@type":"Answer",text:"Request a quote based on travel dates, vehicle and group size."}}]}}/>
 <section><h2 className="font-serif text-2xl font-bold text-[#123f55]">Frequently asked questions</h2><h3 className="mt-4 font-bold">{d.question}</h3><p className="mt-2 leading-7">{d.answer}</p><h3 className="mt-4 font-bold">How much does this tour cost?</h3><p className="mt-2">Request a quote based on travel dates, vehicle and group size.</p></section></div>
 <aside className="space-y-5 rounded-xl bg-[#f7f5f1] p-5 self-start"><TourBooking index={i}/><h2 className="font-serif text-xl font-bold text-[#123f55]">Choose your vehicle</h2><p>Sedan, Innova Crysta, Ertiga, Tempo Traveller and larger group vehicles, subject to availability.</p><Link className="block underline text-[#14596a]" href="/transport">Explore our fleet</Link><Link className="block underline text-[#14596a]" href={d.related}>Related travel information</Link><Link className="block underline text-[#14596a]" href="/faq">Travel FAQs</Link><h2 className="font-serif text-xl font-bold text-[#123f55]">Other tours</h2>{packages.map((p,j)=>j!==i&&<Link key={p.title} className="block text-sm underline text-[#14596a]" href={tourPath(j)}>{p.title}</Link>)}</aside></div>
 </main><Footer/></>;
}
