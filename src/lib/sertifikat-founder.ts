export interface SertifikatFounder {
  id: number;
  name: string;
  issuer: string;
  issued_month: string;
  expires_month: string | null;
  credential_url: string | null;
  skills: string[];
}

function bulanValid(nilai: unknown): nilai is string {
  return typeof nilai === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(nilai);
}

function tautanKredensial(nilai: unknown): string | null {
  if (
    typeof nilai !== "string" ||
    !/^https?:\/\/[^/]/i.test(nilai) ||
    /[\s\\]/u.test(nilai) ||
    !URL.canParse(nilai)
  ) {
    return null;
  }
  const url = new URL(nilai);
  return !url.username && !url.password ? url.href : null;
}

export function bacaSertifikasi(data: unknown): SertifikatFounder[] {
  if (!Array.isArray(data)) return [];

  return data.flatMap((item: unknown) => {
    if (!item || typeof item !== "object") return [];
    const {
      id,
      name,
      issuer,
      issued_month,
      expires_month,
      credential_url,
      skills,
    } = item as Record<string, unknown>;
    if (
      typeof id !== "number" ||
      !Number.isInteger(id) ||
      typeof name !== "string" ||
      typeof issuer !== "string" ||
      !bulanValid(issued_month)
    ) {
      return [];
    }

    return [
      {
        id,
        name,
        issuer,
        issued_month,
        expires_month: bulanValid(expires_month) ? expires_month : null,
        credential_url: tautanKredensial(credential_url),
        skills: Array.isArray(skills)
          ? skills.filter((skill): skill is string => typeof skill === "string")
          : [],
      },
    ];
  });
}

export function formatBulanSertifikat(bulan: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${bulan}-01T00:00:00Z`));
}
