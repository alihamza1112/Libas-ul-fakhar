import type { Metadata } from "next";
import Image from "next/image";

import { DevpageBackdrop } from "@/components/developer/DevpageBackdrop";
import { MustajabMark } from "@/components/developer/MustajabMark";
import { developer } from "@/lib/developer";

export const metadata: Metadata = {
  title: "Website by Mustajab Solutions",
  description: `This website was designed and developed by ${developer.name} — ${developer.tagline.toLowerCase()}.`,
  alternates: { canonical: "/developer" },
  // A credit page on the store's site: reachable from the header and footer, kept out of search results.
  robots: { index: false, follow: true },
};

const MARQUEE = [
  "Web applications",
  "E-commerce stores",
  "SaaS platforms",
  "Mobile apps",
  "AI automation",
  "ERP systems",
  "Point of sale",
  "Admin dashboards",
  "Cloud deployment",
];

export default function DeveloperPage() {
  return (
    // Fills the first screen below the store header (94px on phones; 158px with the department nav on desktop),
    // so the strip sits at the bottom of it.
    <div className="flex min-h-[calc(100svh-94px)] flex-col lg:min-h-[calc(100svh-159px)]">
      {/* ── Hero ── */}
      <section className="relative flex flex-1 flex-col overflow-hidden border-b border-line bg-ivory">
        <DevpageBackdrop />
        <div aria-hidden className="devpage-glow pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-4 py-8 text-center sm:py-10">
          <div className="devpage-enter devpage-emblem relative flex h-20 w-20 shrink-0 items-center justify-center devpage-short:hidden sm:h-24 sm:w-24 devpage-tall:sm:h-32 devpage-tall:sm:w-32">
            <span aria-hidden className="devpage-ring absolute inset-0 rounded-full" />
            <span aria-hidden className="absolute inset-[3px] rounded-full bg-ivory" />
            <span aria-hidden className="devpage-pulse absolute inset-0 rounded-full" />
            <MustajabMark idPrefix="devpage-hero" className="devpage-mark relative w-10 sm:w-12 devpage-tall:sm:w-16" />
          </div>

          <p className="devpage-enter devpage-d1 mt-5 flex max-w-xs flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[0.68rem] font-semibold tracking-[0.2em] text-[#6f7f94] uppercase devpage-short:mt-0 sm:max-w-none sm:text-xs devpage-tall:mt-8 devpage-tall:sm:text-sm">
            <span className="devpage-caret" aria-hidden>
              &lt;/&gt;
            </span>
            This website was designed &amp; developed by
          </p>

          <h1 className="sr-only">{developer.name}</h1>
          <Image
            src="/brand/mustajab-solutions.svg"
            alt=""
            width={414}
            height={172}
            priority
            unoptimized
            className="devpage-logo mt-2 h-auto w-[13rem] sm:w-[18rem] devpage-tall:mt-3 devpage-tall:sm:w-[24rem]"
          />

          <p className="devpage-enter devpage-d3 mt-3 font-sans text-xl font-semibold tracking-tight text-[#565d6c] sm:text-2xl devpage-tall:mt-4 devpage-tall:sm:text-3xl">
            Software that <span className="devpage-shimmer">scales</span> with your ambition
          </p>
          <p className="devpage-enter devpage-d4 mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-ink-soft sm:text-base devpage-tall:mt-5 devpage-tall:sm:text-lg">{developer.summary}</p>

          <a
            href={developer.website.href}
            target="_blank"
            rel="noopener"
            className="devpage-enter devpage-d4 group mt-5 inline-flex items-center gap-1.5 font-mono text-sm font-semibold text-[#565d6c] underline decoration-[#8aa0b8]/50 underline-offset-[6px] transition-colors hover:text-[#2f343d] hover:decoration-[#565d6c] sm:text-base devpage-tall:mt-8 devpage-tall:sm:text-lg"
          >
            {developer.website.label}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </a>
        </div>
      </section>

      {/* ── Marquee ── */}
      <div aria-hidden className="shrink-0 overflow-hidden border-b border-line bg-[#565d6c] py-4 text-white/85">
        {/* Two identical halves, each item padded (not gapped) so shifting by exactly half loops seamlessly. */}
        <div className="devpage-marquee flex w-max font-mono text-sm tracking-wide">
          {[...MARQUEE, ...MARQUEE].map((item, i) => (
            <span key={i} className="flex items-center gap-10 pr-10 whitespace-nowrap">
              {item}
              <span className="text-[#8aa0b8]">&lt;/&gt;</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
