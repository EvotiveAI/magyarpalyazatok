import type { WaitlistResponse, WaitlistSubmission } from "@/types/waitlist";

/**
 * Mock waitlist service — Phase 1.
 * Phase 2 swap: replace the body with a fetch() to /api/waitlist or a CRM webhook.
 */

const STORAGE_KEY = "mp.waitlist.v1";

interface StoredEntry extends WaitlistSubmission {
  submittedAt: string;
}

function isClient() {
  return typeof window !== "undefined";
}

function readStore(): StoredEntry[] {
  if (!isClient()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredEntry[]) : [];
  } catch {
    return [];
  }
}

function writeStore(entries: StoredEntry[]) {
  if (!isClient()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    /* ignore quota / privacy mode */
  }
}

export const waitlistService = {
  async submitWaitlistForm(input: WaitlistSubmission): Promise<WaitlistResponse> {
    await new Promise((r) => setTimeout(r, 700)); // simulate latency

    const email = input.email.trim().toLowerCase();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return { ok: false, message: "Adj meg egy érvényes e-mail címet." };
    }

    const entries = readStore();
    if (entries.some((e) => e.email.toLowerCase() === email)) {
      return {
        ok: true,
        position: entries.findIndex((e) => e.email.toLowerCase() === email) + 1,
        message: "Ez az e-mail cím már a listán van — köszönjük!",
      };
    }

    const entry: StoredEntry = {
      ...input,
      email,
      submittedAt: new Date().toISOString(),
    };
    const next = [...entries, entry];
    writeStore(next);

    return {
      ok: true,
      position: 1280 + next.length, // a calm, believable starting position for the prototype
    };
  },

  async getCount(): Promise<number> {
    return Promise.resolve(1280 + readStore().length);
  },
};
