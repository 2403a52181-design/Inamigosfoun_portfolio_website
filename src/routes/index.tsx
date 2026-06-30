import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, Mail, MapPin } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Alex Morgan | Home" },
      { name: "description", content: "Welcome to Alex Morgan's portfolio — developer, designer, and creative technologist." },
      { property: "og:title", content: "Alex Morgan | Home" },
      { property: "og:description", content: "Welcome to Alex Morgan's portfolio — developer, designer, and creative technologist." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-6 py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground">
            <MapPin size={12} />
            <span>San Francisco, CA</span>
            <span className="mx-1">&middot;</span>
            <span>Open to work</span>
          </div>
          <h1 className="text-4xl leading-tight font-bold tracking-tight md:text-6xl" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
            Building digital experiences that matter.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
            I'm a full-stack developer and UI designer passionate about crafting clean, accessible, and performant web experiences.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              View Projects
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Mail size={16} />
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Stats / Highlights */}
      <section className="border-t border-border/40 px-6 py-16">
        <div className="mx-auto grid max-w-4xl grid-cols-1 gap-8 sm:grid-cols-3">
          {[
            { label: "Years Experience", value: "6+" },
            { label: "Projects Shipped", value: "40+" },
            { label: "Happy Clients", value: "25+" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-foreground" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-t border-border/40 px-6 py-16 md:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-tight md:text-3xl" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
                Featured Projects
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                A selection of recent work I'm proud of.
              </p>
            </div>
            <Link
              to="/projects"
              className="hidden items-center gap-1 text-sm font-medium text-primary hover:underline sm:inline-flex"
            >
              View all
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <div
                key={project.title}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-shadow hover:shadow-lg"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-lg font-semibold text-card-foreground" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

const featuredProjects = [
  {
    title: "Meridian Dashboard",
    description: "A real-time analytics dashboard for fintech teams with data visualization and alerting.",
    tags: ["React", "TypeScript", "D3.js"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    title: "Lumina E-commerce",
    description: "A modern headless e-commerce storefront built for speed and conversion optimization.",
    tags: ["Next.js", "Tailwind", "Stripe"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    title: "Orbit Design System",
    description: "An accessible component library adopted by three product teams across the company.",
    tags: ["Design Systems", "Storybook", "Figma"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80",
  },
];
