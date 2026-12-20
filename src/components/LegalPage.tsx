import Link from "next/link";
import type { ReactNode } from "react";

// Shared layout for /privacy and /terms: one readable column, serif title, plain sections.
export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <main id="main" className="mx-auto w-full max-w-[680px] flex-1 px-6 py-16">
      <h1 className="text-heading-sm font-serif font-normal text-paper">{title}</h1>
      <p className="mt-2 text-body-sm text-ash">Last updated {updated}</p>
      <div className="mt-8">{children}</div>
    </main>
  );
}

export function LegalSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="text-[18px] font-[590] text-paper">{heading}</h2>
      <div className="mt-3 flex flex-col gap-3 text-body text-mist [&_li]:mt-2 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  if (external) {
    return (
      <a href={href} className="text-acid-lime underline underline-offset-2" target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className="text-acid-lime underline underline-offset-2">
      {children}
    </Link>
  );
}
