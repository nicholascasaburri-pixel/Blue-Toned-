"use client";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function AppPreview() {
  const kpis = [{label:"A/R", value:"$37,810"},{label:"Patients Today", value:"12"},{label:"Collection Ratio", value:"96.2%"}];
  const items = [
    { t: "8:30 AM", name: "John Carter", badge: "Checked In" },
    { t: "9:15 AM", name: "Emily Chen", badge: "Confirmed" },
    { t: "10:00 AM", name: "Marcus Hill", badge: "Scheduled" },
  ];
  return (
    <Card className="rounded-3xl">
      <CardHeader className="pb-3"><CardTitle className="text-sm">Overview Snapshot</CardTitle></CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-3">
          {kpis.map(k=>(
            <div key={k.label} className="rounded-2xl tile p-3">
              <div className="text-xs text-muted">{k.label}</div>
              <div className="text-lg font-semibold text-brand">{k.value}</div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl tile p-3">
          <div className="text-xs text-muted mb-2">Today’s Schedule</div>
          <div className="space-y-2">
            {items.map(it=>(
              <div key={it.t} className="flex items-center justify-between text-sm">
                <div className="text-muted w-24">{it.t}</div>
                <div className="font-medium">{it.name}</div>
                <Badge className="rounded-full">{it.badge}</Badge>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function Hero() {
  return (
    <section className="relative isolate">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h1 initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} transition={{duration:0.35}} className="text-4xl lg:text-6xl font-semibold tracking-tight text-brand">
            A sleek, modern OS for dental practices
          </motion.h1>
          <p className="mt-4 text-muted text-lg">
            One place for scheduling, patient management, imaging, reports, and billing—fast, secure, and beautiful.
          </p>
          <div className="mt-6 flex gap-3">
            <Button className="rounded-2xl">Start free trial</Button>
            <Button variant="outline" className="rounded-2xl">Watch overview</Button>
          </div>
        </div>
        <motion.div initial={{opacity:0,scale:0.98}} animate={{opacity:1,scale:1}} transition={{duration:0.4}} className="relative">
          <div className="absolute inset-0 -z-10 blur-2xl" style={{backgroundImage:'radial-gradient(60% 60% at 50% 40%, rgba(37,99,235,0.18), transparent), radial-gradient(40% 40% at 30% 70%, rgba(34,211,238,0.18), transparent)'}} />
          <AppPreview/>
        </motion.div>
      </div>
    </section>
  );
}

export function Features() {
  const feats = [
    { title: "Schedule", desc: "Drag-and-drop calendar with SMS confirmations and check-in." },
    { title: "Patient Profiles", desc: "Demographics, insurance, consents, and clinical snapshot." },
    { title: "Imaging", desc: "CBCT/PA/BW viewer with capture, annotate, export." },
    { title: "Reports", desc: "Production vs collections, AR aging, claims, recall due." },
    { title: "Billing", desc: "Card-on-file, copays, insurance estimates, and claims." },
    { title: "Admin & Security", desc: "2FA, HIPAA mode, audit logging, role-based access." },
  ];
  return (
    <section id="features">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-6">
        {feats.map(f => (
          <Card key={f.title} className="rounded-3xl">
            <CardHeader className="pb-2"><CardTitle className="text-base">{f.title}</CardTitle></CardHeader>
            <CardContent><p className="text-sm text-muted">{f.desc}</p></CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function PromoBanner() {
  return (
    <section>
      <div className="max-w-7xl mx-auto px-6">
        <div className="tile rounded-2xl px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="text-sm md:text-base">
            Fall promo: <span className="font-semibold text-brand">20% off</span> imaging module add-on — limited time.
          </div>
          <a href="/promos" className="font-medium text-brand underline underline-offset-4">View promos →</a>
        </div>
      </div>
    </section>
  );
}

export function BusinessHub() {
  const tiles = [
    { title: "Navigate Business Services", desc: "Credentialing, compliance, revenue cycle & more.", href: "/navigate", cta: "Explore services" },
    { title: "Need Supplies?", desc: "Fast ordering for disposables and clinical essentials.", href: "/supplies", cta: "Shop supplies" },
    { title: "Current Promotions", desc: "Monthly deals on software, imaging, and training.", href: "/promos", cta: "See promos" }
  ];
  return (
    <section id="hub">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-2xl font-semibold text-brand mb-6">Business Hub</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {tiles.map(t => (
            <div key={t.title} className="rounded-2xl bg-white shadow-sm border border-blue-100 p-6">
              <div className="text-lg font-semibold text-brand">{t.title}</div>
              <p className="text-sm text-muted mt-1">{t.desc}</p>
              <a href={t.href} className="inline-flex items-center mt-4 font-medium text-brand underline underline-offset-4">
                {t.cta} →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PreviewTabs(){ 
  return (
    <section id="preview">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <AppPreview/>
      </div>
    </section>
  );
}

export function Pricing() {
  const tiers = [
    { name: "Starter", price: "$199/mo", points: ["Single location","Scheduling","Patient profiles"] },
    { name: "Growth", price: "$399/mo", points: ["Everything in Starter","Imaging module","Advanced reports"] },
    { name: "Enterprise", price: "Contact us", points: ["SSO, audit API","Custom roles","Premium support"] },
  ];
  return (
    <section id="pricing">
      <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-3 gap-6">
        {tiers.map(t => (
          <Card key={t.name} className="rounded-3xl">
            <CardHeader className="pb-2"><CardTitle className="text-base">{t.name}</CardTitle></CardHeader>
            <CardContent>
              <div className="text-3xl font-semibold text-brand">{t.price}</div>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {t.points.map(p => <li key={p}>• {p}</li>)}
              </ul>
              <Button className="w-full mt-6 rounded-xl">Choose {t.name}</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export function Security() {
  return (
    <section id="security">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <Card className="rounded-3xl">
          <CardHeader className="pb-2"><CardTitle className="text-base">Security that earns trust</CardTitle></CardHeader>
          <CardContent className="text-sm text-muted space-y-2">
            <p>Role-based access, 2FA, audit trails, encryption in transit/at rest, HIPAA-minded controls.</p>
            <p>SSO and SCIM available on Enterprise.</p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
