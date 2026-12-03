"use client";

/**
 * Browsers refuse to start a view transition while the tab is hidden (e.g. a link
 * opened in the background). Chrome rejects it with "Transition was aborted because
 * of invalid state. Document hidden", which React doesn't recognise as harmless and
 * logs as an error. There is nothing to animate in a hidden tab, so we decline up
 * front: React catches the synchronous throw and swaps the page without animating.
 */
if (typeof document !== "undefined" && typeof document.startViewTransition === "function") {
  const start = document.startViewTransition.bind(document);
  document.startViewTransition = ((arg?: Parameters<typeof start>[0]) => {
    if (document.visibilityState === "hidden") {
      throw new DOMException("Document hidden; page swapped without animation", "InvalidStateError");
    }
    return start(arg);
  }) as typeof document.startViewTransition;
}

export function ViewTransitionGuard() {
  return null;
}
