import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Schedule prepaid group training", robots: { index: false, follow: false }, referrer: "no-referrer" };
const paymentLink = "plink_1UXaSaQGpLTTSzQv78WRAXsy";
const groups = ["High School Boys", "Elementary & Middle School", "Girls Flag Football"];
const purchaseUrl = "https://buy.stripe.com/cNibJ3dmM8hOdrUdhu6AM00";

async function getPurchase(id: string) {
  if (!/^cs_live_[A-Za-z0-9_]+$/.test(id) || !process.env.STRIPE_SECRET_KEY) return null;
  try {
    const res = await fetch("https://api.stripe.com/v1/checkout/sessions/" + encodeURIComponent(id), { headers: { Authorization: "Bearer " + process.env.STRIPE_SECRET_KEY }, cache: "no-store" });
    if (!res.ok) return null;
    const s = await res.json();
    if (s.payment_link !== paymentLink || s.payment_status !== "paid" || s.status !== "complete" || s.currency !== "usd" || s.amount_total !== 15000 || !s.customer_details?.email) return null;
    return { email: String(s.customer_details.email) };
  } catch { return null; }
}

function validDate(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const d = new Date(date + "T12:00:00Z");
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0,10) === date && date >= today && d.getUTCDay() === 0;
}

async function submit(form: FormData) {
  "use server";
  const id = String(form.get("session_id") || "");
  const purchase = await getPurchase(id);
  const back = "/group-package?session_id=" + encodeURIComponent(id);
  if (!purchase) redirect("/group-package?error=payment");
  const athlete = String(form.get("athlete") || "").trim();
  const group = String(form.get("group") || "");
  const dates = [1,2,3].map(n => String(form.get("date"+n) || ""));
  if (!athlete || athlete.length > 100 || !groups.includes(group) || new Set(dates).size !== 3 || !dates.every(validDate)) redirect(back + "&error=details");
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) redirect(back + "&error=delivery");
  let sent = false;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: "Bearer " + process.env.RESEND_API_KEY, "Content-Type": "application/json", "Idempotency-Key": "qb-package-" + id },
      body: JSON.stringify({ from: process.env.EMAIL_FROM, to: ["taenextlevelqbs@gmail.com"], reply_to: purchase.email, subject: "Paid group package — scheduling request", text: ["Stripe payment verified: $150 USD", "Checkout reference: " + id, "Parent email: " + purchase.email, "Athlete: " + athlete, "Group: " + group, "Requested dates: " + dates.join(", "), "Please check capacity, prior requests and confirm directly with parent. This is not a confirmed reservation."].join("\n") })
    });
    sent = response.ok;
  } catch {}
  if (!sent) redirect(back + "&error=delivery");
  redirect("/group-package?submitted=1");
}

export default async function GroupPackage({searchParams}: {searchParams: Promise<{session_id?: string; error?: string; submitted?: string}>}) {
  const params = await searchParams;
  const id = typeof params.session_id === "string" ? params.session_id : "";
  const purchase = id ? await getPurchase(id) : null;
  const field = "mt-2 w-full rounded-xl border border-white/20 bg-black px-4 py-3 text-white";
  return <main className="min-h-screen bg-black px-6 py-12 text-white"><div className="mx-auto max-w-2xl rounded-[32px] border border-white/15 bg-white/[0.04] p-6 md:p-10">
    <a href="/#training" className="text-sm font-bold text-white/70">← Coach Tae QB Development</a>
    <p className="mt-8 text-xs font-black tracking-[0.25em] text-white/50">PREPAID GROUP TRAINING</p>
    <h1 className="mt-3 text-4xl font-black">Schedule your three sessions.</h1>
    <p className="mt-4 text-white/70">One package. Three Sunday sessions. No additional payment. Choose your athlete’s group and three preferred dates. Coach Tae will confirm availability by email.</p>
<div className="mt-6 rounded-2xl border border-white/15 bg-black/20 p-5"><p className="text-xs font-bold uppercase tracking-widest text-white/50">Training location</p><p className="mt-2 font-bold">Hal &amp; Berni Hanson Regional Park</p><p className="mt-1 text-sm text-white/70">22831 Hanson Park Drive, Aldie, VA 20105</p><a href="https://maps.apple/p/a4VjN~hA47TU-_" target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-bold underline">Get directions →</a></div>
    <p className="mt-4 text-sm text-white/70">Sunday group times: High School Boys — 11:00 AM; Girls Flag Football — 12:00 PM; Elementary &amp; Middle School Boys — 1:00 PM. All times Eastern.</p>
    {params.submitted === "1" ? <div className="mt-8 rounded-xl border border-white/20 p-5"><h2 className="text-xl font-bold">Request sent.</h2><p className="mt-2 text-white/70">Your dates are requests, not confirmed reservations. Please wait for Coach Tae to confirm them.</p></div> : purchase ? <form action={submit} className="mt-8 grid gap-5">
      <input type="hidden" name="session_id" value={id}/>
      <p className="text-sm font-bold">Payment verified • $150 • 3 sessions</p>
      {params.error && <p role="alert" className="rounded-xl border border-red-400/50 p-3 text-sm">{params.error === "details" ? "Enter an athlete name and three different upcoming Sundays." : "We could not send your request. Please contact Coach Tae using the email below; do not pay again."}</p>}
      <label className="text-sm font-bold">Athlete name<input name="athlete" required maxLength={100} className={field}/></label>
      <label className="text-sm font-bold">Training group<select name="group" required className={field}><option value="">Choose a group</option>{groups.map(g=><option key={g} value={g}>{g} — {g === "High School Boys" ? "11:00 AM" : g === "Girls Flag Football" ? "12:00 PM" : "1:00 PM"} ET</option>)}</select></label>
      {[1,2,3].map(n=><label key={n} className="text-sm font-bold">Preferred Sunday {n}<input type="date" name={"date"+n} required className={field}/></label>)}
      <button type="submit" className="rounded-full bg-white px-6 py-4 font-bold text-black">Request three sessions →</button>
      <p className="text-xs text-white/55">Requests are reviewed against your package and group capacity before confirmation. Please submit only once per package.</p>
    </form> : <div className="mt-8"><p className="text-white/70">{id || params.error ? "We could not verify your payment yet. If you already paid, contact Coach Tae; do not purchase again." : "After purchasing the package, Stripe will direct you here to schedule. Already purchased? Contact Coach Tae with your receipt."}</p>{!id && !params.error && <a href={purchaseUrl} className="mt-5 inline-block rounded-full bg-white px-6 py-3 font-bold text-black">Purchase 3 sessions • $150</a>}</div>}
    <a href="mailto:taenextlevelqbs@gmail.com" className="mt-8 block text-sm underline text-white/70">Contact Coach Tae</a>
  </div></main>;
}
