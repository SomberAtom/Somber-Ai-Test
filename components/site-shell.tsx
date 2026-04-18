import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  Bot,
  Check,
  ChevronDown,
  Clock3,
  Cpu,
  Lock,
  Sparkles,
  Star
} from "lucide-react";
import { AnimatedSection } from "@/components/animated-section";
import { courses } from "@/data/courses";
import { testimonials } from "@/data/testimonials";

const pricingTiers = [
  {
    name: "Free",
    price: "$0",
    description: "Get started with fundamentals and sample labs.",
    featured: false,
    features: ["1 starter course", "Community access", "Weekly office hours recap"]
  },
  {
    name: "Pro",
    price: "$79",
    description: "For engineers building serious AI products.",
    featured: true,
    features: ["Full course library", "Capstone reviews", "Certificate of completion"]
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Upskill teams with guided rollout support.",
    featured: false,
    features: ["Team cohorts", "Private enablement sessions", "Admin analytics dashboard"]
  }
];

const faqs = [
  {
    question: "How long do I keep access to my courses?",
    answer: "Free plans keep access to starter content, while Pro and Enterprise plans include ongoing access to purchased curricula and future lesson updates."
  },
  {
    question: "Do you provide certifications?",
    answer: "Yes. Pro and Enterprise learners unlock role-aligned completion certificates after passing checkpoint assessments."
  },
  {
    question: "Are there prerequisites for advanced tracks?",
    answer: "Advanced tracks assume comfort with JavaScript or Python, APIs, and cloud deployment basics. Each course includes a readiness checklist."
  }
];

