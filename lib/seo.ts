import { MESSAGES, type Locale } from "./i18n";
import { PERSON, SITE_URL } from "./site";

export { SITE_URL };

const URL_ROOT = `${SITE_URL}/`;
const URL_EN = `${SITE_URL}/en`;
const PERSON_ID = `${URL_ROOT}#person`;
const WEBSITE_ID = `${URL_ROOT}#website`;

export const AVATAR_URL = `${SITE_URL}/assets/avatar.png`;

export const canonicalFor = (locale: Locale) => (locale === "en" ? URL_EN : URL_ROOT);

export const getOgImage = (locale: Locale) => ({
  url: `${SITE_URL}/${locale === "en" ? "og.png" : "og-pt.png"}`,
  width: 1200,
  height: 630,
  alt: MESSAGES[locale].meta.ogImageAlt,
  type: "image/png",
});

export const getWebsiteJsonLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: PERSON.name,
  url: URL_ROOT,
  inLanguage: ["pt-BR", "en"],
});

export const getPersonJsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: PERSON.name,
  givenName: PERSON.firstName,
  familyName: PERSON.lastName,
  url: URL_ROOT,
  image: AVATAR_URL,
  jobTitle: PERSON.jobTitle,
  description: MESSAGES[locale].meta.personDescription,
  address: { "@type": "PostalAddress", addressCountry: "BR" },
  email: `mailto:${PERSON.email}`,
  sameAs: [PERSON.linkedin, PERSON.github],
  knowsLanguage: ["pt-BR", "en"],
  knowsAbout: [
    "AI Engineering",
    "Agentic AI",
    "Machine Learning",
    "LLMs",
    "LangChain",
    "LangGraph",
    "Model Context Protocol (MCP)",
    "RAG",
    "Evals",
    "MLOps",
    "Observability",
    "LangSmith",
    "Langfuse",
    "AWS",
    "Python",
    "PyTorch",
  ],
});

export const getProfilePageJsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  inLanguage: locale === "en" ? "en" : "pt-BR",
  url: canonicalFor(locale),
  name: PERSON.name,
  mainEntity: { "@id": PERSON_ID },
});
