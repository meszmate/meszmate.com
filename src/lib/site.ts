export const site = {
  name: "Matthew Meszaros",
  shortName: "meszmate",
  handle: "@meszmatew",
  url: "https://meszmate.com",
  /** Primary role, used in structured data. */
  role: "Software Engineer",
  /** The one line on the home page. */
  tagline: "17 y/o. Made a bunch of projects, mostly open source.",
  description:
    "Matthew Meszaros (meszmate). 17 years old, making a bunch of projects, mostly open source.",
  locale: "en_US",
} as const;

/** Deep link straight into an X DM compose window. */
export const dmUrl = "https://x.com/messages/compose?recipient_id=1571090186";

export type SocialIcon = "github" | "x" | "instagram" | "mail";

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  icon: SocialIcon;
};

export const socials: SocialLink[] = [
  {
    label: "GitHub",
    handle: "meszmate",
    href: "https://github.com/meszmate",
    icon: "github",
  },
  {
    label: "X",
    handle: "@meszmatew",
    href: "https://x.com/meszmatew",
    icon: "x",
  },
  {
    label: "Instagram",
    handle: "@meszmate",
    href: "https://instagram.com/meszmate",
    icon: "instagram",
  },
  {
    label: "Email",
    handle: "meszmatew@gmail.com",
    href: "mailto:meszmatew@gmail.com",
    icon: "mail",
  },
];

export type Product = {
  name: string;
  description: string;
  href: string;
};

export const products: Product[] = [
  {
    name: "Warmbly",
    description: "AI-native cold outreach and email warmup.",
    href: "https://warmbly.com",
  },
  {
    name: "Dubbl",
    description: "Developer tooling, shipped small and fast.",
    href: "https://dubbl.dev",
  },
  {
    name: "Levity",
    description: "A lighter way to plan the day.",
    href: "https://levity.day",
  },
  {
    name: "Rebound",
    description: "An After Effects plugin for physical, springy motion.",
    href: "https://x.com/meszmatew",
  },
];
