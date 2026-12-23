import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { SITE_DATA } from "@/data/siteData";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { assetPath } from "@/lib/paths";

export const metadata: Metadata = {
  title: "Resources, Blogs & FAQs",
  description:
    "Touch Abroad admissions blogs, Ontario Gas G3/G2 licensing checklists, PSW & ECEA comparisons, placement clearance timelines, and student FAQs.",
  keywords: [
    "Touch Abroad Blog",
    "Ontario Admissions Blog",
    "Gas Technician G3 G2 Guide",
    "PSW Eligibility Ontario",
    "ECEA Pharmacy Assistant Practicum",
  ],
  alternates: { canonical: "/resources" },
  openGraph: {
    title: "Resources, Blogs & FAQs | Touch Abroad",
    description:
      "SEO guides and practical breakdowns on Ontario healthcare, ECEA, pharmacy, and TSSA skilled trades admissions.",
    type: "website",
    url: "/resources",
  },
};

export default function ResourcesPage() {
  const db = SITE_DATA;
  const articles = db.articles;

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Touch Abroad Admissions Blog",
    description:
      "Admissions consulting insights, program comparisons, permit eligibility rules, and placement checklists for Ontario career programs.",
    publisher: {
      "@type": "EducationalOrganization",
      name: "Touch Abroad Educational Services",
    },
    blogPost: articles.map((art) => ({
      "@type": "BlogPosting",
      headline: art.seoTitle || art.title,
      description: art.seoDescription || art.excerpt,
      datePublished: art.publishedAt,
      dateModified: art.updatedAt || art.publishedAt,
      image: art.imageUrl,
      url: `/resources/${art.slug}`,
      author: {
        "@type": "Organization",
        name: art.author,
      },
    })),
  };

  return (
    <div className="pb-20 pt-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <div className="mx-auto max-w-[1640px] px-4 sm:px-6 lg:px-10">
        <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Resources" }]} />

        <div className="mb-10 rounded-[2rem] glass-surface p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-soft-blue px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            Admissions Blog &amp; Knowledge Base
          </span>
          <h1 className="mt-3 text-3xl font-extrabold text-navy sm:text-5xl">
            Resources, Blogs &amp; FAQs
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-midnight/80 sm:text-base">
            Practical blog articles and breakdowns on Ontario career pathways, TSSA
            G3/G2 licensing, NACC PSW rules, and practicum clearance steps.
          </p>
        </div>

        <section>
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold text-navy sm:text-3xl">Blogs</h2>
              <p className="mt-1 text-sm text-slate-muted">
                Insights from Touch Abroad advisors to help you compare programs,
                timelines, and permit rules.
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((art) => (
              <article
                key={art.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-silver bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <Link
                  href={`/resources/${art.slug}`}
                  className="relative h-48 w-full overflow-hidden bg-navy/5"
                >
                  <Image
                    src={assetPath(art.imageUrl)}
                    alt={art.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={`object-cover ${art.imagePosition ?? "object-center"} transition duration-500 group-hover:scale-105`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight/70 via-midnight/15 to-transparent" />
                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-navy backdrop-blur-md">
                      {art.category}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-midnight/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {art.readTime}
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-lg font-bold leading-snug text-navy">
                      <Link href={`/resources/${art.slug}`} className="hover:underline">
                        {art.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-muted">
                      {art.excerpt}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-silver/60 pt-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-muted">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {art.publishedAt}
                    </span>
                    <Link
                      href={`/resources/${art.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-red hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      Read Blog
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto mt-16 max-w-5xl">
          <h2 className="mb-6 text-2xl font-extrabold text-navy sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <FaqAccordion faqs={db.faqs} />
        </section>
      </div>
    </div>
  );
}
