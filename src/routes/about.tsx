import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap, Globe, Heart, Lightbulb } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Alex Morgan | About" },
      { name: "description", content: "Learn more about Alex Morgan — background, experience, and what drives my work." },
      { property: "og:title", content: "Alex Morgan | About" },
      { property: "og:description", content: "Learn more about Alex Morgan — background, experience, and what drives my work." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <div className="flex flex-col">
      {/* Intro */}
      <section className="px-6 py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-bold tracking-tight md:text-5xl" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
              Hi, I'm Alex.
            </h1>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-foreground">
              <p>
                I'm a full-stack developer and product designer based in San Francisco. I spend my days turning complex problems into simple, beautiful, and intuitive software.
              </p>
              <p>
                Over the past 6 years, I've worked with startups, agencies, and large tech companies — shipping products used by thousands of people. I care deeply about accessibility, performance, and the small details that make an experience feel polished.
              </p>
              <p>
                When I'm not coding, you'll find me exploring trails with my camera, experimenting with coffee brewing methods, or contributing to open-source projects.
              </p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-border bg-muted md:mx-0 md:max-w-md">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
              alt="Alex Morgan portrait"
              className="aspect-[3/4] w-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="border-t border-border/40 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
            Experience
          </h2>
          <div className="mt-10 space-y-10">
            {experience.map((item) => (
              <div key={item.role} className="flex flex-col gap-1 sm:flex-row sm:gap-6">
                <div className="shrink-0 text-sm tabular-nums text-muted-foreground sm:w-32">
                  {item.period}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-foreground">{item.role}</h3>
                  <p className="text-sm text-muted-foreground">{item.company}</p>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/80">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-border/40 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
            What I value
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="rounded-xl border border-border bg-card p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <value.icon size={20} />
                </div>
                <h3 className="mt-4 text-base font-semibold text-card-foreground">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const experience = [
  {
    period: "2021 — Present",
    role: "Senior Frontend Engineer",
    company: "Meridian Technologies",
    description: "Leading the frontend team, architecting the design system, and shipping core product features for a B2B analytics platform.",
  },
  {
    period: "2018 — 2021",
    role: "Full-Stack Developer",
    company: "Lumina Studio",
    description: "Built end-to-end solutions for e-commerce clients. Migrated legacy monoliths to modern React architectures.",
  },
  {
    period: "2016 — 2018",
    role: "Junior Developer",
    company: "Nova Digital",
    description: "Started my career building responsive websites and learning the craft of product development in a fast-paced agency.",
  },
];

const values = [
  {
    title: "Craftsmanship",
    description: "I believe the quality of work matters. Every pixel, every interaction, every line of code.",
    icon: Heart,
  },
  {
    title: "Accessibility",
    description: "The web is for everyone. I build inclusive experiences that work for all users.",
    icon: Globe,
  },
  {
    title: "Continuous Learning",
    description: "Technology moves fast. I stay curious, experiment often, and share what I learn.",
    icon: Lightbulb,
  },
  {
    title: "Mentorship",
    description: "Helping others grow makes the whole team stronger. I invest in elevating those around me.",
    icon: GraduationCap,
  },
];
