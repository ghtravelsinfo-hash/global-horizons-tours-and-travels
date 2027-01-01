"use client";
import {useState} from "react";
const topics=[
{q:"Ajanta & Ellora",a:"Explore the Ajanta paintings and Ellora rock-cut temples. Ajanta is closed on Mondays and Ellora on Tuesdays. Two days allow a more relaxed visit.",href:"/ajanta-ellora-tour-from-aurangabad"},
{q:"Shirdi pilgrimage",a:"Request a private car for Shirdi and Grishneshwar. Confirm your preferred dates and pickup point.",href:"/tour-packages"},
{q:"Airport pickup",a:"Share your flight arrival time, passenger count and luggage requirements for a transfer quote.",href:"/aurangabad-airport-transfer"},
{q:"Which vehicle?",a:"Choose a sedan, Ertiga or Innova for smaller groups, or a Tempo Traveller, Urbania or bus for larger groups. Confirm seating and luggage capacity before booking.",href:"/transport"},
{q:"Price and booking",a:"Prices depend on route, dates, vehicle and inclusions. Request a confirmed quote on WhatsApp.",href:"/tour-packages"}
];
export default function SmartTravelAssistant(){
const [selected,setSelected]=useState(0);
return <section className="bg-[#f8f6f0] py-12" id="travel-assistant"><div className="mx-auto max-w-[1440px] px-5 lg:px-16"><div className="grid gap-6 lg:grid-cols-2"><div className="rounded-2xl bg-[#102a2b] p-6 text-white"><p className="text-xs uppercase tracking-widest text-[#e9c587]">Smart travel guide</p><h2 className="mt-3 font-serif text-3xl">How can we help?</h2><p className="mt-2 text-sm text-white/80">Choose a topic for instant guidance. This is a preset guide, not an AI chatbot.</p><div className="my-5 flex flex-wrap gap-2">{topics.map((t,i)=><button key={t.q} type="button" aria-pressed={selected===i} onClick={()=>setSelected(i)} className={"rounded-full border px-4 py-2 text-sm "+(selected===i?"bg-[#e9c587] text-[#102a2b]":"border-white/40")}>{t.q}</button>)}</div><div aria-live="polite" className="rounded-xl bg-white/10 p-4"><p>{topics[selected].a}</p><a href={topics[selected].href} className="mt-3 inline-block underline text-[#e9c587]">Explore details</a></div></div><div className="rounded-2xl border bg-white p-6"><h2 className="font-serif text-3xl">Ready to travel?</h2><p className="mt-3">Select your destinations, vehicle and travel dates in our trip planner.</p><a href="#trip-tools" className="mt-5 inline-block rounded-full bg-[#087843] px-5 py-3 font-bold text-white">Open trip planner</a></div></div></div></section>
}