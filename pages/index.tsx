import type { NextPage } from "next";
import Head from "next/head";
import { NextSeo } from "next-seo";
import { Contact, Experience, Header, Hero, Projects, Stack, Summary } from "../components";
import { TerminalDialog } from "../components/Misc/TerminalDialog.component";
import { track } from "../lib/analytics";
import { SECTION_IDS } from "../lib/profile";
import {
  canonicalFor,
  getOgImage,
  getPersonJsonLd,
  getProfilePageJsonLd,
  getWebsiteJsonLd,
  SITE_URL,
} from "../lib/seo";
import { PERSON } from "../lib/site";
import { useLocale } from "../lib/useLocale";
import { useSectionObserver } from "../lib/useSectionObserver";

const onSectionView = (id: string) => track("section_viewed", { section: id });

const Home: NextPage = () => {
  const { t, locale } = useLocale();
  const active = useSectionObserver(SECTION_IDS, onSectionView);
  const m = t.meta;
  const canonical = canonicalFor(locale);
  const ogImage = getOgImage(locale);

  return (
    <>
      <NextSeo
        title={m.title}
        description={m.description}
        canonical={canonical}
        openGraph={{
          type: "profile",
          locale: m.ogLocale,
          url: canonical,
          siteName: PERSON.name,
          title: m.title,
          description: m.description,
          profile: {
            firstName: PERSON.firstName,
            lastName: PERSON.lastName,
            username: PERSON.handle,
          },
          images: [ogImage],
        }}
        twitter={{ cardType: "summary_large_image" }}
        languageAlternates={[
          { hrefLang: "pt-BR", href: `${SITE_URL}/` },
          { hrefLang: "en", href: `${SITE_URL}/en` },
          { hrefLang: "x-default", href: `${SITE_URL}/` },
        ]}
        additionalMetaTags={[
          { name: "twitter:title", content: m.title },
          { name: "twitter:description", content: m.description },
          { name: "twitter:image", content: ogImage.url },
          { name: "twitter:image:alt", content: ogImage.alt },
          { name: "author", content: PERSON.name },
        ]}
        additionalLinkTags={[
          { rel: "me", href: PERSON.github },
          { rel: "me", href: PERSON.linkedin },
        ]}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getWebsiteJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getPersonJsonLd(locale)) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(getProfilePageJsonLd(locale)) }}
        />
      </Head>

      <div className="site">
        <div aria-hidden="true" className="k-prog sticky top-0 z-[2] h-0.5" style={{ background: "var(--k-acc)" }} />
        <div className="k-wrap">
          <Header active={active} />
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero />
            <Summary />
            <Projects />
            <Experience />
            <Stack />
          </main>
        </div>
        <Contact />
      </div>
      <TerminalDialog />
    </>
  );
};

export default Home;
