import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { articleService } from "@/services/articleService";
import { SectionShell } from "@/layouts/section-shell";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Badge } from "@/components/ui/badge";
import { formatDateHU } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Cikkek",
  description:
    "Közérthető cikkek pályázatokról, pályázati kommunikációról és vállalkozói lehetőségekről.",
};

export default async function ArticlesPage() {
  const articles = await articleService.getArticles();

  return (
    <>
      <SectionShell spacing="md" fadeBottom>
        <div className="max-w-3xl">
          <Eyebrow>Cikkek</Eyebrow>
          <h1 className="mt-5 font-display text-display-xl text-foreground text-balance">
            Olvasnivaló — emberi nyelven a pályázatokról.
          </h1>
          <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
            Pár cikk a piac, a kommunikáció és a vállalkozói gondolkodás
            metszéspontjában. Nem hosszú, nem száraz — csak hasznos.
          </p>
        </div>
      </SectionShell>

      <SectionShell spacing="md" tone="subtle">
        <ul className="grid gap-px overflow-hidden rounded-3xl border border-border/70 bg-border/70 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.id} className="bg-card">
              <Link
                href={`/cikkek/${a.slug}`}
                className="group flex h-full flex-col p-7 transition-colors hover:bg-surface"
              >
                <div className="flex items-center justify-between">
                  <Badge variant="primary">{a.category}</Badge>
                  <ArrowUpRight className="h-5 w-5 text-muted-foreground/60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
                </div>
                <h2 className="mt-6 font-display text-2xl leading-tight text-foreground text-balance">
                  {a.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                  {a.excerpt}
                </p>
                <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
                  <time dateTime={a.publishedAt}>
                    {formatDateHU(a.publishedAt)}
                  </time>
                  <span aria-hidden>·</span>
                  <span>{a.readingMinutes} perc olvasás</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </SectionShell>
    </>
  );
}
