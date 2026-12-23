import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Link2,
  UserCheck,
} from "lucide-react";
import { SITE_DATA } from "@/data/siteData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { assetPath } from "@/lib/paths";

export function generateStaticParams() {
  return SITE_DATA.articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = SITE_DATA.articles.find((a) => a.slug === slug);
  if (!article) return { title: "Blog Not Found" };

  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    keywords: article.keywords,
    alternates: { canonical: `/resources/${article.slug}` },
    openGraph: {
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt,
      type: "article",
      url: `/resources/${article.slug}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt || article.publishedAt,
      authors: [article.author],
      images: [
        {
          url: article.imageUrl,
          alt: article.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt,
      images: [article.imageUrl],
    },
  };
}

export default async function ResourceArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = SITE_DATA.articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedCourses = SITE_DATA.courses.filter((c) =>
    article.relatedCourseSlugs.includes(c.slug)
  );
  const relatedBlogs = SITE_DATA.articles
    .filter((a) => a.slug !== article.slug)
    .slice(0, 3);

  const blogPostingJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    image: article.imageUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    keywords: article.keywords.join(", "),
    articleSection: article.category,
    author: {
      "@type": "Organization",
      name: article.author,
    },
    publisher: {
      "@type": "EducationalOrganization",
      name: "Touch Abroad Educational Services",
      logo: {
        "@type": "ImageObject",
        url: "/images/touch-abroad-logo.png",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `/resources/${article.slug}`,
    },
  };

  return (
    <div className="pb-20 pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostingJsonLd) }}
      />

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Resources & Blogs", href: "/resources" },
            { label: article.title },
          ]}
        />

        <article className="overflow-hidden rounded-[2rem] border border-silver bg-white shadow-sm">
          <div className="relative h-64 w-full overflow-hidden bg-navy/5 sm:h-88">
            <Image
              src={assetPath(article.imageUrl)}
              alt={article.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className={`object-cover ${article.imagePosition ?? "object-center"}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-midnight/20 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center gap-2.5 text-xs font-semibold text-white">
              <span className="rounded-full bg-red px-3 py-1 text-white shadow-sm">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur-md">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur-md">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                Published {article.publishedAt}
              </span>
            </div>
          </div>

          <div className="p-7 sm:p-12">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-muted">
              <UserCheck className="h-4 w-4 text-navy" aria-hidden="true" />
              <span>By {article.author}</span>
            </div>

            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-navy sm:text-4xl">
              {article.title}
            </h1>

            <p className="mt-4 text-base font-medium leading-relaxed text-midnight/80">
              {article.excerpt}
            </p>

            {/* Key Takeaways */}
            <div className="mt-7 rounded-2xl border border-navy/10 bg-soft-blue/50 p-5 sm:p-6">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-navy">
                Key Takeaways
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-midnight/90">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Structured SEO Sections */}
            <div className="mt-8 space-y-8 border-t border-silver pt-8">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-xl font-extrabold text-navy sm:text-2xl">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-3 text-base leading-relaxed text-midnight/85">
                    {section.paragraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 rounded-2xl bg-ice p-4 text-sm text-midnight/90">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-red" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.links && section.links.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-3">
                      {section.links.map((lnk) =>
                        lnk.external ? (
                          <a
                            key={lnk.href + lnk.label}
                            href={lnk.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-navy/20 bg-ice px-3.5 py-2 text-xs font-semibold text-navy transition hover:bg-soft-blue"
                          >
                            {lnk.label}
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            key={lnk.href + lnk.label}
                            href={lnk.href}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-navy/20 bg-ice px-3.5 py-2 text-xs font-semibold text-navy transition hover:bg-soft-blue"
                          >
                            {lnk.label}
                            <ArrowRight className="h-3.5 w-3.5 text-red" aria-hidden="true" />
                          </Link>
                        )
                      )}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Official & Internal Backlinks */}
            <section className="mt-10 rounded-2xl border border-silver bg-ice/80 p-6">
              <div className="flex items-center gap-2">
                <Link2 className="h-4 w-4 text-red" aria-hidden="true" />
                <h2 className="text-base font-extrabold text-navy">
                  Helpful Program Links &amp; Official References
                </h2>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {article.backlinks.map((item) =>
                  item.external ? (
                    <a
                      key={item.href}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group rounded-xl border border-silver bg-white p-3.5 transition hover:border-navy/40 hover:shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-navy group-hover:text-red">
                        <span>{item.label}</span>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </div>
                      {item.description && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                          {item.description}
                        </p>
                      )}
                    </a>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="group rounded-xl border border-silver bg-white p-3.5 transition hover:border-navy/40 hover:shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-bold text-navy group-hover:text-red">
                        <span>{item.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      </div>
                      {item.description && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                          {item.description}
                        </p>
                      )}
                    </Link>
                  )
                )}
              </div>
            </section>

            {/* Consultation CTA */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy p-6 text-white">
              <div>
                <p className="text-base font-bold">
                  Have questions about eligibility or class schedules?
                </p>
                <p className="mt-1 text-xs text-white/80">
                  Book a free 1-on-1 consultation with a Touch Abroad admissions advisor.
                </p>
              </div>
              <Link
                href="/contact#consultation"
                className="rounded-xl bg-red px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-red-hover"
              >
                Book Free Consultation
              </Link>
            </div>
          </div>
        </article>

        {/* Related Programs Internal Backlinks */}
        {relatedCourses.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-extrabold text-navy">
              Related Programs Covered in This Blog
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {relatedCourses.map((course) => (
                <Link
                  key={course.id}
                  href={`/courses/${course.slug}`}
                  className="group overflow-hidden rounded-2xl border border-silver bg-white transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative h-32 w-full overflow-hidden">
                    <Image
                      src={assetPath(course.imageUrl)}
                      alt={course.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 280px"
                      className={`object-cover ${course.imagePosition ?? "object-center"}`}
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-bold text-red">
                      {course.credentialBadge}
                    </p>
                    <p className="mt-1 text-sm font-bold text-navy group-hover:underline">
                      {course.shortTitle}
                    </p>
                    <p className="mt-1 text-xs text-slate-muted">{course.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* More Blogs */}
        <section className="mt-12">
          <h2 className="text-xl font-extrabold text-navy">More From Touch Abroad Blog</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {relatedBlogs.map((item) => (
              <Link
                key={item.id}
                href={`/resources/${item.slug}`}
                className="group rounded-2xl border border-silver bg-white p-4 transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="text-[11px] font-bold text-navy">{item.category}</span>
                <p className="mt-1 text-sm font-bold leading-snug text-midnight group-hover:text-navy group-hover:underline">
                  {item.title}
                </p>
                <p className="mt-2 text-xs text-slate-muted">{item.readTime}</p>
              </Link>
            ))}
          </div>
        </section>

        <Link
          href="/resources"
          className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Blogs &amp; Resources
        </Link>
      </div>
    </div>
  );
}
