
import Link from "next/link";
import {
    ArrowUpRight,
    Mail,
    MessageCircle,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

import Container from "@/components/ui/container";
import SectionHeading from "@/components/ui/section-heading";

const contactLinks = [
    {
        label: "Email",
        value: "souravkdash96@gmail.com",
        href: "mailto:souravkdash96@gmail.com",
        icon: Mail,
    },
    {
        label: "GitHub",
        value: "Visit my GitHub profile",
        href: "https://github.com/Sourav-cloud24?tab=repositories",
        icon: FaGithub,
    },
    {
        label: "LinkedIn",
        value: "Connect with me",
        href: "https://www.linkedin.com/in/sourav-dash-a4b540205/",
        icon: FaLinkedinIn,
    },
];

export default function Contact() {
    return (
        <section
            id="contact"
            className="border-t border-white/5 py-24 sm:py-32"
        >
            <Container>
                <SectionHeading
                    eyebrow="Get In Touch"
                    title="Let's work together"
                    description="Have an opportunity, interesting project or just want to connect? I'd be happy to hear from you."
                />

                <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
                    <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-slate-900/50 p-8 sm:p-10">
                        <div className="inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-400">
                            <MessageCircle size={28} />
                        </div>

                        <h3 className="mt-7 text-2xl font-bold text-white">
                            Let's build something meaningful.
                        </h3>

                        <p className="mt-4 max-w-lg leading-8 text-slate-400">
                            I'm always interested in discussing frontend development,
                            modern web technologies and AI-powered applications.
                        </p>

                        <Link
                            href="mailto:your-email@example.com"
                            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-600"
                        >
                            Say Hello
                            <ArrowUpRight size={18} />
                        </Link>
                    </div>

                    <div className="space-y-4">
                        {contactLinks.map((item) => {
                            const Icon = item.icon;

                            return (
                                <Link
                                    key={item.label}
                                    href={item.href}
                                    target={item.label === "Email" ? undefined : "_blank"}
                                    rel={
                                        item.label === "Email"
                                            ? undefined
                                            : "noopener noreferrer"
                                    }
                                    className="flex items-center gap-5 rounded-2xl border border-slate-700/60 bg-slate-900/50 p-6 transition hover:border-blue-500/50"
                                >
                                    <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                                        <Icon size={22} />
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="text-sm text-slate-500">{item.label}</p>
                                        <p className="mt-1 truncate font-medium text-slate-200">
                                            {item.value}
                                        </p>
                                    </div>

                                    <ArrowUpRight
                                        size={18}
                                        className="shrink-0 text-slate-500"
                                    />
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </section>
    );
}