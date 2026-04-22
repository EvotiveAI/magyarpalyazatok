"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { waitlistService } from "@/services/waitlistService";
import type { WaitlistSegment } from "@/types/waitlist";
import { cn } from "@/lib/utils";

interface WaitlistFormProps {
  ctaLabel?: string;
  variant?: "compact" | "expanded";
  className?: string;
}

const segments: { value: WaitlistSegment; label: string }[] = [
  { value: "vallalkozo", label: "Vállalkozó / cégvezető" },
  { value: "konyvelo", label: "Könyvelő" },
  { value: "tanacsado", label: "Tanácsadó" },
  { value: "egyeb", label: "Egyéb" },
];

export function WaitlistForm({
  ctaLabel = "Felkerülök a várólistára",
  variant = "expanded",
  className,
}: WaitlistFormProps) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [segment, setSegment] = useState<WaitlistSegment | "">("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState<string | null>(null);
  const [position, setPosition] = useState<number | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage(null);
    const res = await waitlistService.submitWaitlistForm({
      email,
      name: name || undefined,
      company: company || undefined,
      segment: (segment || undefined) as WaitlistSegment | undefined,
    });
    if (!res.ok) {
      setStatus("error");
      setMessage(res.message ?? "Valami nem sikerült. Próbáld újra.");
      return;
    }
    setStatus("success");
    setPosition(res.position ?? null);
    setMessage(res.message ?? null);
  }

  if (status === "success") {
    return (
      <div
        className={cn(
          "rounded-2xl border border-accent/20 bg-accent/[0.06] p-6 sm:p-8",
          className,
        )}
      >
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <CheckCircle2 className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              Köszönjük — fent vagy a listán.
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
              {message ??
                "Elsőként szólunk, amikor indulunk. Addig is — ha jön egy releváns lehetőség — közérthető összefoglalót küldünk róla."}
            </p>
            {position && (
              <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-sm">
                <span className="text-muted-foreground">A helyed a sorban:</span>
                <span className="font-mono tabular-nums font-medium text-foreground">
                  #{position.toLocaleString("hu-HU")}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "compact") {
    return (
      <form
        onSubmit={handleSubmit}
        className={cn(
          "flex w-full max-w-xl flex-col gap-2 sm:flex-row sm:items-stretch",
          className,
        )}
      >
        <Input
          type="email"
          inputMode="email"
          required
          placeholder="te@example.hu"
          aria-label="E-mail cím"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={status === "loading"}
          className="sm:flex-1"
        />
        <Button type="submit" size="lg" disabled={status === "loading"}>
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
        {status === "error" && (
          <p className="basis-full text-sm text-danger">{message}</p>
        )}
      </form>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        "rounded-3xl border border-border/70 bg-card p-6 shadow-card sm:p-8",
        className,
      )}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="wl-email" className="mb-2 block">
            E-mail cím <span className="text-danger">*</span>
          </Label>
          <Input
            id="wl-email"
            type="email"
            inputMode="email"
            required
            placeholder="te@example.hu"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === "loading"}
          />
        </div>

        <div>
          <Label htmlFor="wl-name" className="mb-2 block">
            Név
          </Label>
          <Input
            id="wl-name"
            type="text"
            placeholder="Pl. Kovács Anna"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={status === "loading"}
          />
        </div>

        <div>
          <Label htmlFor="wl-company" className="mb-2 block">
            Vállalkozás (opcionális)
          </Label>
          <Input
            id="wl-company"
            type="text"
            placeholder="Pl. Kovács Bt."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            disabled={status === "loading"}
          />
        </div>

        <div className="sm:col-span-2">
          <Label className="mb-2 block">Hogyan jellemeznéd magad?</Label>
          <div className="flex flex-wrap gap-2">
            {segments.map((s) => {
              const active = segment === s.value;
              return (
                <button
                  type="button"
                  key={s.value}
                  onClick={() => setSegment(active ? "" : s.value)}
                  className={cn(
                    "rounded-full border px-3.5 py-2 text-sm transition",
                    active
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-surface text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                  )}
                  aria-pressed={active}
                  disabled={status === "loading"}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-7 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-muted-foreground">
          A feliratkozással elfogadod az{" "}
          <a className="underline underline-offset-2 hover:text-foreground" href="/adatvedelem">
            adatkezelési tájékoztatót
          </a>
          . Bármikor leiratkozhatsz.
        </p>
        <Button
          type="submit"
          size="lg"
          disabled={status === "loading"}
          className="w-full sm:w-auto"
        >
          {status === "loading" ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>
              <span>{ctaLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </Button>
      </div>

      {status === "error" && (
        <p className="mt-4 text-sm text-danger">{message}</p>
      )}
    </form>
  );
}
