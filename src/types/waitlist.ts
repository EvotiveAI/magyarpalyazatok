export interface WaitlistSubmission {
  email: string;
  name?: string;
  company?: string;
  segment?: WaitlistSegment;
}

export type WaitlistSegment =
  | "vallalkozo"
  | "konyvelo"
  | "tanacsado"
  | "egyeb";

export interface WaitlistResponse {
  ok: boolean;
  position?: number;
  message?: string;
}
