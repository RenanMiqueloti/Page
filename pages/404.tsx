import Link from "next/link";
import { NextSeo } from "next-seo";
import { PERSON } from "../lib/site";
import { useLocale } from "../lib/useLocale";

const NotFound = () => {
  const { t } = useLocale();
  const n = t.notFound;

  return (
    <>
      <NextSeo title={`404 · ${PERSON.name}`} noindex nofollow />
      <main className="site k-wrap flex min-h-[100svh] items-center">
        <div className="max-w-xl py-16">
          <p className="k-label k-acc">HTTP 404</p>
          <h1 className="k-h2 k-cond mt-4">{n.title}</h1>
          <p className="m-0 mt-4 text-[16px] leading-relaxed" style={{ color: "var(--k-tx2)" }}>
            {n.body}
          </p>
          <Link href="/" className="k-btn k-primary mt-8 min-w-[220px]">
            <span>{n.back}</span>
            <span className="k-ar" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </main>
    </>
  );
};

export default NotFound;
