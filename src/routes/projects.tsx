import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink } from "lucide-react";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Alex Morgan | Projects" },
      { name: "description", content: "A curated collection of projects by Alex Morgan — web apps, design systems, and experiments." },
      { property: "og:title", content: "Alex Morgan | Projects" },
      { property: "og:description", content: "A curated collection of projects by Alex Morgan — web apps, design systems, and experiments." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="flex flex-col px-6 py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
            Projects
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            Selected work from the past few years. Each project is a story of problem-solving and craft.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-muted">
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between gap-2">
                  <h2 className="text-xl font-semibold text-card-foreground" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
                    {project.title}
                  </h2>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 shrink-0 text-muted-foreground transition-colors hover:text-foreground"
                      aria-label={`Open ${project.title} in new tab`}
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

const projects = [
  {
    title: "Meridian Dashboard",
    description: "A real-time analytics dashboard for fintech teams. Features custom D3.js visualizations, alerting, and role-based access control.",
    tags: ["React", "TypeScript", "D3.js", "TanStack Query"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    link: "#",
  },
  {
    title: "Lumina E-commerce",
    description: "A headless storefront with dynamic product pages, real-time inventory, and a frictionless checkout flow built with Stripe.",
    tags: ["Next.js", "Tailwind", "Stripe", "PostgreSQL"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    link: "#",
  },
  {
    title: "Orbit Design System",
    description: "A comprehensive component library with accessibility-first design tokens, adopted by three product teams.",
    tags: ["React", "Storybook", "Figma", "CSS Variables"],
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80",
    link: "#",
  },
  {
    title: "Summit Task Manager",
    description: "A collaborative project management tool with real-time sync, Kanban boards, and team analytics.",
    tags: ["Vue.js", "Firebase", "Node.js", "Socket.io"],
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&q=80",
    link: "#",
  },
  {
    title: "Aurora Weather App",
    description: "A beautiful, location-aware weather application with animated data visualizations and severe weather alerts.",
    tags: ["React Native", "Expo", "OpenWeatherMap", "Reanimated"],
    image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?w=800&q=80",
    link: "#",
  },
  {
    title: "Pulse Health Tracker",
    description: "A personal health dashboard integrating wearable device data to track trends and provide actionable insights.",
    tags: ["Next.js", "Chart.js", "OAuth", "Supabase"],
    image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&q=80",
    link: "#",
  },
];
