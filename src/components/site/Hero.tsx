import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import drilling from "@/assets/hero-drilling.webp";
import bore from "@/assets/hero-bore.webp";
import pipes from "@/assets/hero-pipes.webp";

const slides = [
  { img: drilling, alt: "Industrial drilling rig in operation" },
  { img: bore, alt: "Tube well bore work in progress" },
  { img: pipes, alt: "High quality water pipes installation" },
];

export function Hero() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 5500);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden">
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            i === active ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={i !== active}
        >
          <img
            src={s.img}
            alt={s.alt}
            width={1920}
            height={1080}
            loading={i === 0 ? "eager" : "lazy"}
            decoding={i === 0 ? "sync" : "async"}
            fetchPriority={i === 0 ? "high" : "low"}
            className={`size-full object-cover ${i === active ? "animate-[kenburns_8s_ease-out_forwards]" : ""}`}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/55 to-[oklch(0.18_0.05_250/0.7)]" />
        </div>
      ))}

      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 lg:px-10 flex flex-col justify-center">
        <div className="max-w-3xl text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/20 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] animate-[fade-in_0.8s_ease-out]">
            <span className="size-1.5 rounded-full bg-teal animate-pulse" />
            Trusted Since 2005
          </span>
          <h1 className="mt-6 font-display font-bold text-4xl sm:text-5xl lg:text-7xl leading-[1.05] text-balance animate-[fade-up_0.8s_ease-out]">
            Professional Tube Well Boring
            <span className="block bg-gradient-to-r from-primary to-teal bg-clip-text text-transparent">
              From 400 to 1000 Feet
            </span>
          </h1>
          <p className="mt-6 text-lg lg:text-xl text-white/85 max-w-2xl text-balance animate-[fade-up_1s_ease-out]">
            20+ years of trusted experience delivering reliable water solutions to homes,
            businesses and leading hospitals across the country.
          </p>
          <div className="mt-9 flex flex-wrap gap-3 animate-[fade-up_1.2s_ease-out]">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold shadow-elevated hover:-translate-y-0.5 hover:bg-primary/90 transition-all"
            >
              Request a Free Quote <ArrowRight className="size-4" />
            </a>
            <a
              href="tel:+923185268422"
              aria-label="Call Transparent International at 0318 5268422"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white/40 text-white px-7 py-3.5 text-sm font-semibold backdrop-blur-sm hover:bg-white hover:text-brand transition-all"
            >
              <Phone className="size-4" /> Call Now: 0318 5268422
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? "w-10 bg-primary" : "w-5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
