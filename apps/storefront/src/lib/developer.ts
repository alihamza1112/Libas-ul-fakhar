/**
 * Content for the /developer page (the website's developer, Mustajab Solutions).
 * Taken from the Mustajab Solutions official site — update it there and here together.
 */

const SITE = "https://mustajabsolutions.com";
const UTM = "utm_source=libas-ul-fakhar&utm_medium=referral&utm_campaign=developer-page";

export const developer = {
  name: "Mustajab Solutions",
  tagline: "Software that scales with your ambition",
  summary:
    "Mustajab Solutions is a software development company focused on building intelligent, production-ready platforms for businesses that need more than off-the-shelf tools. We combine technical depth with a clear understanding of real operational challenges — and we build solutions that last.",
  website: { label: "mustajabsolutions.com", href: `${SITE}/?${UTM}` },
} as const;
