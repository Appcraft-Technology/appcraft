"use client";

import { Linkedin, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { company, legalPages } from "@/content/company";

const logoUrl = "/assets/appcraft-lockup-transparent.png";

const links = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "Tech", href: "/tech" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const footerLinkClass =
  "inline-flex min-h-11 items-center rounded-full px-3 outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-accent-blue-bright focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-foreground/10";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-5 text-center sm:px-8">
        <Link href="/" aria-label="AppCraft Technology home">
          <img
            src={logoUrl}
            alt="AppCraft Technology"
            width={120}
            height={45}
            loading="lazy"
            className="h-10 w-auto opacity-70 transition-opacity hover:opacity-100"
          />
        </Link>
        <p className="max-w-2xl text-sm text-ink-dim">
          AppCraft Technology is a digital solutions company based in New Delhi since 2013,
          focused on product engineering.
        </p>
        <address className="flex flex-col items-center text-sm not-italic text-ink-dim sm:flex-row sm:flex-wrap sm:justify-center">
          <span className="flex min-h-11 items-center px-3">
            <span className="text-balance">
              <MapPin className="mr-2 inline-block size-4 align-[-0.2em] text-accent-blue" aria-hidden />
              {company.address}
            </span>
          </span>
          <a href={company.phoneHref} className={`${footerLinkClass} gap-2`}>
            <Phone className="size-4 shrink-0 text-accent-blue" aria-hidden />
            {company.phone}
          </a>
          <a href={company.emailHref} className={`${footerLinkClass} gap-2`}>
            <Mail className="size-4 shrink-0 text-accent-blue" aria-hidden />
            {company.email}
          </a>
        </address>
      </div>

      <div className="mx-auto mt-8 max-w-7xl px-5 sm:px-8">
        <div className="h-px w-full bg-line" />
      </div>

      <div className="mx-auto mt-6 flex max-w-7xl flex-col items-center gap-5 px-5 text-center text-sm text-ink-dim sm:px-8 lg:flex-row lg:justify-between lg:gap-8 lg:text-left">
        <nav
          aria-label="Footer"
          className="order-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 lg:order-2"
        >
          {links.map((l) => (
            <Link key={l.href} href={l.href} className={footerLinkClass}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="order-2 flex flex-col items-center gap-1 lg:order-1 lg:items-start">
          <p className="max-w-md text-balance lg:max-w-none">
            © 2026 AppCraft Technology. All rights reserved.
          </p>
          <nav
            aria-label="Legal"
            className="-mx-3 flex flex-wrap items-center justify-center lg:justify-start"
          >
            {legalPages.map((l) => (
              <Link key={l.href} href={l.href} className={footerLinkClass}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="order-3 flex items-center gap-3">
          <a
            href="https://www.linkedin.com/company/appcraft-technology"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="AppCraft Technology on LinkedIn"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-accent-blue-bright focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-foreground/10"
          >
            <Linkedin className="size-5" />
          </a>
          <a
            href="https://x.com/appcraft_tweets"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="AppCraft Technology on X"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-accent-blue-bright focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-foreground/10"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
