
import {
    BriefcaseBusiness,
    CalendarDays,
    ArrowUpRight,
} from "lucide-react";

import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

const experiences = [
    {
        role: "Frontend Developer",
        company: "LSD Development",
        period: "Nov 2025 – Present",
        projects: [
            {
                name: "PicMe Portal",
                description:
                    "Developed responsive Admin and Client portals using Next.js, TypeScript, Tailwind CSS and Shadcn UI, supporting multiple user roles from a single codebase.",
                responsibilities: [
                    "Implemented secure authentication flows including OTP verification, multi-factor authentication, token refresh, protected routes and persistent sessions.",
                    "Built a role-based access control (RBAC) module with CRUD functionality for roles, permissions, admins, staff and business users.",
                    "Integrated TanStack Query for API caching, mutations and automated refetching to reduce redundant network calls and improve perceived loading performance.",
                    "Replaced static mock data with API-driven workflows across roles, staff, clients, packages, enquiries, quotes and payments.",
                ],
                technologies: [
                    "Next.js",
                    "TypeScript",
                    "Tailwind CSS",
                    "Shadcn UI",
                    "TanStack Query",
                    "REST APIs",
                ],
            },
            {
                name: "The Connected App",
                description:
                    "Developed scalable Admin and Business dashboards using React.js and Tailwind CSS.",
                responsibilities: [
                    "Built reusable and modular layouts for Admin and Business dashboards.",
                    "Implemented role-based protected routing and dynamic navigation.",
                    "Integrated REST APIs to display real-time analytics and application data.",
                ],
                technologies: [
                    "React.js",
                    "JavaScript",
                    "Tailwind CSS",
                    "REST APIs",
                ],
            },
        ],
    },
    {
        role: "Software Developer",
        company: "Avenoir Technologies Pvt. Ltd.",
        period: "Dec 2023 – Nov 2025",
        projects: [
            {
                name: "SmartHome Community Portal",
                description:
                    "Developed a scalable community platform using React.js, Redux Toolkit and Tailwind CSS.",
                responsibilities: [
                    "Implemented live search and filtering with debounced API calls to improve UI responsiveness during frequent user input.",
                    "Integrated JWT-based authentication with a Node.js and Express.js backend.",
                    "Optimized application performance using lazy loading, memoization and reusable custom hooks to reduce unnecessary re-renders.",
                ],
                technologies: [
                    "React.js",
                    "Redux Toolkit",
                    "Tailwind CSS",
                    "JavaScript",
                    "Node.js",
                    "Express.js",
                    "JWT",
                ],
            },
        ],
    },
];

export default function Experience() {
    return (
        <section
            id="experience"
            className="border-t border-white/5 py-24 sm:py-32"
        >
            <Container>
                <SectionHeading
                    eyebrow="Career Journey"
                    title="Professional Experience"
                    description="My professional journey, the products I've contributed to and the technologies I've worked with."
                />

                <div className="relative ml-3 space-y-12 border-l border-slate-700 pl-8 sm:ml-5 sm:pl-10">
                    {experiences.map((experience) => (
                        <article
                            key={experience.company}
                            className="relative"
                        >
                            {/* Timeline marker */}
                            <div className="absolute -left-[42px] top-1 flex h-5 w-5 items-center justify-center rounded-full border-4 border-[#080D18] bg-blue-500 sm:-left-[50px]">
                                <span className="h-2 w-2 rounded-full bg-white" />
                            </div>

                            {/* Company information */}
                            <div className="rounded-2xl border border-slate-700/60 bg-slate-900/50 p-6 transition duration-300 hover:border-blue-500/40 sm:p-8">
                                <div className="flex flex-col justify-between gap-5 sm:flex-row">
                                    <div>
                                        <div className="mb-3 flex items-center gap-2 text-sm text-blue-400">
                                            <BriefcaseBusiness size={16} />
                                            Professional Experience
                                        </div>

                                        <h3 className="text-xl font-semibold text-white sm:text-2xl">
                                            {experience.role}
                                        </h3>

                                        <p className="mt-2 text-base font-medium text-slate-300">
                                            {experience.company}
                                        </p>
                                    </div>

                                    <div className="flex h-fit shrink-0 items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/60 px-3 py-2 text-sm text-slate-400">
                                        <CalendarDays size={15} />
                                        {experience.period}
                                    </div>
                                </div>

                                {/* Projects under this company */}
                                <div className="mt-8 space-y-8">
                                    {experience.projects.map((project, index) => (
                                        <div
                                            key={project.name}
                                            className={
                                                index !== 0
                                                    ? "border-t border-slate-700/70 pt-8"
                                                    : ""
                                            }
                                        >
                                            <div className="flex flex-wrap items-center gap-3">
                                                <h4 className="text-lg font-semibold text-white">
                                                    {project.name}
                                                </h4>

                                                <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                                                    Project
                                                </span>
                                            </div>

                                            <p className="mt-3 text-sm leading-7 text-slate-400">
                                                {project.description}
                                            </p>

                                            {/* Responsibilities */}
                                            <ul className="mt-5 space-y-3">
                                                {project.responsibilities.map((item) => (
                                                    <li
                                                        key={item}
                                                        className="flex gap-3 text-sm leading-7 text-slate-400"
                                                    >
                                                        <ArrowUpRight
                                                            size={16}
                                                            className="mt-1 shrink-0 text-blue-400"
                                                        />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>

                                            {/* Technologies */}
                                            <div className="mt-6 flex flex-wrap gap-2">
                                                {project.technologies.map((technology) => (
                                                    <span
                                                        key={technology}
                                                        className="rounded-lg border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-300"
                                                    >
                                                        {technology}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
}
