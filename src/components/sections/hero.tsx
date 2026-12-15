
import Link from "next/link";
import {
    ArrowDown,
    ArrowUpRight,
    Download,
    Sparkles,
} from "lucide-react";

import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import Image from "next/image";

const technologies = [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "GenAI",
];

export default function Hero() {
    return (
        <section
            id="home"
            className="relative flex min-h-[calc(100vh-72px)] items-center overflow-hidden py-20"
        >
            {/* Background effects */}
            <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-400/10 blur-[120px]" />

            <Container>
                <div className="grid items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">

                    {/* Left content */}
                    <div className="relative z-10">
                        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
                            <Sparkles size={15} />
                            Building modern web experiences
                        </div>

                        <h1 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight text-white sm:text-6xl lg:text-7xl">
                            Hi, I'm{" "}
                            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                                Sourav Dash
                            </span>
                            <br />
                            <span className="text-slate-300">
                                Frontend Developer
                            </span>
                        </h1>

                        <p className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                            I build scalable, responsive and user-focused web applications
                            using React, Next.js and modern frontend technologies.
                            I'm also exploring Generative AI to create smarter web experiences.
                        </p>

                        {/* CTA buttons */}
                        <div className="mt-10 flex flex-wrap gap-4">
                            <Link
                                href="#projects"
                                className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 text-base font-semibold text-white transition hover:bg-blue-600"
                            >
                                View Projects
                                <ArrowUpRight size={18} />
                            </Link>

                            <Link
                                href="Sourav_Dash_Resume.pdf"
                                target="_blank"
                                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-6 py-3 text-base font-medium text-slate-200 transition hover:border-blue-500 hover:text-blue-400"
                            >
                                <Download size={18} />
                                Download Resume
                            </Link>
                        </div>

                        {/* Social links */}
                        <div className="mt-10 flex items-center gap-5">
                            <span className="text-sm text-slate-500">
                                Connect with me
                            </span>

                            <Link
                                href="https://github.com/Sourav-cloud24?tab=repositories"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                                className="text-slate-400 transition hover:text-white"
                            >
                                {/* <Github size={21} /> */}
                            </Link>

                            <Link
                                href="https://www.linkedin.com/in/sourav-dash-a4b540205/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="text-slate-400 transition hover:text-white"
                            >
                                {/* <Linkedin size={21} /> */}
                            </Link>
                        </div>
                    </div>


                    {/* Right Profile Image */}
                    <div className="relative mx-auto w-full max-w-md">
                        {/* Blue glow */}
                        <div className="absolute -inset-5 rounded-full bg-blue-500/20 blur-3xl" />

                        <div className="relative aspect-square overflow-hidden rounded-full border border-blue-500/20 bg-slate-900 shadow-2xl shadow-blue-950/40">
                            <Image
                                src="/images/profile.png"
                                alt="Sourav Dash - Frontend Developer"
                                width={1024}
                                height={1024}
                                priority
                                className="h-full w-full object-cover"
                            />

                            {/* Bottom profile label */}
                            <div className="absolute inset-x-0 bottom-6 bg-gradient-to-t from-[#080D18] via-[#080D18]/80 to-transparent px-6 pb-2 pt-12 text-center">
                                <p className="text-base font-semibold text-white sm:text-lg">
                                    Sourav Dash
                                </p>
                                <p className="mx-auto mt-1 max-w-56 text-xs text-blue-300 sm:text-sm">
                                    Frontend Developer | React | Next.js
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="mt-16 hidden justify-center md:flex">
                    <Link
                        href="#about"
                        className="flex items-center gap-2 text-sm text-slate-500 transition hover:text-blue-400"
                    >
                        Scroll to explore
                        <ArrowDown size={16} />
                    </Link>
                </div>
            </Container>
        </section>
    );
}
