
import Image from "next/image";

import {
    ArrowUpRight,
    BrainCircuit,
    Utensils,
    Sparkles,
    Code2,
    CheckCircle2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

const projects = [
    {
        number: "01",
        title: "CareerAI",
        category: "AI-Powered Career Platform",
        description:
            "An AI-powered career preparation platform that analyzes resumes against job descriptions, identifies skill gaps and generates personalized preparation plans.",
        image: "/images/projects/career-ai.png",
        icon: BrainCircuit,
        github: "https://github.com/Sourav-cloud24/career-ai",
        liveDemo: null,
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
        image: "/images/projects/recipe-ai.png",
        icon: Utensils,
        github: "https://github.com/Sourav-cloud24/recipe-assistant-ai",
        liveDemo: null,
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
];

export default function Projects() {
    return (
        <section
            id="projects"
            className="relative isolate overflow-hidden border-t border-white/5 py-24 sm:py-32"
        >
            {/* Background decoration */}
            <div className="pointer-events-none absolute inset-0 -z-10">
                <div className="absolute left-[-10rem] top-20 h-80 w-80 rounded-full bg-blue-600/[0.07] blur-[120px]" />
                <div className="absolute bottom-0 right-[-10rem] h-96 w-96 rounded-full bg-indigo-500/[0.07] blur-[130px]" />
                <div className="absolute inset-0 bg-[radial-gradient(#64748b_0.7px,transparent_0.7px)] bg-[size:30px_30px] opacity-[0.08]" />
            </div>

            <Container>
                <div className="mb-16">
                    <SectionHeading
                        eyebrow="My Work"
                        title="Featured Projects"
                        description="A selection of professional and personal applications demonstrating my experience in frontend engineering, full-stack development and AI integration."
                    />
                </div>

                <div className="grid gap-8 lg:grid-cols-2">
                    {projects.map((project, index) => {
                        const Icon = project.icon;

                        return (
                            <article
                                key={project.number}
                                style={{
                                    animationDelay: `${index * 180}ms`,
                                }}
                                className="project-reveal group relative"
                            >
                                {/* Animated gradient border */}
                                <div className="absolute -inset-px rounded-[1.4rem] bg-gradient-to-br from-blue-500/40 via-slate-700/20 to-indigo-500/40 opacity-50 transition duration-500 group-hover:opacity-100" />

                                <div className="relative h-full overflow-hidden rounded-[1.4rem] border border-slate-700/70 bg-[#0c1424]/95 p-4 shadow-xl shadow-black/10 backdrop-blur-xl transition duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-blue-950/30 sm:p-6">

                                    {/* Card glow */}
                                    <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/10 opacity-0 blur-[90px] transition duration-700 group-hover:opacity-100" />

                                    {/* Project image */}
                                    <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-slate-700/70 bg-slate-800">
                                        <Image
                                            src={project.image}
                                            alt={`${project.title} project screenshot`}
                                            fill
                                            sizes="(max-width: 1024px) 100vw, 50vw"
                                            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                                        />

                                        {/* Image overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-30" />

                                        {/* Image label */}
                                        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-white shadow-lg backdrop-blur-md">
                                            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                                            Project Preview
                                        </div>

                                        <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-slate-950/60 px-3 py-1.5 text-xs font-semibold tracking-widest text-white backdrop-blur-md">
                                            {project.number}
                                        </span>

                                        {/* Shine effect */}
                                        <div className="project-shine pointer-events-none absolute inset-0" />
                                    </div>

                                    <div className="relative px-1 pb-2 pt-7">
                                        {/* Category and icon */}
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-2 text-sm font-medium text-blue-400">
                                                <Sparkles size={15} />
                                                {project.category}
                                            </div>

                                            <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-blue-400 transition duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:bg-blue-500/20">
                                                <Icon size={23} />
                                            </div>
                                        </div>

                                        {/* Title */}
                                        <h3 className="mt-5 text-2xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-blue-300 sm:text-3xl">
                                            {project.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="mt-4 text-sm leading-7 text-slate-400">
                                            {project.description}
                                        </p>

                                        {/* Features */}
                                        <div className="mt-8">
                                            <div className="mb-4 flex items-center gap-2">
                                                <CheckCircle2
                                                    size={17}
                                                    className="text-blue-400"
                                                />
                                                <h4 className="text-sm font-semibold text-slate-200">
                                                    Key Features
                                                </h4>
                                            </div>

                                            <ul className="grid gap-3 sm:grid-cols-2">
                                                {project.highlights.map(
                                                    (highlight, featureIndex) => (
                                                        <li
                                                            key={highlight}
                                                            style={{
                                                                animationDelay: `${index * 180 + featureIndex * 100}ms`,
                                                            }}
                                                            className="project-feature flex items-start gap-2.5 text-sm leading-6 text-slate-400 transition-colors duration-300 hover:text-slate-200"
                                                        >
                                                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.7)]" />
                                                            {highlight}
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>

                                        {/* Technologies */}
                                        <div className="mt-8 border-t border-slate-700/70 pt-6">
                                            <div className="mb-4 flex items-center gap-2">
                                                <Code2
                                                    size={16}
                                                    className="text-blue-400"
                                                />
                                                <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">
                                                    Tech Stack
                                                </h4>
                                            </div>

                                            <div className="flex flex-wrap gap-2">
                                                {project.technologies.map(
                                                    (technology, techIndex) => (
                                                        <span
                                                            key={technology}
                                                            style={{
                                                                animationDelay: `${index * 180 + techIndex * 60}ms`,
                                                            }}
                                                            className="project-tech rounded-lg border border-slate-700/80 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-300 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-300"
                                                        >
                                                            {technology}
                                                        </span>
                                                    )
                                                )}
                                            </div>
                                        </div>

                                        {/* Links */}
                                        {(project.github || project.liveDemo) && (
                                            <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-700/70 pt-6">
                                                {project.github && (
                                                    <a
                                                        href={project.github}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/60 px-5 py-3 text-sm font-semibold text-slate-200 transition duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:bg-blue-500/10 hover:text-white"
                                                    >
                                                        <FaGithub size={17} />
                                                        View Source
                                                        <ArrowUpRight
                                                            size={16}
                                                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                                                        />
                                                    </a>
                                                )}

                                                {project.liveDemo && (
                                                    <a
                                                        href={project.liveDemo}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/30"
                                                    >
                                                        Live Demo
                                                        <ArrowUpRight size={16} />
                                                    </a>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Bottom note */}
                <div className="mt-14 flex flex-col items-center justify-center gap-3 text-center">
                    <div className="h-px w-16 bg-gradient-to-r from-transparent via-blue-500/60 to-transparent" />
                    <p className="text-sm text-slate-500">
                        More projects and experiments coming soon.
                    </p>
                </div>
            </Container>
        </section>
    );
}
