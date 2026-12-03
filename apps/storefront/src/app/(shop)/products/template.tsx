import { PageTransition } from "@/components/PageTransition";

/** Re-mounts when the [slug] below changes, so moving between pages of this kind animates too. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
