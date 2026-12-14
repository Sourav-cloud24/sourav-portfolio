
import {
    ArrowUpRight,
    BrainCircuit,
    Images,
    Headset,
    Utensils,
} from "lucide-react";

import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

const projects = [
    {
        number: "01",
        title: "CareerAI",
        category: "AI-Powered Career Platform",
        description:
            "An AI-powered career preparation platform that analyzes resumes against job descriptions, identifies skill gaps and generates personalized preparation plans.",
        icon: BrainCircuit,
        technologies: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Express.js",
            "PostgreSQL",
            "Gemini API",
        ],
        highlights: [
            "Resume and job description analysis",
            "AI-powered skill gap identification",
            "Personalized preparation plans",
        ],
    },
    {
        number: "02",
        title: "AI Recipe & Meal Planning",
        category: "Full-Stack AI Application",
        description:
            "An AI-powered recipe and meal planning platform that generates personalized recipes from pantry ingredients and user preferences, with tools to manage meals and shopping lists.",
        icon: Utensils,
        technologies: [
            "Next.js",
            "TypeScript",
            "Node.js",
            "Express.js",
            "PostgreSQL",
            "Gemini AI",
            "TanStack Query",
        ],
        highlights: [
            "AI-powered personalized recipe generation",
            "Pantry management and weekly meal planning",
            "Automated shopping lists with quantity tracking",
            "JWT authentication and protected routes",
        ],
    },
    {
        number: "03",
        title: "PicMe Portal",
        category: "Admin & Business Platform",
        description:
            "A web-based management portal with role-based access control, designed to support different user roles and business workflows.",
        icon: Images,
        technologies: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Shadcn UI",
            "TanStack Query",
            "REST APIs",
        ],
        highlights: [
            "Role-based access control",
            "OTP and multi-factor authentication",
            "Admin and business management panels",
            "API-driven application workflows",
        ],
    },
    {
        number: "04",
        title: "SupportFlow",
        category: "Customer Support Platform",
        description:
            "A customer support workspace designed to help support teams manage conversations, monitor dashboard metrics and organize their inbox.",
        icon: Headset,
        technologies: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Redux",
            "Lucide React",
        ],
        highlights: [
            "Customer support dashboard",
            "Inbox and conversation management",
            "Responsive three-panel workspace",
            "Light and dark theme support",
        ],
    },
];

export default function Projects() {
    return (
        <section
            id="projects"
            className="border-t border-white/5 py-24 sm:py-32"
        >
            <Container>
                <SectionHeading
                    eyebrow="My Work"
                    title="Featured Projects"
                    description="A selection of professional and personal applications demonstrating my experience in frontend engineering, full-stack development and AI integration."
                />

                <div className="grid gap-7 lg:grid-cols-2">
                    {projects.map((project) => {
                        const Icon = project.icon;

                        return (
                            <article
                                key={project.number}
                                className="group relative overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-900/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 sm:p-8"
                            >
                                {/* Decorative background */}
                                <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-blue-500/5 blur-3xl transition group-hover:bg-blue-500/10" />

                                <div className="relative">
                                    <div className="flex items-center justify-between">
                                        <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400">
                                            <Icon size={25} />
                                        </div>

                                        <span className="text-sm font-medium tracking-widest text-slate-600">
                                            {project.number}
                                        </span>
                                    </div>

                                    <p className="mt-7 text-sm font-medium text-blue-400">
                                        {project.category}
                                    </p>

                                    <h3 className="mt-2 text-2xl font-bold text-white">
                                        {project.title}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-slate-400">
                                        {project.description}
                                    </p>

                                    <div className="mt-7">
                                        <h4 className="text-sm font-semibold text-slate-200">
                                            Key Features
                                        </h4>

                                        <ul className="mt-4 space-y-3">
                                            {project.highlights.map((highlight) => (
                                                <li
                                                    key={highlight}
                                                    className="flex items-start gap-3 text-sm text-slate-400"
                                                >
                                                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                                                    {highlight}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="mt-7 border-t border-slate-700/70 pt-6">
                                        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                                            Technologies
                                        </h4>

                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {project.technologies.map((technology) => (
                                                <span
                                                    key={technology}
                                                    className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-2 text-xs text-slate-300"
                                                >
                                                    {technology}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
