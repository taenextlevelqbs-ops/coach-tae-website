import Image from "next/image";
import Link from "next/link";
import SiteNav from "./SiteNav";

const SHOP_URL = "https://dmvattack.myshopify.com/";

const INDIVIDUAL_BOOKING_URL =
  "https://calendly.com/taenextlevelqbs/individual-training-clone";

const GROUP_BOOKING_URL =
  "https://calendly.com/taenextlevelqbs/group-training";

const GROUP_BUNDLE_URL = "https://buy.stripe.com/cNibJ3dmM8hOdrUdhu6AM00";
const PRIVATE_BUNDLE_URL = "https://buy.stripe.com/5kQ9AV82seGc4VogtG6AM01";

const trainingFocus = [
  "Throwing Mechanics",
  "Footwork",
  "Pocket Movement",
  "Coverage Recognition",
  "Decision Making",
  "Film & Football IQ",
];

export default function Home() {
  return (
    <>
      <SiteNav />

      <main id="main-content" className="min-h-screen bg-black text-white">

        {/* GLOBAL BACKGROUND */}
        <div className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:42px_42px]" />

          <div className="absolute left-[-150px] top-[250px] h-[350px] w-[350px] rounded-full bg-sky-500/[0.06] blur-[120px]" />

          <div className="absolute right-[-200px] top-[1200px] h-[420px] w-[420px] rounded-full bg-white/[0.04] blur-[130px]" />
        </div>

        {/* HERO */}
        <section className="hero-section">
          <div className="mx-auto max-w-7xl">

            <div className="hero-panel relative min-h-[650px] overflow-hidden rounded-[32px] border border-white/10">

              <Image
                src="/QbGroupTraining.jpeg"
                alt="Coach Tae quarterback group training"
                fill
                preload
                sizes="100vw"
                className="absolute inset-0 h-full w-full object-cover object-center"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />

              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:42px_42px]" />

              <div className="relative z-10 flex min-h-[650px] flex-col justify-between p-8 md:p-12 lg:p-16">

                <div>
                  <div
              data-coach-tae-logo="hero"
              className="flex items-center gap-4"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-black/75 shadow-2xl backdrop-blur md:h-20 md:w-20">
                <Image
                  src="/CTLOGO.jpeg"
                  alt="Coach Tae QB Development"
                  width={886}
                  height={886}
                  sizes="(max-width: 768px) 64px, 80px"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center gap-3">
                  <span className="h-[1px] w-8 bg-white/50" />

                  <span className="text-[9px] font-black uppercase tracking-[0.3em] text-white/45">
                    Coach Tae
                  </span>
                </div>

                <p className="text-[10px] font-black tracking-[0.32em] text-white/65 md:text-xs">
                  QUARTERBACK DEVELOPMENT // DMV
                </p>
              </div>
            </div>

                  <h1 className="mt-8 text-6xl font-black leading-[0.86] tracking-[-0.05em] md:text-8xl lg:text-9xl">
                    TRAIN.
                    <br />
                    DEVELOP.
                    <br />
                    <span className="text-white/65">
                      COMPETE.
                    </span>
                  </h1>

                  <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/80 md:text-xl">
                    Quarterback development, competitive 7v7 football,
                    mentorship, and athlete development throughout the DMV.
                  </p>
                </div>

                <div className="mt-14 flex flex-col justify-between gap-8 border-t border-white/20 pt-8 md:flex-row md:items-end">

                  <div className="flex flex-col gap-3 sm:flex-row">

                    <a
                      href="#training"
                      className="rounded-full bg-white px-7 py-3 text-center font-bold text-black transition hover:scale-[1.02]"
                    >
                      Train With Coach Tae →
                    </a>

                    <a
                      href="https://dmvattack.com" target="_blank" rel="noopener noreferrer"
                      className="rounded-full border border-white/30 bg-black/20 px-7 py-3 text-center font-bold text-white backdrop-blur-sm transition hover:bg-white hover:text-black"
                    >
                      DMV Attack 7v7
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>

                  </div>

                  <div className="text-left md:text-right">

                    <p className="text-[10px] font-black tracking-[0.3em] text-white/50">
                      COACH TAE // QB DEVELOPMENT
                    </p>

                    <p className="mt-2 text-sm font-bold text-white/70">
                      Northern Virginia • DMV
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>
        </section>

        {/* TRAINING */}
        <section
          id="training"
          className="px-6 py-10 md:px-8 md:py-14"
        >
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">

            <div className="overflow-hidden rounded-[32px] border border-white/10">
              <Image
                src="/Tae_Training.jpeg"
                alt="Coach Tae quarterback training"
                width={724}
                height={1086}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full"
              />
            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 md:p-12">

              <p className="text-[10px] font-black tracking-[0.35em] text-white/35">
                TRAINING // QB DEVELOPMENT
              </p>

              <h2 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.03em] md:text-6xl">
                Build the
                <br />
                Complete
                <br />
                Quarterback.
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
                Training focused on mechanics, footwork, accuracy,
                decision making, coverage recognition, football IQ,
                pocket movement, and game-specific quarterback situations.
              </p>

