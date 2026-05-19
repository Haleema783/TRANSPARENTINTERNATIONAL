import {
  Drill, Search, Wrench, GitBranch, Cog, Award, Users, Hospital,
  Shield, Zap, Clock, CheckCircle2, Star, Mail, Phone, MapPin,
  MessageCircle, Building2, Home, Quote
} from "lucide-react";
import { Reveal, Counter } from "./Reveal";
import motorImg from "@/assets/product-motor.webp";
import pipesImg from "@/assets/product-pipes.webp";
import casingImg from "@/assets/product-casing.webp";
import workShifa from "@/assets/work-shifa.webp";
import workMarriott from "@/assets/work-marriott.webp";
import workNust from "@/assets/work-nust.webp";
import workBahria from "@/assets/work-bahria.webp";
import workWapda from "@/assets/work-wapda.webp";
import workPec from "@/assets/work-pec.webp";

/* ---------------- STATS ---------------- */
export function Stats() {
  const items = [
    { icon: Award, val: 20, suffix: "+", label: "Years of Experience" },
    { icon: CheckCircle2, val: 500, suffix: "+", label: "Projects Completed" },
    { icon: Hospital, val: 50, suffix: "+", label: "Trusted Organizations" },
    { icon: Users, val: 1200, suffix: "+", label: "Happy Clients" },
  ];
  return (
    <section className="bg-accent py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 100}>
            <div className="bg-card rounded-2xl p-6 lg:p-8 text-center shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all">
              <div className="size-14 mx-auto rounded-2xl bg-gradient-accent grid place-items-center shadow-soft">
                <it.icon className="size-7 text-primary-foreground" />
              </div>
              <div className="mt-5 font-display font-bold text-4xl lg:text-5xl text-brand">
                <Counter to={it.val} suffix={it.suffix} />
              </div>
              <div className="mt-2 text-sm text-muted-foreground font-medium">{it.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- SERVICES ---------------- */
export function Services() {
  const list = [
    { icon: Drill, title: "Tube Well Boring", desc: "Professional drilling from 400 to 1000 feet with modern rigs and certified operators." },
    { icon: Search, title: "Water Detection", desc: "Scientific surveys to locate the most reliable water sources before drilling begins." },
    { icon: Wrench, title: "Bore Repair", desc: "Inspection, cleaning and full restoration of underperforming or damaged tube wells." },
    { icon: GitBranch, title: "Pipe Installation", desc: "Premium-grade pipes engineered for long lifespan and uninterrupted water flow." },
    { icon: Cog, title: "Motor Installation", desc: "Submersible and surface motor setup with full electrical and load testing." },
    { icon: Shield, title: "Maintenance Contracts", desc: "Scheduled servicing programs to keep your water system performing year-round." },
  ];
  return (
    <section id="services" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Our Services</span>
            <h2 className="mt-3 font-display font-bold text-4xl lg:text-5xl text-brand text-balance">
              Complete water solutions, end to end
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              From the first survey to the last connection, our specialists handle every stage with precision.
            </p>
          </div>
        </Reveal>
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((s, i) => (
            <Reveal key={s.title} delay={i * 80}>
              <div className="group relative bg-card rounded-2xl p-8 border border-border shadow-card hover:shadow-elevated hover:-translate-y-1.5 hover:border-primary/30 transition-all duration-300 h-full">
                <div className="size-14 rounded-xl bg-accent group-hover:bg-gradient-accent grid place-items-center transition-all">
                  <s.icon className="size-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <h3 className="mt-6 font-display font-semibold text-xl text-foreground">{s.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{s.desc}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all">
                  Learn more →
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- CLIENTS (Marquee) ---------------- */
export function Clients() {
  const clients = [
    "Pakistan Engineering Council",
    "WAPDA Staff College",
    "Bahria Town",
    "Shifa International Hospital",
    "Hashoo Group",
    "Marriott Hotels",
    "NUST University",
    "Pak Army Housing",
    "DHA Islamabad",
    "COMSATS University",
  ];
  // Duplicate for seamless loop
  const loop = [...clients, ...clients];
  return (
    <section id="clients" className="py-20 bg-background border-y border-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Our Clients</span>
            <h2 className="mt-3 font-display font-bold text-3xl lg:text-4xl text-brand">
              Trusted by Leading Organizations
            </h2>
            <p className="mt-3 text-muted-foreground">
              Two decades of service to public institutions, hospitals and hospitality leaders across Pakistan.
            </p>
          </div>
        </Reveal>
      </div>
      <div
        className="mt-12 relative w-full overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="flex w-max animate-marquee">
          {loop.map((name, i) => (
            <div key={i} className="flex items-center gap-10 px-8 whitespace-nowrap">
              <span className="font-display font-semibold text-xl lg:text-2xl text-brand tracking-tight">
                {name}
              </span>
              <span className="size-2 rounded-full bg-primary/50 shrink-0" aria-hidden />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


/* ---------------- PORTFOLIO ---------------- */
export function Portfolio() {
  const works = [
    { img: workShifa, cat: "Hospital", title: "Shifa International Hospital", icon: Hospital, location: "H-8, Islamabad", alt: "Shifa International Hospital Islamabad project work — tube well boring & water supply" },
    { img: workPec, cat: "Institution", title: "Pakistan Engineering Council", icon: Building2, location: "Ataturk Ave, Islamabad", alt: "Pakistan Engineering Council office building water infrastructure project Islamabad" },
    { img: workBahria, cat: "Residential", title: "Bahria Town Villa Bore", icon: Home, location: "Phase 7, Rawalpindi", alt: "Bahria Town Rawalpindi residential villa tube well boring project" },
    { img: workMarriott, cat: "Hospitality", title: "Marriott Hotel Water System", icon: Building2, location: "Islamabad", alt: "Marriott Hotel Pakistan engineering and water system service project" },
    { img: workNust, cat: "Education", title: "NUST Campus Tube Well", icon: Hospital, location: "H-12, Islamabad", alt: "NUST University infrastructure and tube well work Islamabad" },
    { img: workWapda, cat: "Institution", title: "WAPDA Staff College", icon: Building2, location: "Islamabad", alt: "WAPDA Staff College institutional building water and bore project" },
  ];
  return (
    <section id="work" className="py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Recent Work</span>
              <h2 className="mt-3 font-display font-bold text-4xl lg:text-5xl text-brand text-balance">
                Projects across Islamabad & Rawalpindi
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md">
              We primarily serve Islamabad, Rawalpindi and surrounding areas — delivering reliable water solutions for hospitals, institutions and homes.
            </p>
          </div>
        </Reveal>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {works.map((w, i) => (
            <Reveal key={i} delay={i * 70}>
              <div className="group relative aspect-[4/5] rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all bg-accent">
                <img
                  src={w.img}
                  alt={w.alt}
                  width={768}
                  height={960}
                  loading={i < 3 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={i < 3 ? "high" : "low"}
                  className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/40 to-transparent opacity-90" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white translate-y-2 group-hover:translate-y-0 transition-transform">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] bg-primary/90 px-2.5 py-1 rounded-full">
                    <w.icon className="size-3" /> {w.cat}
                  </span>
                  <h3 className="mt-3 font-display font-semibold text-xl">{w.title}</h3>
                  <p className="mt-1 text-xs text-white/80 flex items-center gap-1.5"><MapPin className="size-3" /> {w.location}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- WHY US ---------------- */
export function WhyUs() {
  const items = [
    { icon: Award, title: "20 Years Experience", desc: "Two decades of solving complex water challenges." },
    { icon: Users, title: "Skilled Team", desc: "Certified engineers and trained drilling operators." },
    { icon: Cog, title: "Advanced Equipment", desc: "Modern rigs capable of 1000+ ft precision boring." },
    { icon: Shield, title: "Reliable Service", desc: "Transparent pricing, clear timelines, no surprises." },
    { icon: Zap, title: "Fast Execution", desc: "Most residential projects completed in days, not weeks." },
    { icon: Clock, title: "24/7 Support", desc: "Emergency response and aftercare whenever you need us." },
  ];
  return (
    <section id="why" className="py-24 lg:py-32 bg-accent relative overflow-hidden">
      <div className="absolute -top-40 -right-40 size-[480px] rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 size-[480px] rounded-full bg-teal/10 blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Why Choose Us</span>
            <h2 className="mt-3 font-display font-bold text-4xl lg:text-5xl text-brand text-balance">
              The reasons clients keep coming back
            </h2>
          </div>
        </Reveal>
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i * 80}>
              <div className="flex gap-5 p-6 rounded-2xl bg-card/80 backdrop-blur-sm border border-white/40 hover:bg-card hover:shadow-elevated transition-all">
                <div className="shrink-0 size-12 rounded-xl bg-gradient-accent grid place-items-center shadow-soft">
                  <it.icon className="size-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-foreground">{it.title}</h3>
                  <p className="mt-1.5 text-muted-foreground text-sm leading-relaxed">{it.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TIMELINE ---------------- */
export function Timeline() {
  const events = [
    { year: "2005", title: "Founded", desc: "Transparent International begins serving local communities with reliable boring services." },
    { year: "2010", title: "Major Expansion", desc: "Investment in modern drilling rigs, water detection equipment and a larger crew." },
    { year: "2018", title: "Landmark Projects", desc: "Crossed 300 successful projects across residential and commercial segments." },
    { year: "2023", title: "Trusted by Hospitals", desc: "Became official water solutions partner for Shifa International and other healthcare leaders." },
  ];
  return (
    <section id="timeline" className="py-24 lg:py-32 bg-background">
      <div className="max-w-5xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Our Journey</span>
            <h2 className="mt-3 font-display font-bold text-4xl lg:text-5xl text-brand text-balance">
              Two decades of building trust
            </h2>
          </div>
        </Reveal>
        <div className="mt-16 relative">
          <div className="absolute left-5 lg:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/40 to-teal lg:-translate-x-1/2" />
          <div className="space-y-10">
            {events.map((e, i) => (
              <Reveal key={e.year} delay={i * 120}>
                <div className={`relative flex gap-6 lg:gap-12 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                  <div className="absolute left-5 lg:left-1/2 size-4 rounded-full bg-primary ring-4 ring-background -translate-x-[7px] lg:-translate-x-1/2 mt-2 shadow-soft" />
                  <div className="lg:w-1/2 pl-14 lg:pl-0 lg:px-12">
                    <div className="bg-card rounded-2xl p-6 border border-border shadow-card hover:shadow-elevated transition-shadow">
                      <span className="inline-block font-display font-bold text-3xl bg-gradient-accent bg-clip-text text-transparent">
                        {e.year}
                      </span>
                      <h3 className="mt-2 font-display font-semibold text-xl text-foreground">{e.title}</h3>
                      <p className="mt-2 text-muted-foreground">{e.desc}</p>
                    </div>
                  </div>
                  <div className="hidden lg:block lg:w-1/2" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- PRODUCTS ---------------- */
export function Products() {
  const items = [
    { img: pipesImg, title: "Premium PVC Pipes", desc: "ISO-certified water pipes built for high pressure and decades of use.", tag: "Pipes" },
    { img: motorImg, title: "Submersible Motors", desc: "Energy-efficient motors with reliable performance at any depth.", tag: "Motors" },
    { img: casingImg, title: "Steel Casing Pipes", desc: "Heavy-duty casing pipes for deep boring and structural integrity.", tag: "Casing" },
  ];
  return (
    <section id="products" className="py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Products</span>
            <h2 className="mt-3 font-display font-bold text-4xl lg:text-5xl text-brand text-balance">
              Quality pipes & motors we trust
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              We source and install only the equipment we'd use in our own homes.
            </p>
          </div>
        </Reveal>
        <div className="mt-16 grid md:grid-cols-3 gap-6">
          {items.map((p, i) => (
            <Reveal key={i} delay={i * 100}>
              <div className="group bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all border border-border">
                <div className="aspect-[4/3] overflow-hidden bg-accent">
                  <img src={p.img} alt={p.title} loading="lazy" className="size-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">{p.tag}</span>
                  <h3 className="mt-2 font-display font-semibold text-xl text-foreground">{p.title}</h3>
                  <p className="mt-2 text-muted-foreground text-sm">{p.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- TESTIMONIALS ---------------- */
export { Testimonials } from "./Reviews";

/* ---------------- CONTACT ---------------- */
export function Contact() {
  return (
    <section id="contact" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <Reveal>
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Get In Touch</span>
            <h2 className="mt-3 font-display font-bold text-4xl lg:text-5xl text-brand text-balance">
              Let's discuss your water project
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Free site survey and transparent quote within 24 hours. No obligations.
            </p>
            <div className="mt-10 space-y-5">
              {[
                { icon: Phone, label: "Call Us", value: "0318 5268422", href: "tel:+923185268422" },
                { icon: Mail, label: "Email", value: "Transparent_int@hotmail.com", href: "mailto:Transparent_int@hotmail.com" },
                { icon: MapPin, label: "Service Area", value: "Islamabad, Rawalpindi & surrounding areas" },
              ].map((c) => {
                const content = (
                  <>
                    <div className="size-12 rounded-xl bg-accent grid place-items-center group-hover:bg-gradient-accent transition-all">
                      <c.icon className="size-5 text-primary group-hover:text-primary-foreground transition-colors" />
                    </div>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{c.label}</div>
                      <div className="font-display font-semibold text-foreground break-all">{c.value}</div>
                    </div>
                  </>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} className="group flex items-center gap-4 hover:text-primary transition-colors">{content}</a>
                ) : (
                  <div key={c.label} className="group flex items-center gap-4">{content}</div>
                );
              })}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+923185268422"
                  className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 font-semibold shadow-soft hover:shadow-elevated hover:-translate-y-0.5 transition-all"
                >
                  <Phone className="size-4" /> Call Now: 0318 5268422
                </a>
                <a
                  href="https://wa.me/923185268422"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-teal text-white px-6 py-3 font-semibold shadow-soft hover:shadow-elevated hover:-translate-y-0.5 transition-all"
                >
                  <MessageCircle className="size-4" /> WhatsApp
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <form
              action="https://formsubmit.co/Transparent_int@hotmail.com"
              method="POST"
              className="bg-card rounded-3xl p-8 lg:p-10 shadow-elevated border border-border"
            >
              <input type="hidden" name="_subject" value="New enquiry from Transparent International website" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_template" value="table" />
              <h3 className="font-display font-bold text-2xl text-brand">Request a quote</h3>
              <p className="mt-1 text-sm text-muted-foreground">Fill the form — it goes straight to <span className="font-semibold text-foreground">Transparent_int@hotmail.com</span>.</p>
              <div className="mt-8 space-y-5">
                <Field label="Full Name" name="name" placeholder="John Doe" />
                <Field label="Email Address" type="email" name="email" placeholder="you@email.com" />
                <Field label="Phone" name="phone" placeholder="0318 5268422" />
                <div>
                  <label htmlFor="contact-service" className="block text-sm font-semibold text-foreground mb-2">Service Needed</label>
                  <select id="contact-service" name="service" className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary">
                    <option>Tube Well Boring</option>
                    <option>Water Detection</option>
                    <option>Bore Repair</option>
                    <option>Pipe Installation</option>
                    <option>Motor Installation</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-semibold text-foreground mb-2">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Tell us about your project..."
                    className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-full bg-primary text-primary-foreground py-3.5 font-semibold shadow-soft hover:shadow-elevated hover:-translate-y-0.5 transition-all"
                >
                  Send Message
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", placeholder }: { label: string; name: string; type?: string; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-foreground mb-2">{label}</label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        className="w-full rounded-xl border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
      />
    </div>
  );
}

/* ---------------- FOOTER ---------------- */
export function Footer() {
  return (
    <footer className="bg-brand text-brand-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="size-10 rounded-xl bg-gradient-accent grid place-items-center">
              <Drill className="size-5 text-primary-foreground" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display font-bold text-base">Transparent</span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-white/60">International</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-white/70 leading-relaxed">
            Trusted water solutions since 2005. Boring, detection, repair, pipes and motors — done right.
          </p>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-5">Quick Links</h4>
          <ul className="space-y-3 text-sm text-white/70">
            {["Services", "Work", "Why Us", "Journey", "Products", "Contact"].map((l) => (
              <li key={l}><a href={`#${l.toLowerCase().replace(" ", "")}`} className="hover:text-primary transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-5">Contact</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li><a href="tel:+923185268422" className="flex items-start gap-2 hover:text-primary transition-colors"><Phone className="size-4 mt-0.5 shrink-0" />0318 5268422</a></li>
            <li><a href="mailto:Transparent_int@hotmail.com" className="flex items-start gap-2 hover:text-primary transition-colors break-all"><Mail className="size-4 mt-0.5 shrink-0" />Transparent_int@hotmail.com</a></li>
            <li className="flex items-start gap-2"><MapPin className="size-4 mt-0.5 shrink-0" />Islamabad, Rawalpindi & surrounding areas</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display font-semibold mb-5">Stay Updated</h4>
          <p className="text-sm text-white/70 mb-4">Get tips, project highlights and offers.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex gap-2">
            <input
              type="email"
              name="newsletter-email"
              aria-label="Email address"
              placeholder="Email"
              className="flex-1 rounded-full bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold hover:bg-primary/90 transition-colors">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs text-white/60">
          <div>© {new Date().getFullYear()} Transparent International. All rights reserved.</div>
          <div>Website Designed & Developed by <span className="text-primary font-semibold">Haleon Studio</span></div>
        </div>
      </div>
    </footer>
  );
}
