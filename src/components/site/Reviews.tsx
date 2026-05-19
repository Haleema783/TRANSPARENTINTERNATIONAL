import { useState, type FormEvent } from "react";
import { Star, Quote, PenLine, X, CheckCircle2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { z } from "zod";

type Review = {
  name: string;
  rating: number;
  text: string;
  date: string;
  role?: string;
};

const seedReviews: Review[] = [
  { name: "Dr. Ahmed R.", role: "Facility Director, Shifa International", rating: 5, text: "Transparent International delivered our hospital water system on time and within budget. Their team is highly professional and responsive.", date: "Mar 2025" },
  { name: "Sarah K.", role: "Homeowner, DHA Islamabad", rating: 5, text: "From water detection to motor installation, every step was clearly explained. We've had zero issues for over two years.", date: "Jan 2025" },
  { name: "M. Tariq", role: "Project Manager, Bahria Town", rating: 5, text: "We've worked with many contractors, but the quality and reliability here is unmatched. Highly recommended for large projects.", date: "Nov 2024" },
  { name: "Eng. Bilal A.", role: "COMSATS University", rating: 5, text: "Excellent depth boring expertise. They handled our 800ft requirement with ease and complete transparency.", date: "Sep 2024" },
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(60),
  rating: z.number().int().min(1, "Please select a rating").max(5),
  text: z.string().trim().min(10, "Review must be at least 10 characters").max(800),
});

function Stars({
  value,
  onChange,
  size = "size-5",
  interactive = false,
}: {
  value: number;
  onChange?: (n: number) => void;
  size?: string;
  interactive?: boolean;
}) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1" role={interactive ? "radiogroup" : undefined} aria-label="Star rating">
      {[1, 2, 3, 4, 5].map((n) => {
        const filled = (hover || value) >= n;
        const Btn = interactive ? "button" : "span";
        return (
          <Btn
            key={n}
            type={interactive ? "button" : undefined}
            onClick={interactive ? () => onChange?.(n) : undefined}
            onMouseEnter={interactive ? () => setHover(n) : undefined}
            onMouseLeave={interactive ? () => setHover(0) : undefined}
            aria-label={interactive ? `${n} star${n > 1 ? "s" : ""}` : undefined}
            className={`${interactive ? "cursor-pointer transition-transform hover:scale-110 focus:outline-none" : ""}`}
          >
            <Star
              className={`${size} ${filled ? "fill-primary text-primary" : "text-muted-foreground/40"} transition-colors`}
            />
          </Btn>
        );
      })}
    </div>
  );
}

export function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>(seedReviews);
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const result = schema.safeParse({ name, rating, text });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Invalid input");
      return;
    }
    const now = new Date();
    const review: Review = {
      name: result.data.name,
      rating: result.data.rating,
      text: result.data.text,
      date: now.toLocaleString("en-US", { month: "short", year: "numeric" }),
    };
    setReviews((r) => [review, ...r]);
    setSubmitted(true);
    setError(null);
    setName("");
    setRating(0);
    setText("");
    setTimeout(() => {
      setSubmitted(false);
      setOpen(false);
    }, 2400);
  }

  return (
    <section className="py-24 lg:py-32 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-primary">Testimonials</span>
            <h2 className="mt-3 font-display font-bold text-4xl lg:text-5xl text-brand text-balance">
              What our clients say
            </h2>
            <p className="mt-4 text-muted-foreground">
              Real feedback from homeowners, hospitals and engineering teams we've served.
            </p>
            <div className="mt-8">
              <Button
                size="lg"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="review-form-panel"
                className="gap-2"
              >
                {open ? <X className="size-4" /> : <PenLine className="size-4" />}
                {open ? "Close Review Form" : "Write a Review"}
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Smooth expand/collapse form */}
        <div
          id="review-form-panel"
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
            open ? "grid-rows-[1fr] opacity-100 mt-10" : "grid-rows-[0fr] opacity-0 mt-0"
          }`}
        >
          <div className="overflow-hidden">
            <div
              className={`max-w-2xl mx-auto bg-card border border-border rounded-2xl shadow-elevated p-6 lg:p-8 transition-transform duration-500 ${
                open ? "translate-y-0" : "-translate-y-3"
              }`}
            >
              {submitted ? (
                <div className="flex flex-col items-center text-center py-6 animate-in fade-in zoom-in-95 duration-500">
                  <div className="size-14 rounded-full bg-accent grid place-items-center">
                    <CheckCircle2 className="size-8 text-primary" />
                  </div>
                  <h3 className="mt-4 font-display font-bold text-xl text-brand">
                    Thank you! Your review has been submitted.
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">We appreciate your feedback.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="text-sm font-semibold text-foreground" htmlFor="rev-name">
                      Your Name
                    </label>
                    <Input
                      id="rev-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ali Khan"
                      maxLength={60}
                      className="mt-2"
                    />
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-foreground">Your Rating</span>
                    <div className="mt-2">
                      <Stars value={rating} onChange={setRating} interactive size="size-7" />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-foreground" htmlFor="rev-text">
                      Your Review
                    </label>
                    <Textarea
                      id="rev-text"
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Share your experience with our services..."
                      maxLength={800}
                      rows={5}
                      className="mt-2 resize-none"
                    />
                  </div>
                  {error && (
                    <p className="text-sm font-medium text-destructive animate-in fade-in">{error}</p>
                  )}
                  <Button type="submit" size="lg" className="w-full">
                    Submit Review
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {reviews.map((r, i) => (
            <Reveal key={`${r.name}-${i}`} delay={Math.min(i, 4) * 80}>
              <article className="bg-card rounded-2xl p-8 shadow-card hover:shadow-elevated hover:-translate-y-1 transition-all border border-border relative">
                <Quote className="absolute top-6 right-6 size-10 text-accent" aria-hidden />
                <Stars value={r.rating} size="size-4" />
                <p className="mt-4 text-foreground/90 leading-relaxed">"{r.text}"</p>
                <div className="mt-6 pt-6 border-t border-border flex items-end justify-between gap-4">
                  <div>
                    <div className="font-display font-semibold text-foreground">{r.name}</div>
                    {r.role && <div className="text-sm text-muted-foreground">{r.role}</div>}
                  </div>
                  {r.date && (
                    <div className="text-xs text-muted-foreground whitespace-nowrap">{r.date}</div>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