<div className="mt-6 rounded-2xl border border-white/15 bg-black/20 p-5"><p className="text-xs font-bold uppercase tracking-widest text-white/50">Training location</p><p className="mt-2 font-bold">Hal &amp; Berni Hanson Regional Park</p><p className="mt-1 text-sm text-white/70">22831 Hanson Park Drive, Aldie, VA 20105</p><a href="https://maps.apple/p/a4VjN~hA47TU-_" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-bold underline">Get directions →</a></div>
              <section aria-label="Sunday training schedule" className="mt-6 rounded-2xl border border-white/15 p-5">
                <h3 className="text-lg font-black">Sunday Training Schedule</h3>
                <p className="mt-1 text-xs text-white/60">All times Eastern • 60-minute sessions • Subject to live availability</p>
                <dl className="mt-4 divide-y divide-white/10">
                  {[
                    ["8:00 AM", "Individual Training"], ["9:00 AM", "Individual Training"],
                    ["11:00 AM", "High School Boys Group"], ["12:00 PM", "Girls Flag Football Group"],
                    ["1:00 PM", "Elementary & Middle School Boys Group"],
                    ["2:30 PM", "Individual Training"], ["3:30 PM", "Individual Training"],
                  ].map(([time, name]) => <div key={time} className="flex items-baseline justify-between gap-4 py-3 text-sm"><dt className="shrink-0 font-bold">{time}</dt><dd className="text-right text-white/75">{name}</dd></div>)}
                </dl>
              </section>
              <div className="mt-9 grid gap-4 sm:grid-cols-2">
                {[
                  {name: "Individual QB Training", time: "8:00 AM, 9:00 AM, 2:30 PM, 3:30 PM", price: 85, detail: "Personalized one-on-one development for all skill levels.", href: INDIVIDUAL_BOOKING_URL},
                  {name: "High School Boys Group", time: "11:00 AM", price: 60, detail: "Advanced mechanics, pocket movement and competitive drills.", href: GROUP_BOOKING_URL},
                  {name: "Elementary & Middle School Group", time: "1:00 PM", price: 60, detail: "Build fundamentals, accuracy, footwork and confidence.", href: "https://calendly.com/taenextlevelqbs/elementary-middle-school-group-qb-training"},
                  {name: "Girls Flag Football Group", time: "12:00 PM", price: 60, detail: "Quarterback mechanics, quick release and flag football concepts.", href: "https://calendly.com/taenextlevelqbs/girls-flag-football-group-qb-training"},
                ].map((program, index) => (
                  <article key={program.name} id={program.name === "Girls Flag Football Group" ? "girls-flag" : undefined} className="flex scroll-mt-28 flex-col rounded-2xl border border-white/10 bg-black/20 p-6">
                    <p className="text-[10px] font-black tracking-[0.25em] text-white/50">SESSION // {String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-4 text-xl font-black">{program.name}</h3>
                    <p className="mt-3 text-4xl font-black">${program.price}</p>
                    <p className="mt-2 text-sm text-white/60">Per athlete • 1 hour</p>
                    <p className="mt-3 text-sm font-semibold text-white">Sundays · {program.time} ET</p>
                    <p className="my-4 text-sm leading-relaxed text-white/65">{program.detail}</p>
                    {program.href ? (
                      <a href={program.href} target="_blank" rel="noopener noreferrer" className="mt-auto rounded-full bg-white px-4 py-3 text-center text-sm font-bold text-black transition hover:bg-white/80">Book session →<span className="sr-only"> (opens in a new tab)</span></a>
                    ) : (
                      <p className="mt-auto rounded-full border border-white/20 px-4 py-3 text-center text-sm font-bold text-white/65">Booking opens soon</p>
                    )}
                  </article>
                ))}
              </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <a href={GROUP_BUNDLE_URL} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/20 bg-white/[0.06] p-6 transition hover:border-white/50">
                  <p className="text-[10px] font-black tracking-[0.2em] text-white/50">PREPAID PACKAGE</p>
                  <p className="mt-3 text-xl font-black">3 Group Sessions</p>
                  <p className="mt-3 text-3xl font-black">$150</p>
                  <p className="mt-2 text-sm text-white/60">$50 per session • Save $30</p>
                  <p className="mt-5 text-sm font-bold">BUY GROUP PACKAGE →</p>
                </a>
                <a href={PRIVATE_BUNDLE_URL} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-white/20 bg-white/[0.06] p-6 transition hover:border-white/50">
                  <p className="text-[10px] font-black tracking-[0.2em] text-white/50">PREPAID PACKAGE</p>
                  <p className="mt-3 text-xl font-black">3 Private Sessions</p>
                  <p className="mt-3 text-3xl font-black">$240</p>
                  <p className="mt-2 text-sm text-white/60">$80 per session • Save $15</p>
                  <p className="mt-5 text-sm font-bold">BUY PRIVATE PACKAGE →</p>
                </a>
              </div>
              <p className="mt-3 text-xs text-white/60">Use the scheduling link from your Stripe checkout to request three Sunday dates. Coach Tae confirms availability by email. Private package scheduling is arranged separately.</p>
              <Link href="/group-package" className="mt-3 inline-block text-sm font-bold underline underline-offset-4">Already paid for a group package?</Link>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">

                {trainingFocus.map((item, index) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-white/10 px-4 py-3 text-sm text-white/60"
                  >
                    <span className="text-[9px] font-black text-white/25">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    {item}
                  </div>
                ))}

              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">

                <a
                  href={INDIVIDUAL_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white px-7 py-3 text-center font-bold text-black transition hover:scale-[1.02]"
                >
                  Book Private Training →
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>

                <a
                  href={GROUP_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/20 px-7 py-3 text-center font-bold text-white transition hover:bg-white hover:text-black"
                >
                  Book High School Boys →
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>

              </div>

            </div>

          </div>
        </section>

        {/* ABOUT */}
        <section
          id="about"
          className="px-6 py-10 md:px-8 md:py-14"
        >
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.85fr_1.15fr]">

            <div className="grid gap-5">

              <div className="overflow-hidden rounded-[32px] border border-white/10">
                <Image
                  src="/College.jpeg"
                  alt="Coach Tae college quarterback"
                  width={991}
                  height={793}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-auto w-full"
                />
              </div>

              <div className="overflow-hidden rounded-[32px] border border-white/10">
                <Image
                  src="/Tae_Sideline.jpeg"
                  alt="Coach Tae coaching on the sideline"
                  width={1086}
                  height={724}
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="h-auto w-full"
                />
              </div>

            </div>

            <div className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 md:p-12">

              <div className="flex items-center gap-3">
                <span className="h-[1px] w-8 bg-white/30" />

                <p className="text-[10px] font-black tracking-[0.35em] text-white/35">
                  ABOUT // COACH TAE
                </p>
              </div>

              <h2 className="mt-6 text-4xl font-black leading-[0.95] tracking-[-0.03em] md:text-6xl">
                Player.
                <br />
                Coach.
                <br />
                Trainer.
                <br />
                <span className="text-white/35">
                  Founder.
                </span>
              </h2>

              <p className="mt-7 max-w-2xl text-base leading-relaxed text-white/65 md:text-lg">
                Former college quarterback turned quarterback coach,
                trainer, mentor, DMV Attack 7v7 co-founder, and
                DMV Attack Foundation founder.
              </p>

              <div className="mt-9 grid gap-x-8 gap-y-4 text-sm text-white/55 md:grid-cols-2">

                <div className="border-b border-white/10 pb-3">
                  Former Fairmont State University Quarterback
                </div>

                <div className="border-b border-white/10 pb-3">
                  NCAA Passing Efficiency Leader
                </div>

                <div className="border-b border-white/10 pb-3">
                  Elite 11 Regional Quarterback
                </div>

                <div className="border-b border-white/10 pb-3">
                  Loudoun County Athletic Hall of Fame
                </div>

                <div className="border-b border-white/10 pb-3">
                  High School Quarterback Coach
                </div>

                <div className="border-b border-white/10 pb-3">
                  DMV Attack 7v7 Co-Founder
                </div>

                <div className="border-b border-white/10 pb-3">
                  DMV Attack Foundation Founder
                </div>

              </div>

              <div className="mt-10">

                <div className="mb-5 flex items-center justify-between">

                  <div>
                    <p className="text-[10px] font-black tracking-[0.3em] text-white/30">
                      CAREER // DATA
                    </p>

                    <p className="mt-2 text-xs font-bold tracking-wider text-white/50">
                      FAIRMONT STATE UNIVERSITY
                    </p>
                  </div>

                  <div className="hidden items-center gap-2 sm:flex">
                    <span className="h-2 w-2 rounded-full bg-white/50" />

                    <p className="text-[9px] tracking-[0.2em] text-white/25">
                      COLLEGE CAREER
                    </p>
                  </div>

                </div>

                <div className="grid grid-cols-2 gap-3 md:grid-cols-4">

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <p className="text-[9px] font-black tracking-[0.25em] text-white/25">
                      01
                    </p>

                    <p className="mt-3 text-3xl font-black md:text-4xl">
                      55
                    </p>

                    <div className="mt-4 h-[2px] w-8 bg-white/40" />

                    <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-white/40">
                      Total TDs
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <p className="text-[9px] font-black tracking-[0.25em] text-white/25">
                      02
                    </p>

                    <p className="mt-3 text-3xl font-black md:text-4xl">
                      178.3
                    </p>

                    <div className="mt-4 h-[2px] w-8 bg-white/40" />

                    <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-white/40">
                      Efficiency
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <p className="text-[9px] font-black tracking-[0.25em] text-white/25">
                      03
                    </p>

                    <p className="mt-3 text-3xl font-black md:text-4xl">
                      5,683
                    </p>

                    <div className="mt-4 h-[2px] w-8 bg-white/40" />

                    <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-white/40">
                      Pass Yards
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
                    <p className="text-[9px] font-black tracking-[0.25em] text-white/25">
                      04
                    </p>

                    <p className="mt-3 text-3xl font-black md:text-4xl">
                      #1
                    </p>

                    <div className="mt-4 h-[2px] w-8 bg-white/40" />

                    <p className="mt-3 text-[10px] font-bold uppercase tracking-widest text-white/40">
                      NCAA Efficiency
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>
        </section>

        {/* DMV ATTACK */}
        <section
          id="attack"
          className="px-6 py-10 md:px-8 md:py-14"
        >
          <div className="mx-auto max-w-7xl rounded-[32px] border border-white/10 bg-white/[0.03] p-8 md:p-12">

            <div className="mb-10 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">

              <div>
                <p className="text-[10px] font-black tracking-[0.35em] text-white/35">
                  DMV ATTACK // 7V7
                </p>

                <h2 className="mt-4 max-w-4xl text-4xl font-black leading-[0.95] tracking-[-0.03em] md:text-6xl">
                  Development.
                  <br />
                  Competition.
                  <br />
                  <span className="text-white/35">
                    Opportunity.
                  </span>
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-relaxed text-white/45">
                Competitive football built around athlete development,
                relationships, exposure, and learning how to compete.
              </p>

            </div>

            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <div className="overflow-hidden rounded-[28px] border border-white/10">
                  <Image
                    src="/Tae_DMVAttack.jpeg"
                    alt="DMV Attack development"
                    width={724}
                    height={1086}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-auto w-full transition duration-500 hover:scale-[1.01]"
                  />
                </div>

                <div className="mt-4">
                  <p className="text-[9px] font-black tracking-[0.28em] text-white/30">
                    DEVELOPMENT // 01
                  </p>

                  <p className="mt-2 text-xl font-black">
                    Develop Your Game.
                  </p>
                </div>
              </div>

              <div>
                <div className="overflow-hidden rounded-[28px] border border-white/10">
                  <Image
                    src="/Tae_DMVAttack2.jpeg"
                    alt="DMV Attack competition"
                    width={724}
                    height={1086}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-auto w-full transition duration-500 hover:scale-[1.01]"
                  />
                </div>

                <div className="mt-4">
                  <p className="text-[9px] font-black tracking-[0.28em] text-white/30">
                    COMPETITION // 02
                  </p>

                  <p className="mt-2 text-xl font-black">
                    Attack the Opportunity.
                  </p>
                </div>
              </div>

            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">

              <div className="overflow-hidden rounded-[28px] border border-white/10">
                <Image
                  src="/TaeCoach7v7.jpeg"
                  alt="Coach Tae coaching DMV Attack"
                  width={724}
                  height={1086}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full"
                />
              </div>

              <div className="overflow-hidden rounded-[28px] border border-white/10">
                <Image
                  src="/2024dmvattack_trophy.jpeg"
                  alt="DMV Attack championship trophy"
                  width={1086}
                  height={724}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full"
                />
              </div>

            </div>

          </div>
        </section>

        {/* FOUNDATION + APPAREL */}
        <section className="px-6 py-10 md:px-8 md:py-14">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">

            {/* FOUNDATION */}
            <div
              id="foundation"
              className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-8 md:p-12"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-[250px] w-[250px] rounded-full bg-white/[0.04] blur-[90px]" />

              <p className="relative text-[10px] font-black tracking-[0.35em] text-white/35">
                FOUNDATION // COMMUNITY
              </p>

              <div className="relative mt-8 flex justify-center">
                <Image
                  src="/DMVAttackLogo1.jpeg"
                  alt="DMV Attack Foundation"
                  width={886}
                  height={886}
                  sizes="(max-width: 1024px) 75vw, 320px"
                  className="h-auto w-full max-w-[320px] rounded-3xl"
                />
              </div>

              <div className="relative mt-9">

                <h2 className="text-4xl font-black leading-[0.95] md:text-5xl">
                  DMV Attack
                  <br />
                  Foundation
                </h2>

                <p className="mt-6 text-base leading-relaxed text-white/60 md:text-lg">
                  Supporting youth athletes through mentorship,
                  development, community initiatives, resources,
                  and opportunities beyond football.
                </p>

                <div className="mt-8 border-t border-white/10 pt-6">

                  <p className="text-[9px] uppercase tracking-[0.25em] text-white/30">
                    Founder
                  </p>

                  <p className="mt-2 text-2xl font-black">
                    Coach Tae
                  </p>

                </div>

              </div>

            </div>

            {/* APPAREL */}
            <div
              id="apparel"
              className="rounded-[32px] border border-white/10 bg-white/[0.03] p-8 md:p-12"
            >

              <p className="text-[10px] font-black tracking-[0.35em] text-white/35">
                APPAREL // DMV ATTACK
              </p>

              <h2 className="mt-4 text-4xl font-black md:text-5xl">
                Shop the Brand.
              </h2>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">

                <Image
                  src="/DMVAttackApparel.jpeg"
                  alt="DMV Attack apparel"
                  width={842}
                  height={934}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full rounded-3xl"
                />

                <Image
                  src="/DMVAttackApparel2.jpeg"
                  alt="DMV Attack apparel"
                  width={789}
                  height={995}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full rounded-3xl"
                />

              </div>

              <a
                href={SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block rounded-full bg-white px-8 py-4 font-bold text-black transition hover:scale-[1.02]"
              >
                Shop DMV Attack →
                <span className="sr-only"> (opens in a new tab)</span>
              </a>

            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section className="px-6 py-14 md:px-8 md:py-20">
          <div className="mx-auto max-w-7xl">

            <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] p-9 text-center md:p-16">

              <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[550px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.03] blur-[100px]" />

              <div className="relative">

                <p className="text-[10px] font-black tracking-[0.35em] text-white/35">
                  BOOK // COACH TAE
                </p>

                <h2 className="mt-5 text-4xl font-black md:text-6xl">
                  Ready to Get Better?
                </h2>

                <p className="mx-auto mt-6 max-w-xl leading-relaxed text-white/55">
                  Choose your training program and book an available session directly online.
                </p>

                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

                  <a
                    href={INDIVIDUAL_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-white px-8 py-4 font-bold text-black transition hover:scale-[1.02]"
                  >
                    Book Private →
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>

                  <a
                    href={GROUP_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/20 px-8 py-4 font-bold text-white transition hover:bg-white hover:text-black"
                  >
                    Book High School Boys →
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>

                </div>

              </div>

            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-white/10 px-6 py-10 md:px-8">

          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 text-center md:flex-row md:items-center md:text-left">

            <div>
              <p className="font-black tracking-[0.18em]">
                COACH TAE
              </p>

              <p className="mt-2 text-[10px] tracking-[0.28em] text-white/25">
                TRAIN // DEVELOP // COMPETE
              </p>
            </div>

            <p className="text-xs text-white/25">
              © 2026 Coach Tae. All Rights Reserved.
            </p>

          </div>

        </footer>

      </main>
    </>
  );
}
