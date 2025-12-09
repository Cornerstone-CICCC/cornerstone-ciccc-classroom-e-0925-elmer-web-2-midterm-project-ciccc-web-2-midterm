import {
  Zap,
  Globe,
  LayoutTemplate,
  Palette,
  FileCode,
  Package,
  Wrench,
  ShieldCheck,
  Settings,
  GitCommit,
} from "lucide-react";

export const About = () => {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-8 text-4xl font-bold text-gray-800 dark:text-white">
        About This Project
      </h1>

      <section className="mb-16">
        <h2 className="mb-6 flex items-center gap-2 border-l-4 border-sky-500 pl-4 text-2xl font-semibold">
          Tech Stack
        </h2>
        <div className="space-y-12">
          {techCategories.map((category) => (
            <div key={category.title}>
              <h3 className="text-muted-foreground mb-6 border-b pb-2 text-xl font-semibold">
                {category.title}
              </h3>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {category.items.map((tech) => (
                  <div
                    key={tech.name}
                    className="bg-card text-card-foreground border-border rounded-lg border p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div className="mb-4 flex items-center gap-4">
                      <div className="bg-muted text-primary rounded-md p-3">
                        {tech.icon}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold">{tech.name}</h3>
                        <p className="text-muted-foreground text-xs">
                          {tech.version}
                        </p>
                      </div>
                    </div>
                    <p className="mb-2 text-sm font-medium">
                      {tech.description}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      <span className="text-primary font-semibold">Why:</span>{" "}
                      {tech.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16">
        <h2 className="mb-4 flex items-center gap-2 border-l-4 border-sky-500 pl-4 text-2xl font-semibold">
          Why choose this tech stack?
        </h2>
        <div className="text-muted-foreground italic">
          <p className="mb-2">Answer: I just wanted to use them!</p>
          <p className="mb-2">
            (That&apos;s the worst reason when it comes to real development)
          </p>
          <p>But it&apos;s just a practice, so I don&apos;t care this time.</p>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="mb-6 flex items-center gap-2 border-l-4 border-sky-500 pl-4 text-2xl font-semibold">
          Room for improvement if it&apos;s real development
        </h2>
        <ul className="text-muted-foreground list-disc pl-6">
          <li>UI / UX</li>
          <li>Implement more robust error handling</li>
          <li>Add unit and integration tests</li>
          <li>Optimize performance and accessibility</li>
          <li>Consider SEO</li>
        </ul>
      </section>
    </div>
  );
};

const techCategories = [
  {
    title: "Frontend Core",
    items: [
      {
        name: "React",
        version: "19.2.0",
        description: "The library for web and native user interfaces.",
        reason:
          "Chosen for its component-based architecture which encourages reusability. React 19 brings simplified state management.",
        icon: (
          <svg
            viewBox="-11.5 -10.23174 23 20.46348"
            className="h-6 w-6 fill-current text-[#61DAFB]"
          >
            <title>React Logo</title>
            <circle cx="0" cy="0" r="2.05" fill="currentColor" />
            <g stroke="currentColor" strokeWidth="1" fill="none">
              <ellipse rx="11" ry="4.2" />
              <ellipse rx="11" ry="4.2" transform="rotate(60)" />
              <ellipse rx="11" ry="4.2" transform="rotate(120)" />
            </g>
          </svg>
        ),
      },
      {
        name: "TypeScript",
        version: "5.9.3",
        description: "JavaScript with syntax for types.",
        reason:
          "Provides type safety to catch errors early and improves autocomplete.",
        icon: <FileCode className="h-6 w-6 text-[#3178C6]" />,
      },
      {
        name: "React Router",
        version: "7.9.6",
        description: "Declarative routing for React.",
        reason: "Handles client-side routing for a seamless SPA experience.",
        icon: <Globe className="h-6 w-6 text-[#CA4245]" />,
      },
    ],
  },
  {
    title: "UI & Styling",
    items: [
      {
        name: "Tailwind CSS",
        version: "4.1.17",
        description: "A utility-first CSS framework.",
        reason:
          "Enables rapid styling within HTML. Version 4 introduces a new high-performance engine.",
        icon: <Palette className="h-6 w-6 text-[#06B6D4]" />,
      },
      {
        name: "Shadcn UI",
        version: "0.2.2",
        description: "Beautifully designed components.",
        reason:
          "Provides accessible, clean components built on Radix UI and Tailwind.",
        icon: <LayoutTemplate className="text-foreground h-6 w-6" />,
      },
    ],
  },
  {
    title: "Build & Tooling",
    items: [
      {
        name: "Vite",
        version: "7.2.4",
        description: "Next Generation Frontend Tooling.",
        reason: "Selected for lightning-fast HMR and optimized build process.",
        icon: <Zap className="h-6 w-6 text-[#646CFF]" />,
      },
      {
        name: "pnpm",
        version: "9.16.2",
        description: "Fast, disk space efficient package manager.",
        reason:
          "Uses content-addressable storage to save disk space and boost installation speed.",
        icon: <Package className="h-6 w-6 text-[#F69220]" />,
      },
    ],
  },
  {
    title: "Quality Assurance",
    items: [
      {
        name: "Prettier",
        version: "3.2.2",
        description: "An opinionated code formatter.",
        reason: "Enforces a consistent style for code, saving time and energy.",
        icon: <Wrench className="h-6 w-6 text-[#F7B93E]" />,
      },
      {
        name: "ESLint",
        version: "9.16.2",
        description: "Find and fix problems in your JavaScript code.",
        reason:
          "Helps maintain code quality by catching bugs and enforcing coding standards.",
        icon: <ShieldCheck className="h-6 w-6 text-[#4B32C3]" />,
      },
      {
        name: "ESLint Config Inspector",
        version: "1.4.2",
        description: "A visual tool for inspecting ESLint configs.",
        reason:
          "Makes debugging and understanding complex ESLint configurations easier.",
        icon: <Settings className="text-foreground h-6 w-6" />,
      },
      {
        name: "Lefthook",
        version: "1.1.1",
        description: "Fast and powerful Git hooks manager.",
        reason:
          "Ensures code quality by running tasks like linting and formatting before commits.",
        icon: <GitCommit className="h-6 w-6 text-[#FF4848]" />,
      },
    ],
  },
];
