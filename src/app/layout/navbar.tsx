
"use client";

import { useState } from "react";
import Link from "next/link";
import {
    ArrowUpRight,
    Menu,
    X,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
];

const socialLinks = [
    {
        label: "GitHub",
        href: "https://github.com/Sourav-cloud24?tab=repositories",
        icon: FaGithub,
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/sourav-dash-a4b540205",
        icon: FaLinkedinIn,
    },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080D18]/90 backdrop-blur-xl">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-10">
                {/* Logo */}
                <Link
                    href="#home"
                    onClick={() => setIsOpen(false)}
                    className="text-xl font-bold tracking-tight text-white"
                >
                    Sourav<span className="text-blue-500">.</span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-7 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium text-slate-400 transition-colors hover:text-blue-400"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Desktop Social Links */}
                <div className="hidden items-center gap-4 md:flex">
                    {socialLinks.map((social) => {
                        const Icon = social.icon;

                        return (
                            <Link
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={social.label}
                                className="text-slate-400 transition-colors hover:text-white"
                            >
                                <Icon size={19} />
                            </Link>
                        );
                    })}

                    <Link
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-600"
                    >
                        Let's Talk
                        <ArrowUpRight size={16} />
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-navigation"
                    className="rounded-lg border border-slate-700 p-2 text-slate-300 transition hover:border-blue-500 hover:text-blue-400 md:hidden"
                >
                    {isOpen ? <X size={22} /> : <Menu size={22} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {isOpen && (
                <div
                    id="mobile-navigation"
                    className="border-t border-white/10 bg-[#080D18] px-5 py-5 md:hidden"
                >
                    <div className="flex flex-col gap-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.label}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className="rounded-lg px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-slate-800 hover:text-blue-400"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className="mt-5 flex items-center gap-5 border-t border-slate-800 pt-5">
                        {socialLinks.map((social) => {
                            const Icon = social.icon;

                            return (
                                <Link
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.label}
                                    className="text-slate-400 transition hover:text-white"
                                >
                                    <Icon size={20} />
                                </Link>
                            );
                        })}

                        <Link
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="ml-auto inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-600"
                        >
                            Let's Talk
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
}
