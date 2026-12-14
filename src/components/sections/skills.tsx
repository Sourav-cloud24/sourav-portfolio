
import {
    Code2,
    Layers3,
    Palette,
    Database,
    BrainCircuit,
    Wrench,
} from "lucide-react";

import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

const skillCategories = [
    {
        title: "Languages",
        description: "Core programming technologies",
        icon: Code2,
        skills: ["JavaScript", "TypeScript", "HTML5", "CSS3"],
    },
    {
        title: "Frontend Development",
        description: "Building modern web applications",
        icon: Layers3,
        skills: ["React.js", "Next.js", "Redux Toolkit", "Context API"],
    },
    {
        title: "Styling & UI",
        description: "Creating responsive user interfaces",
        icon: Palette,
        skills: ["Tailwind CSS", "Material UI", "Shadcn UI", "Styled Components"],
    },
    {
        title: "API & Data Management",
        description: "Handling application data and APIs",
        icon: Database,
        skills: ["REST APIs", "Axios", "RTK Query", "TanStack Query"],
    },
    {
        title: "AI & Integration",
        description: "Exploring intelligent application features",
        icon: BrainCircuit,
        skills: ["Gemini API", "Groq API", "LangChain", "LLM Integration"],
    },
    {
        title: "Tools & Workflow",
        description: "Development and collaboration tools",
        icon: Wrench,
        skills: ["Git", "GitHub", "VS Code", "Postman", "Swagger"],
    },
];

export default function Skills() {
    return (
        <section
            id="skills"
            className="border-t border-white/5 py-24 sm:py-32"
        >
            <Container>
                <SectionHeading
                    eyebrow="Technical Skills"
                    title="Technologies I work with"
                    description="My technical toolkit for building scalable, maintainable and user-focused applications."
                />

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {skillCategories.map((category) => {
                        const Icon = category.icon;

                        return (
                            <div
                                key={category.title}
                                className="group rounded-2xl border border-slate-700/60 bg-slate-900/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-slate-900"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400 transition group-hover:bg-blue-500/20">
                                        <Icon size={23} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold text-white">
                                            {category.title}
                                        </h3>
                                        <p className="mt-1 text-xs text-slate-500">
                                            {category.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-7 flex flex-wrap gap-2">
                                    {category.skills.map((skill) => (
                                        <span
                                            key={skill}
                                            className="rounded-lg border border-slate-700/70 bg-slate-800/70 px-3 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/40 hover:text-blue-300"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </Container>
        </section>
    );
}
