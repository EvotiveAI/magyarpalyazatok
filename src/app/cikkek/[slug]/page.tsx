import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { articleService } from "@/services/articleService";
import { SectionShell } from "@/layouts/section-shell";
import { Badge } from "@/components/ui/badge";
import { FooterCTASection } from "@/components/sections/footer-cta-section";
import { formatDateHU } from "@/lib/utils";

interface ArticleParams {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await articleService.getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ArticleParams): Promise<Metadata> {
  const { slug } = await params;
  const article = await articleService.getArticleBySlug(slug);
  if (!article) return { title: "Cikk" };
  return {
    title: article.title,
    description: article.excerpt,
  };
}

export default async function ArticlePage({ params }: ArticleParams) {
  const { slug } = await params;
  const article = await articleService.getArticleBySlug(slug);
  if (!article) notFound();

  return (
    <>
      <SectionShell spacing="sm" size="narrow">
        <Link
          href="/cikkek"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Vissza a cikkekhez
        </Link>
      </SectionShell>

      <SectionShell spacing="sm" size="narrow" fadeBottom>
        <article>
          <div className="flex items-center gap-3">
            <Badge variant="primary">{article.category}</Badge>
            <span className="text-sm text-muted-foreground">
              {formatDateHU(article.publishedAt)} · {article.readingMinutes} perc
            </span>
          </div>
          <h1 className="mt-5 font-display text-display-lg text-foreground text-balance">
            {article.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground text-pretty">
            {article.excerpt}
          </p>

          <div className="mt-12 space-y-6 text-[17px] leading-relaxed text-foreground/90">
            {article.body.map((p, i) => (
              <p key={i} className="text-pretty">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 border-t border-border/70 pt-6 text-sm text-muted-foreground">
            {article.author.name} · {article.author.role}
          </div>
        </article>
      </SectionShell>

      <FooterCTASection
        headline="Tetszett? Iratkozz fel — több ilyen jön."
        description="Hetente egy közérthető összefoglaló arról, ami fontos lehet a vállalkozásodnak."
      />
    </>
  );
}
