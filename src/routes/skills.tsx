import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Alex Morgan | Skills" },
      { name: "description", content: "Alex Morgan's technical skills and tools — frontend, backend, design, and more." },
      { property: "og:title", content: "Alex Morgan | Skills" },
      { property: "og:description", content: "Alex Morgan's technical skills and tools — frontend, backend, design, and more." },
    ],
  }),
  component: SkillsPage,
});

function SkillsPage() {
  return (
    <div className="flex flex-col px-6 py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight md:text-5xl" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
            Skills & Tools
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
            The technologies and methods I use to bring ideas to life.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-card-foreground" style={{ fontFamily: "'Newsreader', Georgia, serif" }}>
                {category.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{category.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-muted px-3 py-1.5 text-sm font-medium text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const skillCategories = [
  {
    title: "Frontend",
    description: "Building responsive, accessible, and performant user interfaces.",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS", "TanStack Query", "Redux"],
  },
  {
    title: "Backend",
    description: "Designing APIs and managing data with clean architecture.",
    skills: ["Node.js", "Python", "PostgreSQL", "GraphQL", "REST", "Prisma"],
  },
  {
    title: "Design",
    description: "Crafting visual systems and interactive prototypes.",
    skills: ["Figma", "UI/UX", "Design Systems", "Storybook", "Prototyping"],
  },
  {
    title: "DevOps & Tools",
    description: "Shipping reliably with modern infrastructure and workflows.",
    skills: ["Git", "Docker", "CI/CD", "Vercel", "AWS", "Linux"],
  },
  {
    title: "Testing",
    description: "Ensuring quality with automated and manual approaches.",
    skills: ["Jest", "Playwright", "Cypress", "Vitest", "Unit Testing"],
  },
  {
    title: "Other",
    description: "Additional tools and practices that round out my toolkit.",
    skills: ["Agile", "Technical Writing", "Mentoring", "Performance", "Accessibility"],
  },
];
