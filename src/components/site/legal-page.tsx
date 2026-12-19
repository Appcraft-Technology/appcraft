import type { ReactNode } from "react";
import { legalLastUpdated } from "@/content/company";
import { Footer } from "./footer";
import { SiteNav } from "./nav";

export type LegalSection = { id: string; title: string; body: ReactNode };

/** Body copy for legal sections: site text colours, underlined links, disc lists. */
const bodyClass =
  "mt-4 space-y-4 text-base leading-7 text-ink-muted [&_a]:rounded-sm [&_a]:text-ink [&_a]:underline [&_a]:decoration-line-strong [&_a]:underline-offset-4 [&_a]:outline-none [&_a]:transition-colors [&_a:hover]:decoration-ink [&_a:focus-visible]:ring-2 [&_a:focus-visible]:ring-accent-blue-bright [&_a:focus-visible]:ring-offset-2 [&_a:focus-visible]:ring-offset-background [&_h3]:pt-2 [&_h3]:text-lg [&_h3]:text-ink [&_strong]:font-medium [&_strong]:text-ink [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-5 [&>ul>li::marker]:text-ink-dim";

/** Link to another site from legal copy; opens in a new tab like the site's social links. */
export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener">
      {children}
    </a>
  );
}

function sectionNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

/** Shared shell for the Privacy Policy, Terms of Service and Data Deletion pages. */
export function LegalPage({
  title,
  intro,
  sections,
  showContents = false,
}: {
  title: string;
  intro: ReactNode;
  sections: LegalSection[];
  showContents?: boolean;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="pt-28 pb-20 sm:pt-36">
        <article className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="eyebrow">Legal</p>
          <h1 className="mt-4 text-4xl sm:text-5xl">{title}</h1>
          <p className="mt-6 text-lg leading-8 text-ink-muted">{intro}</p>
          <p className="mt-4 text-sm text-ink-muted">
            Last updated <time dateTime={legalLastUpdated}>{legalLastUpdated}</time>
          </p>

          {showContents ? (
            <nav aria-label="On this page" className="mt-10 rounded-2xl glass-card p-6 sm:p-8">
              <p className="eyebrow">On this page</p>
              <ol className="mt-4 grid gap-x-8 text-sm sm:grid-cols-2">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-mx-3 inline-flex min-h-11 items-center gap-3 rounded-full px-3 text-ink-muted outline-none transition-colors hover:text-ink focus-visible:ring-2 focus-visible:ring-accent-blue-bright focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-foreground/10"
                    >
                      <span className="tabular-nums font-medium text-ink">{sectionNumber(i)}</span>
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          ) : null}

          <div className="mt-10 border-t border-line">
            {sections.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                aria-labelledby={`${s.id}-title`}
                className="border-b border-line py-8 last:border-b-0"
              >
                <h2 id={`${s.id}-title`} className="flex gap-3 text-2xl sm:text-3xl">
                  <span className="tabular-nums text-ink-dim">{sectionNumber(i)}</span>
                  <span>{s.title}</span>
                </h2>
                <div className={bodyClass}>{s.body}</div>
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
