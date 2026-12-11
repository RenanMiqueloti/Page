import Link from "next/link";
import { NextSeo } from "next-seo";
import { Logo } from "../components/Navigation/Header.nav";
import { ArrowRight } from "../components/Icons";
import { PERSON } from "../lib/site";
import { useLocale } from "../lib/useLocale";

const NotFound = () => {
  const { t } = useLocale();
  const n = t.notFound;

  return (
    <>
      <NextSeo title={`404 — ${PERSON.name}`} noindex nofollow />
      <main className="container-page flex min-h-[100svh] items-center justify-center py-16">
        <div className="card w-full max-w-xl p-8 text-center sm:p-12">
          <div className="flex justify-center">
            <Logo />
          </div>
          <p className="mt-8 font-mono text-[13px] text-fg-3">HTTP 404</p>
          <h1 className="mt-3 text-[clamp(2rem,5vw,2.75rem)] font-semibold leading-tight tracking-display text-fg">
            {n.title}
          </h1>
          <p className="mx-auto mt-3 max-w-sm text-[16px] leading-relaxed text-fg-2">{n.body}</p>
          <div className="mt-8 flex justify-center">
            <Link href="/" className="btn-primary group">
              {n.back}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </main>
    </>
  );
};

export default NotFound;
