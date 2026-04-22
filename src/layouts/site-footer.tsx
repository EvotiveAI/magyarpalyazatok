import Link from "next/link";
import { footerNav, siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";

const groups: { title: string; items: ReadonlyArray<{ label: string; href: string }> }[] = [
  { title: "Termék", items: footerNav.product },
  { title: "Tartalom", items: footerNav.resources },
  { title: "Kapcsolat", items: footerNav.company },
];

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border/70 bg-surface">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="font-display text-lg">
              <span className="font-medium">
                Magyar <span className="text-muted-foreground">Pályázatok</span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-pretty text-[15px] text-muted-foreground">
              {siteConfig.tagline} Egy készülő platform, amely a vállalkozók
              nyelvén beszél a pályázatokról — időben és érthetően.
            </p>
            <div className="mt-6">
              <Button asChild>
                <Link href="/varolista">Felkerülök a várólistára</Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {groups.map((g) => (
              <div key={g.title}>
                <div className="text-eyebrow uppercase text-muted-foreground">
                  {g.title}
                </div>
                <ul className="mt-4 space-y-3">
                  {g.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="text-[15px] text-foreground/85 transition hover:text-foreground"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border/70 pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {year} {siteConfig.name}. Minden jog fenntartva.
          </div>
          <div className="flex items-center gap-5">
            <Link href="/adatvedelem" className="hover:text-foreground">
              Adatvédelem
            </Link>
            <Link href="/kapcsolat" className="hover:text-foreground">
              Kapcsolat
            </Link>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-foreground"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
