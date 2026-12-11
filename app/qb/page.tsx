import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sunday Training Schedule",
  description: "Coach Tae QB Training — Sunday session times, location, pricing and booking.",
  alternates: { canonical: "/qb" },
  openGraph: { title: "Coach Tae | Sunday QB Training", description: "Sunday schedule, directions and booking in Aldie, VA.", url: "https://coachtaeqb.com/qb" },
};

const base = "https://calendly.com/taenextlevelqbs/";
const programs = [
  {name:"Individual QB Training", time:"8:00 AM · 9:00 AM · 2:30 PM · 3:30 PM", price:85, link:"individual-training-clone", detail:"1-on-1 quarterback development"},
  {name:"High School Boys", time:"11:00 AM – 12:00 PM", price:60, link:"group-training", detail:"Group QB training"},
  {name:"Girls Flag Football", time:"12:00 – 1:00 PM", price:60, link:"girls-flag-football-group-qb-training", detail:"Group flag football QB training"},
  {name:"Elementary & Middle School Boys", time:"1:00 – 2:00 PM", price:60, link:"elementary-middle-school-group-qb-training", detail:"Youth group QB development"},
];

export default function QuickTrainingPage() {
  return <main className="min-h-screen bg-black px-4 py-8 text-white sm:px-6"><div className="mx-auto max-w-lg">
    <header className="flex items-center gap-4"><Image src="/CTLOGO.jpeg" alt="Coach Tae" width={64} height={64} className="rounded-2xl border border-white/15"/><div><p className="text-xs font-black uppercase tracking-[0.22em] text-white/60">Coach Tae QB Development</p><h1 className="mt-1 text-3xl font-black tracking-tight">Sunday Training</h1></div></header>
    <p className="mt-4 text-sm text-white/65">Weekly schedule · Eastern Time · 60-minute sessions</p>
    <section className="mt-5 rounded-2xl border border-white/15 bg-white/[0.05] p-5"><p className="text-xs font-bold uppercase tracking-widest text-white/50">Location</p><h2 className="mt-2 text-xl font-black">Hal &amp; Berni Hanson Regional Park</h2><p className="mt-1 text-sm text-white/70">22831 Hanson Park Drive<br/>Aldie, VA 20105</p><a href="https://maps.apple/p/a4VjN~hA47TU-_" target="_blank" rel="noopener noreferrer" className="mt-4 inline-block rounded-full border border-white/25 px-5 py-3 text-sm font-bold">Get directions →</a></section>
    <section aria-label="Training programs" className="mt-5 grid gap-3">
      {programs.map(p=><article key={p.link} className="rounded-2xl border border-white/15 p-5"><div className="flex items-start justify-between gap-3"><div><h2 className="text-lg font-black">{p.name}</h2><p className="mt-1 text-xs text-white/60">{p.detail}</p></div><div className="shrink-0 text-right"><p className="text-xl font-black">${p.price}</p><p className="text-[10px] text-white/60">per athlete</p></div></div><p className="mt-4 text-sm font-bold">{p.time}</p><a href={base+p.link} target="_blank" rel="noopener noreferrer" className="mt-4 block rounded-full bg-white px-4 py-3 text-center text-sm font-bold text-black">Book session →</a></article>)}
    </section>
    <section className="mt-4 rounded-2xl border border-white/20 bg-white/[0.05] p-5"><h2 className="text-lg font-black">3 Group Sessions · $150</h2><p className="mt-2 text-sm text-white/65">Save $30. Choose dates after purchase; requests are confirmed by Coach Tae.</p><a href="https://buy.stripe.com/cNibJ3dmM8hOdrUdhu6AM00" className="mt-4 block rounded-full border border-white/30 px-4 py-3 text-center text-sm font-bold">Purchase package →</a></section>
    <p className="mt-5 text-xs leading-relaxed text-white/60">Booking availability may vary by date. Check Calendly before coming to training.</p>
    <footer className="mt-6 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5 text-sm"><Link href="/" className="underline">Full website</Link><a href="mailto:taenextlevelqbs@gmail.com" className="underline">Contact Coach Tae</a></footer>
  </div></main>;
}
