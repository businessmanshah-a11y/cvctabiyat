import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpLeft, CheckCircle2, Clock, Tag, User } from "lucide-react";
import { INSIGHTS } from "@/data/insights";
import { PageHero } from "@/components/ui/PageHero";
import { VisualSlot } from "@/components/ui/VisualSlot";
import { CtaBanner } from "@/components/ui/CtaBanner";

export function generateStaticParams() {
  return INSIGHTS.map((post) => ({ slug: post.slug }));
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = INSIGHTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const related = INSIGHTS.filter((p) => p.slug !== post.slug).slice(0, 2);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: "Nature Hub (Nature Hub CVC)" },
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <PageHero
        eyebrow={`${post.category} · ${post.date}`}
        title={post.title}
        subtitle={post.excerpt}
        breadcrumbs={[
          { label: "صفحه اصلی", href: "/" },
          { label: "اخبار و بینش‌ها", href: "/insights/" },
          { label: post.category },
        ]}
      />

      <section className="py-4 sm:py-8">
        <div className="mx-auto max-w-[960px] px-4 sm:px-8 lg:px-10">
          <VisualSlot slotId={post.assetSlot} label={post.title} aspect="wide" />

          {/* Meta Bar */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-[20px] border border-[#133A27]/10 bg-white/90 px-5 py-3.5 text-[12.5px] text-[#4B5F54]">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#133A27]">
                <User className="h-4 w-4 text-[#1F6B43]" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#1F6B43]" />
                زمان مطالعه: {post.readTime}
              </span>
            </div>
            <Link
              href="/insights/"
              className="inline-flex items-center gap-1 font-semibold text-[#1F6B43] hover:text-[#133A27]"
            >
              <ArrowRight className="h-4 w-4" />
              <span>بازگشت به آرشیو</span>
            </Link>
          </div>

          {/* Key Takeaways */}
          <div className="glass-panel-sage mt-6 rounded-[26px] p-6 sm:p-7">
            <h2 className="text-[17px] font-extrabold text-[#133A27]">نکات کلیدی این مطلب</h2>
            <ul className="mt-3.5 space-y-2.5 text-[14px] leading-7 text-[#133A27]">
              {post.keyTakeaways.map((kt) => (
                <li key={kt} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#1F6B43]" />
                  <span>{kt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body */}
          <article className="glass-panel mt-6 space-y-5 rounded-[28px] p-6 text-[15px] leading-9 text-[#4A5E53] sm:p-9">
            {post.body.map((para) => (
              <p key={para}>{para}</p>
            ))}

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-2 border-t border-[#133A27]/10 pt-5">
              <Tag className="h-4 w-4 text-[#1F6B43]" />
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-[#EEF4F0] px-3 py-1 text-[12px] font-semibold text-[#133A27]"
                >
                  #{t}
                </span>
              ))}
            </div>
          </article>

          {/* Related Insights */}
          <div className="mt-10">
            <h2 className="mb-4 text-[20px] font-extrabold text-[#133A27]">مطالب مرتبط</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/insights/${rel.slug}/`}
                  className="glass-panel glass-specular-card group flex flex-col justify-between rounded-[24px] p-5"
                >
                  <div>
                    <span className="rounded-full bg-[#DCEBE2] px-3 py-0.5 text-[11px] font-semibold text-[#133A27]">
                      {rel.category} · {rel.date}
                    </span>
                    <h3 className="mt-3 text-[16.5px] font-bold leading-snug text-[#133A27] group-hover:text-[#1F6B43]">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#1F6B43]">
                    <span>مطالعه</span>
                    <ArrowUpLeft className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBanner
        title="به دنبال گزارش‌های پژوهشی عمیق‌تر هستید؟"
        subtitle="گزارش‌های تخصصی صنعت غذا و لجستیک زنجیره سرد Nature Hub را دانلود کنید."
        secondaryLabel="مرکز گزارش‌های صنعتی"
        secondaryHref="/reports/"
      />
    </div>
  );
}
