import Link from "next/link";

/** The "</>" glyph; its strokes spread apart when a parent `group/dev` is hovered. */
export function CodeGlyph({ size = 18, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      <path d="m8 7-5 5 5 5" className="transition-transform duration-300 group-hover/dev:-translate-x-0.5" />
      <path d="m16 7 5 5-5 5" className="transition-transform duration-300 group-hover/dev:translate-x-0.5" />
      <path d="m14 4-4 16" className="origin-center transition-transform duration-500 [transform-box:fill-box] group-hover/dev:rotate-[20deg]" />
    </svg>
  );
}

/** Small round "</>" button at the right end of the black announcement bar (desktop) that opens /developer. */
export function DeveloperLink({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/developer"
      title="Developed by Mustajab Solutions"
      aria-label="Developed by Mustajab Solutions"
      className={`group/dev flex h-6 w-6 items-center justify-center rounded-full border border-ivory/25 text-ivory/75 transition-all duration-300 hover:border-ivory hover:bg-ivory hover:text-ink ${className}`}
    >
      <CodeGlyph size={12} />
    </Link>
  );
}

/** Footer credit line, visible on every screen size. */
export function DeveloperCredit() {
  return (
    <Link href="/developer" className="group/dev inline-flex items-center gap-1.5 hover:text-ivory">
      <CodeGlyph size={13} />
      Website by Mustajab Solutions
    </Link>
  );
}
