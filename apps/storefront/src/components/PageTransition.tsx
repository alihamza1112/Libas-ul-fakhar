import { ViewTransition } from "react";

/**
 * Animates a page in and out when it mounts or unmounts during a route change.
 *
 * Used from template.tsx files, which re-mount when the URL segment below them
 * changes. The (shop) template covers moves between kinds of page (home → men);
 * templates inside collections/, products/ and pages/ cover moves between pages
 * of the same kind (men → boys, one product → another). React only animates the
 * outermost boundary that enters, so nested templates never double up.
 *
 * Server-only on purpose: reading the URL on the client would stop Next.js from
 * prerendering these pages.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
