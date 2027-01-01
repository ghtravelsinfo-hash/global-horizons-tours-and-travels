"use client";
import {useState,useEffect} from "react";
import Image from "next/image";
import Link from "next/link";
import {ArrowUpRight,ChevronLeft,ChevronRight,Pause,Play,Phone} from "lucide-react";
import {SITE,whatsappLink} from "@/lib/site";
const slides=[
{image:"/Symmetrical White Marble Mausoleum Reflection.png",label:"Bibi Ka Maqbara · Aurangabad",title:"Tours, Travels & Taxi Service",accent:"in Aurangabad.",desc:"Private journeys, heritage tours and comfortable cars with drivers."},
{image:"/Padmapani Amid Ajanta’s Timeless Attendants.png",label:"UNESCO heritage",title:"Discover the timeless",accent:"Ajanta Caves.",desc:"Explore ancient Buddhist paintings and remarkable rock-cut architecture."},
{image:"/Ellora’s Grand Rock-Cut Temple.png",label:"Extraordinary heritage",title:"Experience the wonder of",accent:"Ellora.",desc:"Discover the Kailasa Temple and historic caves with private transport."},
{image:"/Sai Baba Portrait with Warm Halo Glow.png",label:"Spiritual journeys",title:"Visit the sacred city of",accent:"Shirdi Sai Baba.",desc:"Plan a peaceful Shirdi pilgrimage with comfortable private transport."}];
export default function Hero(){
const [active,setActive]=useState(0),[playing,setPlaying]=useState(true);
useEffect(()=>{if(!playing||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const timer=setInterval(()=>setActive(v=>(v+1)%slides.length),6500);return()=>clearInterval(timer)},[playing]);
const move=(n:number)=>{setActive(v=>(v+n+slides.length)%slides.length);setPlaying(false)};
return <section aria-label="Featured destinations" className="trial-slider relative isolate overflow-hidden bg-[#102a2b] text-white">
{slides.map((s,i)=><div key={s.image} aria-hidden="true" className={"absolute inset-0 -z-10 transition-opacity duration-1000 motion-reduce:transition-none "+(i===active?"opacity-100":"opacity-0")}>{<Image src={s.image} alt="" fill priority={i===0} sizes="100vw" className={i===3?"object-contain object-right bg-[#271c15]":"object-cover"}/>}</div>)}
<div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#081e20]/75 via-[#081e20]/25 to-transparent"/>
<div className="mx-auto flex min-h-[570px] max-w-[1440px] items-center px-6 py-16 lg:min-h-[650px] lg:px-16">
<div className="max-w-3xl"><div key={active} className="trial-slide-copy"><p className="mb-5 text-xs font-bold uppercase tracking-[.28em] text-[#e9c587]">{slides[active].label}</p><h1 className="font-serif text-4xl leading-[1.08] sm:text-6xl lg:text-7xl">Tours, Travels &amp; Taxi Service <span className="sr-only">in Aurangabad</span><span aria-hidden="true" className="block italic text-[#e9c587]">{slides[active].accent}</span></h1>{active!==0&&<p className="mt-3 text-xl">{slides[active].title} {slides[active].accent}</p>}<p className="mt-5 max-w-xl text-base leading-7 text-white/90">{slides[active].desc}</p></div>
<div className="mt-8 flex flex-wrap gap-3"><Link href="/tour-packages" className="inline-flex items-center gap-2 rounded-full bg-[#e9c587] px-6 py-3 font-bold text-[#102a2b]">Explore tours <ArrowUpRight size={18}/></Link><a href={whatsappLink()} className="rounded-full border border-white/60 px-5 py-3 font-semibold">WhatsApp</a><a href={"tel:"+SITE.phoneHref} className="inline-flex items-center gap-2 rounded-full border border-white/60 px-5 py-3"><Phone size={17}/> Call</a></div></div></div>
<div className="relative mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-white/25 px-6 py-4 lg:px-16"><div className="flex items-center gap-3">{slides.map((s,i)=><button key={s.label} aria-label={s.label} aria-pressed={active===i} onClick={()=>{setActive(i);setPlaying(false)}} className={"h-3 w-8 rounded-full "+(active===i?"bg-[#e9c587]":"bg-white/35")}/>)}</div><div className="flex items-center gap-2"><span className="mr-3 text-sm">0{active+1} / 04</span><button aria-label="Previous slide" onClick={()=>move(-1)} className="rounded-full border border-white/40 p-3"><ChevronLeft size={18}/></button><button aria-label={playing?"Pause slideshow":"Play slideshow"} onClick={()=>setPlaying(v=>!v)} className="rounded-full border border-white/40 p-3">{playing?<Pause size={18}/>:<Play size={18}/>}</button><button aria-label="Next slide" onClick={()=>move(1)} className="rounded-full border border-white/40 p-3"><ChevronRight size={18}/></button></div></div></section>}
