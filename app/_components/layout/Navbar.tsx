"use client";

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { FaBars, FaTimes } from "react-icons/fa";
import { ChevronDown } from "lucide-react";
import { NAV_LINKS, PROJECT_DROPDOWN_ITEMS } from "@/app/_constants/navigation";

interface NavLinkItem {
    href: string;
    label: string;
}

interface NavbarProps {
    navLinks: NavLinkItem[];
}

export function Navbar({ navLinks = [] }: NavbarProps) {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);
    const [projectsDropdownOpen, setProjectsDropdownOpen] = useState(false);
    const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const effectiveLinks = navLinks.length > 0 ? navLinks : NAV_LINKS;

    const toggleMenu = () => setIsOpen(!isOpen);
    const closeMenu = () => {
        setIsOpen(false);
        setProjectsDropdownOpen(false);
        setMobileProjectsOpen(false);
    };

    const handleMouseEnter = () => {
        if (closeTimeoutRef.current) {
            clearTimeout(closeTimeoutRef.current);
            closeTimeoutRef.current = null;
        }
        setProjectsDropdownOpen(true);
    };

    const handleMouseLeave = () => {
        closeTimeoutRef.current = setTimeout(() => {
            setProjectsDropdownOpen(false);
        }, 140);
    };

    // Fecha o dropdown ao clicar fora ou apertar ESC
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setProjectsDropdownOpen(false);
            }
        }
        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setProjectsDropdownOpen(false);
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleKeyDown);
            if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
        };
    }, []);

    const isProjectsRoute = pathname?.startsWith('/projects') || pathname?.startsWith('/project/');

    const isProjectsLink = (link: NavLinkItem) =>
        link.href === '/projects' ||
        link.href.startsWith('/projects') ||
        link.label.toLowerCase().includes('projeto');

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-white/85 backdrop-blur-md border-b border-slate-200/70 shadow-2xs">
            <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

                {/* Logo */}
                <Link href="/" onClick={closeMenu} className="flex items-center gap-3 text-2xl font-bold tracking-wider text-black">
                    <img src="/logo.png" alt="Logo GA" className="h-14 w-auto rounded-full object-contain" />
                </Link>

                {/* Navegação Desktop */}
                <nav className="hidden md:flex items-center gap-6">
                    {effectiveLinks.map((link) => {
                        if (isProjectsLink(link)) {
                            return (
                                <div
                                    key={link.label}
                                    ref={dropdownRef}
                                    className="relative"
                                    onMouseEnter={handleMouseEnter}
                                    onMouseLeave={handleMouseLeave}
                                >
                                    <button
                                        type="button"
                                        onClick={() => setProjectsDropdownOpen((prev) => !prev)}
                                        aria-expanded={projectsDropdownOpen}
                                        aria-haspopup="true"
                                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                                            projectsDropdownOpen || isProjectsRoute
                                                ? 'bg-slate-100 text-slate-950 font-semibold'
                                                : 'text-slate-700 hover:text-slate-950 hover:bg-slate-100/70'
                                        }`}
                                    >
                                        <span>{link.label}</span>
                                        <ChevronDown
                                            className={`w-3.5 h-3.5 text-slate-500 transition-transform duration-200 ${
                                                projectsDropdownOpen ? 'rotate-180 text-slate-900' : ''
                                            }`}
                                        />
                                    </button>

                                    {/* Menu Dropdown estilo shadcn/ui NavigationMenu */}
                                    {projectsDropdownOpen && (
                                        <div
                                            className="absolute left-0 top-full pt-2.5 w-[340px] z-50 animate-in fade-in slide-in-from-top-1 duration-150"
                                            role="menu"
                                        >
                                            <div className="rounded-2xl border border-slate-200/90 bg-white/95 backdrop-blur-xl shadow-xl p-2.5 space-y-1">
                                                {PROJECT_DROPDOWN_ITEMS.map((subItem) => {
                                                    const isActiveSub = pathname === subItem.href;
                                                    return (
                                                        <Link
                                                            key={subItem.href}
                                                            href={subItem.href}
                                                            onClick={closeMenu}
                                                            role="menuitem"
                                                            className={`block rounded-xl p-3.5 transition-colors ${
                                                                isActiveSub
                                                                    ? 'bg-slate-100/90'
                                                                    : 'hover:bg-slate-100/80'
                                                            }`}
                                                        >
                                                            <div className="flex items-center justify-between gap-2 mb-1">
                                                                <span className="text-sm font-semibold text-slate-900 leading-none">
                                                                    {subItem.title}
                                                                </span>
                                                                {isActiveSub && (
                                                                    <span className="w-2 h-2 rounded-full bg-[#0b132b]" />
                                                                )}
                                                            </div>
                                                            <p className="text-xs text-slate-500 leading-relaxed">
                                                                {subItem.description}
                                                            </p>
                                                        </Link>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        }

                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors ${
                                    isActive
                                        ? 'text-slate-950 font-semibold bg-slate-100/70'
                                        : 'text-slate-700 hover:text-slate-950'
                                }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}

                    {/* Botão de Contato Desktop */}
                    <Link href="/#contact">
                        <ShimmerButton className="bg-slate-950 text-white px-6 py-2.5 rounded-full font-medium text-sm hover:bg-slate-800 transition-all shadow-md cursor-pointer">
                            Contato
                        </ShimmerButton>
                    </Link>
                </nav>

                {/* Botão Hambúrguer para Mobile */}
                <button
                    onClick={toggleMenu}
                    className="md:hidden text-slate-800 focus:outline-none p-2 rounded-xl bg-white/60 border border-slate-200 shadow-2xs"
                    aria-label="Menu"
                >
                    {isOpen ? <FaTimes className="w-6 h-6" /> : <FaBars className="w-6 h-6" />}
                </button>

            </div>

            {/* Menu Dropdown Mobile */}
            {isOpen && (
                <div className="md:hidden absolute top-20 left-0 w-full bg-white/95 backdrop-blur-xl border-b border-slate-200 shadow-lg px-6 py-6 flex flex-col gap-3 animate-in fade-in slide-in-from-top-4 duration-200">
                    {effectiveLinks.map((link) => {
                        if (isProjectsLink(link)) {
                            return (
                                <div key={link.label} className="border-b border-slate-100 pb-2">
                                    <button
                                        type="button"
                                        onClick={() => setMobileProjectsOpen((prev) => !prev)}
                                        className="w-full flex items-center justify-between text-slate-900 font-semibold text-base py-2"
                                    >
                                        <span>{link.label}</span>
                                        <ChevronDown
                                            className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${
                                                mobileProjectsOpen ? 'rotate-180' : ''
                                            }`}
                                        />
                                    </button>
                                    {mobileProjectsOpen && (
                                        <div className="mt-1 pl-3 space-y-2 border-l-2 border-slate-200">
                                            {PROJECT_DROPDOWN_ITEMS.map((subItem) => (
                                                <Link
                                                    key={subItem.href}
                                                    href={subItem.href}
                                                    onClick={closeMenu}
                                                    className="block rounded-xl p-2.5 bg-slate-50/80 hover:bg-slate-100 transition-colors"
                                                >
                                                    <div className="text-sm font-semibold text-slate-900">
                                                        {subItem.title}
                                                    </div>
                                                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                                                        {subItem.description}
                                                    </p>
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        }

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeMenu}
                                className="text-slate-800 hover:text-black font-medium text-base py-2 border-b border-slate-100"
                            >
                                {link.label}
                            </Link>
                        );
                    })}

                    {/* Botão de Contato Mobile */}
                    <Link href="/#contact" onClick={closeMenu} className="pt-2">
                        <button className="w-full bg-slate-950 text-white py-3 rounded-full font-medium text-sm hover:bg-slate-800 transition-all shadow-md text-center">
                            Contato
                        </button>
                    </Link>
                </div>
            )}
        </header>
    );
}
