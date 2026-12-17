import type { PublicFaculty } from "@/features/catalogue/api/catalogue.api";

type Setting = {
  key: string;
  value: Record<string, unknown>;
  url?: string;
};

type SettingsResponse = { data?: { settings?: Setting[] } };
type CatalogueResponse = { data?: { faculties?: PublicFaculty[] } };

export type PublicHomeData = {
  institution: {
    name: string | null;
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
  faculties: PublicFaculty[];
};

const API_URL =
  process.env.INTERNAL_API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000/api/v1";
const REVALIDATE_SECONDS = 60;

async function fetchPublicJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!response.ok) throw new Error(`Public API request failed: ${path}`);
  return response.json() as Promise<T>;
}

function readSettingString(value: Record<string, unknown>, key: string, fallback: string) {
  const field = value[key];
  return typeof field === "string" && field.trim() ? field.trim() : fallback;
}

function normalizeDates(input: unknown) {
  if (!Array.isArray(input)) return [];
  return input.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    if (typeof record.label !== "string" || typeof record.value !== "string") return [];
    return [
      {
        label: record.label,
        value: record.value,
        ...(typeof record.icon === "string" ? { icon: record.icon } : {}),
      },
    ];
  });
}

function normalizeSteps(input: unknown) {
  if (!Array.isArray(input)) return [];
  return input.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const record = item as Record<string, unknown>;
    if (typeof record.title !== "string" || typeof record.description !== "string") return [];
    return [{ title: record.title, description: record.description }];
  });
}

function admissionsFromSetting(value: Record<string, unknown> = {}): PublicHomeData["admissions"] {
  const applicationOpensAt =
    typeof value.applicationOpensAt === "string" ? value.applicationOpensAt.trim() : "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(applicationOpensAt)) {
    const [year, month, day] = applicationOpensAt.split("-").map(Number);
    const parsed = new Date(Date.UTC(year, month - 1, day));
    if (
      parsed.getUTCFullYear() === year &&
      parsed.getUTCMonth() === month - 1 &&
      parsed.getUTCDate() === day
    ) {
      const dateText = new Intl.DateTimeFormat("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "UTC",
      }).format(parsed);
      const today = new Intl.DateTimeFormat("en-CA", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        timeZone: "Africa/Lagos",
      }).format(new Date());
      const isOpen = applicationOpensAt <= today;
      return {
        eyebrow: "Admissions",
        title: isOpen ? "Applications are now open" : `Applications open on ${dateText}`,
        description: isOpen
          ? "We are accepting applications. Contact admissions for help with programmes and entry requirements."
          : "Plan ahead for the next application period. The opening date is shown below.",
        emptyText: isOpen
          ? "Applications are now open. Contact admissions for application information."
          : "Applications have not opened yet.",
        dates: [
          {
            icon: "calendar",
            label: isOpen ? "Application status" : "Applications open",
            value: isOpen ? `Open now · since ${dateText}` : dateText,
          },
        ],
        steps: [
          {
            title: isOpen ? "Start your application" : "Prepare for applications",
            description: isOpen
              ? "Contact admissions for the application form, programme choices, and entry requirements."
              : "Review available programmes and prepare your supporting documents before applications open.",
          },
        ],
        primaryLabel: "Contact admissions",
        secondaryLabel: "Read FAQs",
      };
    }
  }

  return {
    eyebrow: readSettingString(value, "eyebrow", "Admissions"),
    title: readSettingString(value, "title", "Admissions opening date coming soon"),
    description: readSettingString(
      value,
      "description",
      "The application opening date will be announced here. Please check back for updates."
    ),
    emptyText: readSettingString(
      value,
      "emptyText",
      "The next application opening date will be announced soon."
    ),
    dates: normalizeDates(value.dates),
    steps: normalizeSteps(value.steps),
    primaryLabel: readSettingString(value, "primaryLabel", "Contact admissions"),
    secondaryLabel: readSettingString(value, "secondaryLabel", "Read FAQs"),
  };
}

export async function getPublicHomeData(): Promise<PublicHomeData> {
  const [settingsResult, catalogueResult] = await Promise.allSettled([
    fetchPublicJson<SettingsResponse>("/settings/public/"),
    fetchPublicJson<CatalogueResponse>("/public/catalogue/"),
  ]);

  const settings =
    settingsResult.status === "fulfilled" ? settingsResult.value.data?.settings ?? [] : [];
  const getSetting = (key: string) => settings.find((setting) => setting.key === key);
  const readProfileString = (key: string, field: string) => {
    const setting = getSetting(key);
    const value = setting?.value[field];
    return typeof value === "string" && value.trim() ? value.trim() : null;
  };
  const admissionsSetting = getSetting("website.admissions");
  const faculties =
    catalogueResult.status === "fulfilled"
      ? catalogueResult.value.data?.faculties ?? []
      : [];

  return {
    institution: {
      name: readProfileString("institution.name", "name"),
      logoUrl: getSetting("institution.logo")?.url ?? null,
      contactEmail: readProfileString("institution.contact_email", "email"),
      tagline: readProfileString("institution.tagline", "text"),
    },
    admissions: admissionsFromSetting(admissionsSetting?.value),
    faculties,
  };
}
