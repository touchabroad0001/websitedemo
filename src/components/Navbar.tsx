"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Menu,
  X,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import type { Course } from "@/types/site";
import { assetPath } from "@/lib/paths";

interface NavbarProps {
  courses: Course[];
}

export function Navbar({
  courses,
}: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6">
        <nav
          aria-label="Primary navigation"
          className="glass-nav pointer-events-auto flex items-center justify-between rounded-2xl px-3 py-1.5 sm:px-5"
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-xl py-0.5 pr-2 transition hover:opacity-90"
          >
            <Image
              src={assetPath("/images/touch-abroad-logo.png")}
              alt="Touch Abroad Educational Services — Flight to Your Dreams"
              width={248}
              height={170}
              priority
              className="h-14 w-auto object-contain sm:h-[4.25rem]"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            <Link
              href="/"
              className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-medium transition ${
                isActive("/")
                  ? "bg-soft-blue text-navy font-semibold"
                  : "text-midnight/80 hover:bg-ice hover:text-navy"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-medium transition ${
                isActive("/about")
                  ? "bg-soft-blue text-navy font-semibold"
                  : "text-midnight/80 hover:bg-ice hover:text-navy"
              }`}
            >
              About Us
            </Link>

            {/* Courses & Programs Link + Hover Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu("courses")}
              onMouseLeave={() => setOpenMenu(null)}
            >
              <Link
                href="/courses"
                onClick={() => setOpenMenu(null)}
                className={`inline-flex items-center gap-1 whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-medium transition ${
                  isActive("/courses")
                    ? "bg-soft-blue text-navy font-semibold"
                    : "text-midnight/80 hover:bg-ice hover:text-navy"
                }`}
              >
                Programs We Advise
                <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {openMenu === "courses" && (
                <div className="absolute left-0 top-full w-80 pt-2">
                  <div className="rounded-2xl border border-silver bg-white/95 p-3 shadow-2xl backdrop-blur-xl">
                    <div className="mb-2 px-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-slate-muted">
                        Advised Career Pathways
                      </span>
                    </div>
                    <div className="space-y-1">
                      {courses.map((c) => (
                        <Link
                          key={c.id}
                          href={`/courses/${c.slug}`}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-2.5 rounded-xl p-2 transition hover:bg-ice"
                        >
                          <BookOpen
                            className="mt-0.5 h-4 w-4 shrink-0 text-navy"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-xs font-semibold text-midnight">
                              {c.shortTitle}
                            </p>
                            <p className="text-[11px] text-slate-muted">
                              {c.location} • {c.duration}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/resources"
              className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-medium transition ${
                isActive("/resources")
                  ? "bg-soft-blue text-navy font-semibold"
                  : "text-midnight/80 hover:bg-ice hover:text-navy"
              }`}
            >
              Resources
            </Link>

            <Link
              href="/contact"
              className={`whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] font-medium transition ${
                isActive("/contact")
                  ? "bg-soft-blue text-navy font-semibold"
                  : "text-midnight/80 hover:bg-ice hover:text-navy"
              }`}
            >
              Contact Us
            </Link>
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/contact#consultation"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-red px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-red-hover"
            >
              Book Free Consultation
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-silver bg-white text-navy lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
      </div>

      {/* Opaque Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="pointer-events-auto fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-silver px-5 py-4">
            <Link href="/" onClick={() => setMobileOpen(false)}>
              <Image
                src={assetPath("/images/touch-abroad-logo.png")}
                alt="Touch Abroad"
                width={176}
                height={120}
                className="h-12 w-auto object-contain"
              />
            </Link>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-silver text-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex-1 space-y-1 overflow-y-auto px-5 py-5">
            {[
              { href: "/", label: "Home" },
              { href: "/about", label: "About Our Advisory" },
              { href: "/courses", label: `Programs We Advise (${courses.length})` },
              { href: "/resources", label: "Resources & Blogs" },
              { href: "/contact", label: "Book Consultation" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                  isActive(item.href)
                    ? "bg-soft-blue text-navy"
                    : "text-midnight hover:bg-ice"
                }`}
              >
                {item.label}
                <ArrowRight className="h-4 w-4 text-slate-muted" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <div className="border-t border-silver bg-ice p-4">
            <Link
              href="/contact#consultation"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-red px-5 py-3.5 text-sm font-semibold text-white shadow-md"
            >
              Book Free Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
