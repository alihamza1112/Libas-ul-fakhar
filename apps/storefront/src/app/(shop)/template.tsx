import { PageTransition } from "@/components/PageTransition";

/**
 * Page changes use the browser's View Transitions API: the old page fades out
 * quickly and the new one settles in, on the compositor. Browsers without
 * support simply swap pages instantly.
 */
export default function ShopTemplate({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
