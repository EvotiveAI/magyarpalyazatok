import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SectionShell } from "@/layouts/section-shell";

export default function NotFound() {
  return (
    <SectionShell spacing="lg" size="narrow">
      <div className="text-center">
        <span className="font-mono text-sm tabular-nums text-muted-foreground">
          404
        </span>
        <h1 className="mt-4 font-display text-display-lg text-foreground text-balance">
          Ez az oldal nem található.
        </h1>
        <p className="mt-4 text-pretty text-lg text-muted-foreground">
          Lehet, hogy elköltözött, vagy még nem készült el. Innen visszatalálsz.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button asChild>
            <Link href="/">Vissza a főoldalra</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link href="/varolista">Várólistára feliratkozás</Link>
          </Button>
        </div>
      </div>
    </SectionShell>
  );
}
