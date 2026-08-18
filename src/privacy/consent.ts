export const CONSENT_VERSION = 1;
export const CONSENT_STORAGE_KEY = "mancuso-consent";

export type ConsentRecord = {
  consentVersion: number;
  updatedAt: string;
  necessary: true;
  externalMedia: boolean;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export function parseConsent(raw: string | null): ConsentRecord | null {
  if (!raw) return null;

  try {
    const value: unknown = JSON.parse(raw);
    if (!isRecord(value)) return null;
    if (value.consentVersion !== CONSENT_VERSION) return null;
    if (value.necessary !== true) return null;
    if (typeof value.externalMedia !== "boolean") return null;
    if (typeof value.updatedAt !== "string" || value.updatedAt.length < 10) return null;

    return {
      consentVersion: CONSENT_VERSION,
      updatedAt: value.updatedAt,
      necessary: true,
      externalMedia: value.externalMedia,
    };
  } catch {
    return null;
  }
}

export function readConsent(): ConsentRecord | null {
  if (typeof window === "undefined") return null;

  try {
    return parseConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function createConsent(externalMedia: boolean): ConsentRecord {
  return {
    consentVersion: CONSENT_VERSION,
    updatedAt: new Date().toISOString(),
    necessary: true,
    externalMedia,
  };
}

export function persistConsent(record: ConsentRecord): void {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // The in-memory state remains effective for the current page session.
  }
}
