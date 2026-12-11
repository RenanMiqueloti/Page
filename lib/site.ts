// lib/site.ts
// Constantes do site — fonte única para SEO, seções e terminal.

export const SITE_URL = "https://renanmiqueloti.vercel.app";

export const PERSON = {
  name: "Renan Miqueloti",
  firstName: "Renan",
  lastName: "Miqueloti",
  handle: "renanmiqueloti",
  email: "renanmiqueloti@gmail.com",
  github: "https://github.com/RenanMiqueloti",
  linkedin: "https://www.linkedin.com/in/renanmiqueloti",
  jobTitle: "AI Engineer",
} as const;

export const BRAND = "renan.agent";
export const AGENT_VERSION = "0.5.0";

// Injetados em build pelo next.config.js — iguais no servidor e no cliente,
// então não causam hydration mismatch. Em prod, o SHA vem da Vercel.
export const BUILD = {
  sha: process.env.NEXT_PUBLIC_BUILD_SHA || "local",
  date: process.env.NEXT_PUBLIC_BUILD_DATE || "",
};

export const mailto = (subject?: string) =>
  subject
    ? `mailto:${PERSON.email}?subject=${encodeURIComponent(subject)}`
    : `mailto:${PERSON.email}`;
