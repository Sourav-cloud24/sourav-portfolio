
import { Code2, Layers3, BrainCircuit, Rocket } from "lucide-react";
import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

const highlights = [
    {
        icon: Code2,
        title: "Frontend Development",
        description:
            "Building responsive and accessible interfaces using React, Next.js and TypeScript.",
    },
    {
        icon: Layers3,
        title: "Application Architecture",
        description:
            "Creating reusable components, maintainable code and scalable frontend structures.",
    },
    {
        icon: BrainCircuit,
        title: "AI Integration",
        description:
            "Exploring LLMs, APIs and AI-powered features to build smarter applications.",
    },
    {
        icon: Rocket,
        title: "Performance & Quality",
        description:
            "Focusing on performance, clean code, usability and production-ready development.",
    },
];

export default function About() {
    return (
        <section id="about" className="border-t border-white/5 py-24 sm:py-32">
            <Container>
                <SectionHeading
                    eyebrow="About Me"
                    title="Turning ideas into digital experiences"
                    description="A little about my background, development approach and what I enjoy building."
                />

                <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
                    {/* Introduction */}
                    <div>
                        <h3 className="text-2xl font-semibold text-white">
                            Hello! I'm a developer who enjoys solving problems through code.
                        </h3>

                        <div className="mt-6 space-y-5 text-base leading-8 text-slate-400">
                            <p>
                                I'm a Software Developer with 4+ years of experience in
                                frontend development. My primary focus is building modern,
                                responsive and user-friendly web applications.
                            </p>

                            <p>
                                I work with technologies like JavaScript, TypeScript,
                                React and Next.js, with an emphasis on reusable components,
                                clean architecture and maintainable code.
                            </p>

                            <p>
                                Beyond frontend development, I'm expanding my knowledge
                                of Generative AI and LLM integrations to bring intelligent
                                capabilities into web applications.
                            </p>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-3">
                            {["Problem Solving", "Clean Code", "Continuous Learning"].map(
                                (item) => (
                                    <span
                                        key={item}
                                        className="rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm text-slate-300"
                                    >
                                        {item}
                                    </span>
                                )
                            )}
                        </div>
                    </div>

                    {/* Highlights */}
                    <div className="grid gap-4 sm:grid-cols-2">
                        {highlights.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50"
                                >
                                    <div className="mb-5 inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-400">
                                        <Icon size={23} />
                                    </div>

                                    <h4 className="text-lg font-semibold text-white">
                                        {item.title}
                                    </h4>

                                    <p className="mt-3 text-sm leading-7 text-slate-400">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </section>
    );
}
