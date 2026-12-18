import { fetchPublicJson } from "@/lib/public-api";

type PublicSetting = {
  key: string;
  value: Record<string, unknown>;
  url?: string;
};

type SettingsResponse = { data?: { settings?: PublicSetting[] } };

export type PublicSettings = {
  institution: {
    name: string | null;
    productName: string | null;
    logoUrl: string | null;
    contactEmail: string | null;
    tagline: string | null;
  };
  admissions: {
    eyebrow: string;
    title: string;
    description: string;
    emptyText: string;
    dates: { icon?: string; label: string; value: string }[];
    steps: { title: string; description: string }[];
    primaryLabel: string;
    secondaryLabel: string;
  };
};

function readString(value: Record<string, unknown>, key: string): string | null {
  const field = value[key];
  return typeof field === "string" && field.trim() ? field.trim() : null;
}

function normalizeDates(input: unknown): PublicSettings["admissions"]["dates"] {
  if (!Array.isArray(input)) return [];
  return input.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    if (typeof record.label !== "string" || typeof record.value !== "string") return [];
    return [{
      label: record.label,
      value: record.value,
      ...(typeof record.icon === "string" ? { icon: record.icon } : {}),
    }];
  });
}

function normalizeSteps(input: unknown): PublicSettings["admissions"]["steps"] {
  if (!Array.isArray(input)) return [];
  return input.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    if (typeof record.title !== "string" || typeof record.description !== "string") return [];
    return [{ title: record.title, description: record.description }];
  });
}

function admissionsFromSetting(value: Record<string, unknown> = {}): PublicSettings["admissions"] {
  const openingDate = readString(value, "applicationOpensAt");
  if (openingDate && /^\d{4}-\d{2}-\d{2}$/.test(openingDate)) {
    const [year, month, day] = openingDate.split("-").map(Number);
    const parsed = new Date(Date.UTC(year, month - 1, day));
    if (
      parsed.getUTCFullYear() === year &&
      parsed.getUTCMonth() === month - 1 &&
      parsed.getUTCDate() === day
    ) {
      const dateText = new Intl.DateTimeFormat("en-GB", {
        day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
      }).format(parsed);
      const todayParts = new Intl.DateTimeFormat("en-GB", {
        year: "numeric", month: "2-digit", day: "2-digit", timeZone: "Africa/Lagos",
      }).formatToParts(new Date());
      const part = (type: Intl.DateTimeFormatPartTypes) =>
        todayParts.find((entry) => entry.type === type)?.value ?? "";
      const today = `${part("year")}-${part("month")}-${part("day")}`;
      const isOpen = openingDate <= today;
      return {
        eyebrow: "Admissions",
        title: isOpen ? "Applications are now open" : `Applications open on ${dateText}`,
        description: isOpen
          ? "We are accepting applications. Contact admissions for help with programmes and entry requirements."
          : "Plan ahead for the next application period. The opening date is shown below.",
        emptyText: isOpen
          ? "Applications are now open. Contact admissions for application information."
          : "Applications have not opened yet.",
        dates: [{
          icon: "calendar",
          label: isOpen ? "Application status" : "Applications open",
          value: isOpen ? `Open now · since ${dateText}` : dateText,
        }],
        steps: [{
          title: isOpen ? "Start your application" : "Prepare for applications",
          description: isOpen
            ? "Contact admissions for the application form, programme choices, and entry requirements."
            : "Review available programmes and prepare your supporting documents before applications open.",
        }],
        primaryLabel: "Contact admissions",
        secondaryLabel: "Read FAQs",
      };
    }
  }

  return {
    eyebrow: readString(value, "eyebrow") ?? "Admissions",
    title: readString(value, "title") ?? "Admissions opening date coming soon",
    description: readString(value, "description") ??
      "The application opening date will be announced here. Please check back for updates.",
    emptyText: readString(value, "emptyText") ?? "The next application opening date will be announced soon.",
    dates: normalizeDates(value.dates),
    steps: normalizeSteps(value.steps),
    primaryLabel: readString(value, "primaryLabel") ?? "Contact admissions",
    secondaryLabel: readString(value, "secondaryLabel") ?? "Read FAQs",
  };
}

export function mapPublicSettings(settings: PublicSetting[] = []): PublicSettings {
  const getSetting = (key: string) => settings.find((setting) => setting.key === key);
  const profile = (key: string, field: string) => readString(getSetting(key)?.value ?? {}, field);
  return {
    institution: {
      name: profile("institution.name", "name"),
      productName: profile("institution.product_name", "name"),
      logoUrl: getSetting("institution.logo")?.url ?? null,
      contactEmail: profile("institution.contact_email", "email"),
      tagline: profile("institution.tagline", "text"),
    },
    admissions: admissionsFromSetting(getSetting("website.admissions")?.value),
  };
}

export async function getPublicSettings(): Promise<PublicSettings> {
  const response = await fetchPublicJson<SettingsResponse>("/settings/public/");
  return mapPublicSettings(response.data?.settings ?? []);
}