export function SiteShell() {
  return (
    <div className="relative overflow-x-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(64,138,113,0.16),transparent_32%),radial-gradient(circle_at_top_right,rgba(176,228,204,0.08),transparent_24%),radial-gradient(circle_at_50%_40%,rgba(40,90,72,0.2),transparent_32%)]" />

      <header className="sticky top-0 z-50 border-b border-forest/30 bg-obsidian/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3 text-sm font-semibold tracking-[0.24em] text-mint">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-forest/60 bg-forest/15 shadow-soft">
              <Cpu className="h-5 w-5" />
            </span>
            Somber AI Test
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-mint/80 md:flex">
            <Link href="#courses" className="transition hover:text-mint">
              Courses
            </Link>
            <Link href="#pricing" className="transition hover:text-mint">
              Pricing
            </Link>
            <Link href="#reviews" className="transition hover:text-mint">
              Reviews
            </Link>
            <Link
              href="#pricing"
              className="rounded-full border border-emerald/70 bg-emerald px-5 py-2.5 text-obsidian transition hover:scale-[1.02] hover:bg-mint"
            >
              Login
            </Link>
          </nav>
        </div>
      </header>

      <main>
        <AnimatedSection className="relative mx-auto grid max-w-7xl gap-12 px-6 pb-16 pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:pb-24 lg:pt-20">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-forest/70 bg-forest/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-mint/80">
              <Sparkles className="h-4 w-4 text-emerald" />
              Technical AI Training
            </div>

            <div className="space-y-6">
              <h1 className="max-w-3xl text-5xl font-bold tracking-tight text-mint sm:text-6xl lg:text-7xl">
                Master the Neural Frontier.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-mint/78 sm:text-xl">
                Technical AI training for the next generation of engineers. Learn to ship LLM systems, agentic workflows, and production-ready ML infrastructure with confidence.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                href="#pricing"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald px-6 py-3 text-sm font-semibold text-obsidian transition hover:scale-[1.02] hover:bg-mint"
              >
                Start Learning
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#courses"
                className="inline-flex items-center justify-center rounded-full border border-forest/80 bg-forest/10 px-6 py-3 text-sm font-semibold text-mint transition hover:border-emerald hover:bg-forest/20"
              >
                View Curriculum
              </Link>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: "12k+", value: "Learners enrolled" },
                { label: "94%", value: "Completion rate" },
                { label: "48 hrs", value: "To first project" }
              ].map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-forest/60 bg-forest/10 p-5 shadow-soft">
                  <div className="text-2xl font-semibold text-mint">{stat.label}</div>
                  <div className="mt-2 text-sm text-mint/70">{stat.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative min-h-[440px]">
            <div className="absolute inset-0 rounded-[2rem] border border-forest/60 bg-forest/10 shadow-soft backdrop-blur-xl" />
            <div className="absolute inset-6 rounded-[1.5rem] border border-emerald/30 bg-hero-grid bg-[size:28px_28px] [mask-image:linear-gradient(to_bottom,white,transparent)] opacity-45" />
            <div className="relative z-10 flex h-full flex-col justify-between p-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald/40 bg-emerald/10 px-3 py-1 text-xs text-mint/80">
                  <Bot className="h-4 w-4 text-emerald" />
                  Production AI Track
                </div>
                <h2 className="max-w-sm text-3xl font-semibold text-mint">
                  Learn the stack behind secure, observable, revenue-driving AI systems.
                </h2>
              </div>

              <div className="space-y-4 rounded-[1.5rem] border border-forest/70 bg-obsidian/70 p-5">
                {[
                  "System design blueprints for agents and RAG",
                  "Mentor-led implementation labs",
                  "Payment-triggered access control architecture"
                ].map((line) => (
                  <div key={line} className="flex items-center gap-3 text-sm text-mint/80">
                    <BadgeCheck className="h-4 w-4 text-emerald" />
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="mx-auto max-w-7xl px-6 py-12 lg:px-8" delay={100}>
          <div className="rounded-[2rem] border border-forest/60 bg-gradient-to-r from-forest/12 via-transparent to-forest/12 px-6 py-6 shadow-soft">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                {
                  title: "Curriculum depth",
                  icon: BookOpen,
                  body: "From prompt engineering fundamentals to orchestration, evaluation, and deployment."
                },
                {
                  title: "Mentor review",
                  icon: Star,
                  body: "Receive technical feedback on capstones designed around real production architecture."
                },
                {
                  title: "Enterprise ready",
                  icon: Lock,
                  body: "Training paths emphasize governance, access controls, and resilient backend design."
                }
              ].map((item) => (
                <div key={item.title} className="rounded-3xl border border-forest/60 bg-forest/10 p-6 transition hover:-translate-y-1 hover:border-emerald/60">
                  <item.icon className="h-6 w-6 text-emerald" />
                  <h3 className="mt-4 text-lg font-semibold text-mint">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-mint/72">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection id="courses" className="mx-auto max-w-7xl px-6 py-12 lg:px-8" delay={120}>
          <SectionHeading eyebrow="Courses" title="Specialized AI paths that map directly to technical outcomes." />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {courses.map((course) => (
              <article
                key={course.slug}
                className="group rounded-[2rem] border border-forest/70 bg-forest/10 p-6 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-emerald/70 hover:bg-forest/15"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="rounded-full border border-forest/70 bg-obsidian/70 px-3 py-1 text-xs uppercase tracking-[0.2em] text-mint/75">
                    {course.difficulty}
                  </span>
                  <span className="flex items-center gap-2 text-sm text-mint/70">
                    <Clock3 className="h-4 w-4 text-emerald" />
                    {course.duration}
                  </span>
                </div>
                <h3 className="mt-5 text-2xl font-semibold text-mint">{course.title}</h3>
                <p className="mt-3 text-sm leading-7 text-mint/74">{course.description}</p>

                <ul className="mt-6 space-y-3 border-t border-forest/50 pt-6 text-sm text-mint/76">
                  {course.syllabus.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/api/courses"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-mint transition group-hover:text-emerald"
                >
                  Syllabus Preview
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection id="reviews" className="mx-auto max-w-7xl px-6 py-12 lg:px-8" delay={140}>
          <SectionHeading eyebrow="Reviews" title="Trusted by builders moving from AI experimentation to delivery." />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="rounded-[2rem] border border-forest/70 bg-forest/10 p-6 shadow-soft transition hover:-translate-y-1 hover:border-emerald/60"
              >
                <div className="flex items-center gap-4">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    width={56}
                    height={56}
                    className="rounded-2xl border border-forest/70 bg-obsidian/80"
                  />
                  <div>
                    <div className="font-semibold text-mint">{testimonial.name}</div>
                    <div className="text-sm text-mint/65">{testimonial.role}</div>
                  </div>
                </div>
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-forest/70 bg-obsidian/60 px-3 py-1 text-xs uppercase tracking-[0.18em] text-mint/72">
                  <BadgeCheck className="h-4 w-4 text-emerald" />
                  Verified Student
                </div>
                <p className="mt-5 text-sm leading-7 text-mint/78">&ldquo;{testimonial.quote}&rdquo;</p>
              </article>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection id="pricing" className="mx-auto max-w-7xl px-6 py-12 lg:px-8" delay={160}>
          <SectionHeading eyebrow="Pricing" title="Start free, upgrade when your build velocity depends on deeper training." />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {pricingTiers.map((tier) => (
              <article
                key={tier.name}
                className={`rounded-[2rem] border p-7 shadow-soft transition hover:-translate-y-1 ${
                  tier.featured
                    ? "border-emerald bg-forest/18 shadow-glow animate-pulseGlow"
                    : "border-forest/70 bg-forest/10 hover:border-emerald/60"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-semibold text-mint">{tier.name}</h3>
                  {tier.featured ? (
                    <span className="rounded-full border border-emerald/50 bg-emerald/12 px-3 py-1 text-xs uppercase tracking-[0.2em] text-mint">
                      Most Popular
                    </span>
                  ) : null}
                </div>
                <div className="mt-4 text-4xl font-bold text-mint">{tier.price}</div>
                <p className="mt-3 text-sm leading-7 text-mint/72">{tier.description}</p>
                <ul className="mt-6 space-y-3 text-sm text-mint/76">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex gap-3">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="#final-cta"
                  className={`mt-7 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                    tier.featured
                      ? "bg-emerald text-obsidian hover:bg-mint"
                      : "border border-forest/80 bg-obsidian/70 text-mint hover:border-emerald hover:bg-forest/20"
                  }`}
                >
                  Choose {tier.name}
                </Link>
              </article>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="mx-auto max-w-5xl px-6 py-12 lg:px-8" delay={180}>
          <SectionHeading eyebrow="FAQ" title="Answers for teams evaluating technical AI learning paths." />
          <div className="mt-8 divide-y divide-forest/50 overflow-hidden rounded-[2rem] border border-forest/70 bg-forest/10 shadow-soft">
            {faqs.map((faq) => (
              <details key={faq.question} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-mint">
                  {faq.question}
                  <ChevronDown className="h-5 w-5 shrink-0 text-emerald transition group-open:rotate-180" />
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-7 text-mint/74">{faq.answer}</p>
              </details>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection id="final-cta" className="mx-auto max-w-5xl px-6 py-14 lg:px-8" delay={200}>
          <div className="rounded-[2.25rem] border border-forest/70 bg-gradient-to-br from-forest/18 via-obsidian to-forest/10 p-8 text-center shadow-glow sm:p-12">
            <h2 className="text-3xl font-semibold text-mint sm:text-4xl">Ready to Build with Somber AI Test?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-mint/74 sm:text-base">
              Join the newsletter for launch updates, architecture walkthroughs, and curated AI engineering briefs.
            </p>

            <form className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="you@company.com"
                className="h-12 flex-1 rounded-full border border-forest/80 bg-obsidian/80 px-5 text-sm text-mint outline-none transition placeholder:text-mint/38 focus:border-emerald"
              />
              <button
                type="submit"
                className="h-12 rounded-full bg-emerald px-6 text-sm font-semibold text-obsidian transition hover:scale-[1.02] hover:bg-mint"
              >
                Join the Brief
              </button>
            </form>
          </div>
        </AnimatedSection>
      </main>

      <footer className="border-t border-forest/40 px-6 py-8 text-center text-sm text-mint/55 lg:px-8">
        (c) 2026 Somber AI Test. Technical training for ambitious AI teams.
      </footer>
    </div>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="max-w-3xl">
      <div className="text-xs uppercase tracking-[0.28em] text-mint/65">{eyebrow}</div>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-mint sm:text-4xl">{title}</h2>
    </div>
  );
}
