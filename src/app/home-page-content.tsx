import type { HTMLAttributes, ReactNode } from "react";
import type { VariantProps } from "class-variance-authority";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { BrandCanvas } from "@/components/layout/brand-canvas";
import { BrandMark } from "@/components/layout/brand-mark";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { cn } from "@/lib/utils/cn";
import type { PublicFaculty } from "@/features/catalogue/api/catalogue.api";
import { getPublicHomeData } from "@/lib/public-home-data";

type SiteIconName =
  | "arrow-right"
  | "award"
  | "badge-check"
  | "bell"
  | "book-open"
  | "book-open-check"
  | "briefcase"
  | "building"
  | "calendar"
  | "check"
  | "check-circle"
  | "chevron-down"
  | "circle-dashed"
  | "clipboard-list"
  | "clock"
  | "file-text"
  | "folder-open"
  | "graduation-cap"
  | "heart-pulse"
  | "landmark"
  | "laptop"
  | "mail"
  | "map-pin"
  | "play-circle"
  | "school"
  | "shield-check"
  | "sparkles"
  | "users";

const SITE_ICON_CONTENT: Record<SiteIconName, ReactNode> = {
  "arrow-right": (
    <>
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </>
  ),
  award: (
    <>
      <circle cx="12" cy="8" r="6" />
      <path d="m8.2 13.5-1.2 8L12 19l5 2.5-1.2-8" />
      <path d="m9.5 8 1.7 1.7L14.8 6" />
    </>
  ),
  "badge-check": (
    <>
      <path d="M12 3 14.7 5l3.4.2.2 3.4L20 12l-1.7 3.4-.2 3.4-3.4.2L12 21l-3.4-2-3.4-.2-.2-3.4L3 12l2-3.4.2-3.4L8.6 5 12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  "book-open": (
    <>
      <path d="M12 7v14" />
      <path d="M3 18V5a1 1 0 0 1 1-1h3a5 5 0 0 1 5 5 5 5 0 0 1 5-5h3a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-4a4 4 0 0 0-4 2 4 4 0 0 0-4-2H4a1 1 0 0 1-1-1Z" />
    </>
  ),
  "book-open-check": (
    <>
      <path d="M12 7v14" />
      <path d="M3 18V5a1 1 0 0 1 1-1h3a5 5 0 0 1 5 5 5 5 0 0 1 5-5h3a1 1 0 0 1 1 1v8" />
      <path d="m16 19 2 2 4-4" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="14" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="3" width="16" height="18" rx="1" />
      <path d="M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1M10 21v-3h4v3" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  "check-circle": (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m8 12 3 3 5-6" />
    </>
  ),
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  "circle-dashed": <circle cx="12" cy="12" r="9" strokeDasharray="4 4" />,
  "clipboard-list": (
    <>
      <rect x="5" y="4" width="14" height="18" rx="2" />
      <path d="M9 4.5V3h6v1.5M9 10h6m-6 4h6m-6 4h3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </>
  ),
  "file-text": (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
      <path d="M14 2v6h6M8 13h8m-8 4h8" />
    </>
  ),
  "folder-open": (
    <>
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v1H8a2 2 0 0 0-2 1l-3 7Z" />
      <path d="M6 11a2 2 0 0 1 2-1h13l-3 9H3Z" />
    </>
  ),
  "graduation-cap": (
    <>
      <path d="m22 10-10-5L2 10l10 5 10-5Z" />
      <path d="M6 12v5c3 2.5 9 2.5 12 0v-5M22 10v6" />
    </>
  ),
  "heart-pulse": (
    <>
      <path d="M20.8 8.8c0 5.5-8.8 11-8.8 11s-8.8-5.5-8.8-11A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 8.8 2.8Z" />
      <path d="M3.5 12h4l2-3 3 6 2-3h6" />
    </>
  ),
  landmark: (
    <>
      <path d="m3 10 9-7 9 7M4 10h16M5 10v9m4-9v9m6-9v9m4-9v9M3 21h18M2 19h20" />
    </>
  ),
  laptop: (
    <>
      <rect x="4" y="4" width="16" height="12" rx="2" />
      <path d="M2 20h20l-2-4H4l-2 4Z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  "map-pin": (
    <>
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  "play-circle": (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="m10 8 6 4-6 4Z" />
    </>
  ),
  school: (
    <>
      <path d="m3 10 9-6 9 6-9 6-9-6Z" />
      <path d="M7 13v5c3 2 7 2 10 0v-5M21 10v6" />
    </>
  ),
  "shield-check": (
    <>
      <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      <path d="m19 14 .9 2.1L22 17l-2.1.9L19 20l-.9-2.1L16 17l2.1-.9L19 14ZM5 3l.7 1.3L7 5l-1.3.7L5 7l-.7-1.3L3 5l1.3-.7L5 3Z" />
    </>
  ),
  users: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="10" cy="7" r="4" />
      <path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
    </>
  ),
};

function SiteIcon({
  name,
  className,
  strokeWidth = 2,
}: {
  name: SiteIconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      {SITE_ICON_CONTENT[name]}
    </svg>
  );
}

const BLACKBOARD_URL =
  process.env.NEXT_PUBLIC_BLACKBOARD_URL ?? "http://localhost:3000";
const BLACKBOARD_LOGIN_URL = `${BLACKBOARD_URL.replace(/\/$/, "")}/login`;

const NAV_LINKS = [
  { label: "Programmes", href: "#programmes" },
  { label: "Why GU", href: "#why-gu" },
  { label: "Admissions", href: "#admissions" },
  { label: "News", href: "#news" },
  { label: "FAQ", href: "#faq" },
  { label: "Online Blackboard", href: BLACKBOARD_URL },
];

const TRUST = [
  "Every faculty and level, in one place",
  "24/7 access across your devices",
  "Secure assessments with your GU credentials",
  "Progress synced for students, lecturers and staff",
];

const MOBILE_HIGHLIGHTS = [
  "24/7 campus access",
  "Materials · tests · grades",
  "Your progress, tracked",
];

const STATS: { icon: SiteIconName; value: string; label: string }[] = [
  { icon: "users", value: "12k+", label: "Students supported each term" },
  { icon: "book-open", value: "1,200+", label: "Courses and programmes" },
  { icon: "award", value: "40+", label: "Degrees and diplomas" },
  { icon: "shield-check", value: "99.9%", label: "Secure portal availability" },
];

const FEATURES: { icon: SiteIconName; title: string; description: string }[] = [
  {
    icon: "laptop",
    title: "Learn anywhere, any time",
    description:
      "Access lessons, readings, submissions and feedback from any connected device.",
  },
  {
    icon: "shield-check",
    title: "Secure assessments",
    description:
      "Timed attempts, controlled environments and auditable academic records.",
  },
  {
    icon: "clipboard-list",
    title: "One academic record",
    description:
      "Courses, grades, attendance signals and progress stay organised in one place.",
  },
  {
    icon: "calendar",
    title: "Campus calendar",
    description:
      "Deadlines, classes, exams and university events are visible before they arrive.",
  },
  {
    icon: "bell",
    title: "Instant updates",
    description:
      "Lecturers can publish announcements and students never miss critical notices.",
  },
  {
    icon: "badge-check",
    title: "Verified credentials",
    description:
      "Institutional sign-in keeps every course, file and grade protected.",
  },
];

const ADMISSION_DATE_ICONS: Record<string, SiteIconName> = {
  calendar: "calendar",
  clock: "clock",
  file: "file-text",
  graduation: "graduation-cap",
  sparkles: "sparkles",
};

function admissionDateIcon(icon?: string): SiteIconName {
  return (icon && ADMISSION_DATE_ICONS[icon]) || "calendar";
}

type ProgrammeCard = {
  icon: SiteIconName;
  title: string;
  summary: string;
  degrees: string[];
};

function facultyIcon(
  faculty: Pick<PublicFaculty, "code" | "name">,
): SiteIconName {
  const key = `${faculty.code} ${faculty.name}`.toLowerCase();
  if (/comput|software|data|digital|ict|information/.test(key)) return "laptop";
  if (/engineer|technology|polytechnic/.test(key)) return "building";
  if (/business|commerce|management|econom/.test(key)) return "briefcase";
  if (/health|medicine|nurs|pharm|clinical/.test(key)) return "heart-pulse";
  if (/education|teacher|learning/.test(key)) return "school";
  if (/law|social|humanit|arts/.test(key)) return "landmark";
  if (/science|research/.test(key)) return "sparkles";
  return "graduation-cap";
}

function catalogueCards(faculties: PublicFaculty[]): ProgrammeCard[] {
  return faculties.map((faculty) => {
    const departments = faculty.departments ?? [];
    const programmes = departments.flatMap(
      (department) => department.programmes ?? [],
    );
    const degreeNames = programmes.map((programme) => programme.name);
    const degrees = degreeNames.slice(0, 4);
    if (degreeNames.length > 4) {
      degrees.push(`+${degreeNames.length - 4} more programmes`);
    }
    const departmentCount = departments.length;
    const programmeCount = programmes.length;
    const summary =
      faculty.description?.trim() ||
      `${departmentCount} department${departmentCount === 1 ? "" : "s"} · ${programmeCount} programme${programmeCount === 1 ? "" : "s"}`;
    return {
      icon: facultyIcon(faculty),
      title: faculty.name,
      summary,
      degrees,
    };
  });
}

const NEWS = [
  {
    tag: "Admissions",
    date: "01 Dec 2026",
    title: "Applications open for the 2027 intake",
    excerpt:
      "Prospective students can now explore programmes, check requirements and begin the application process online.",
  },
  {
    tag: "Research",
    date: "24 Nov 2026",
    title: "GU researchers advance AI-assisted diagnostics",
    excerpt:
      "A cross-faculty team is developing responsible AI tools to support earlier and more accurate clinical decisions.",
  },
  {
    tag: "Campus Life",
    date: "10 Nov 2026",
    title: "Digital library expands online resources",
    excerpt:
      "Thousands of journals, e-books and study guides are now available directly through the student portal.",
  },
];

const FAQS: { question: string; answer: ReactNode }[] = [
  {
    question: "How do I access GU-LMS?",
    answer:
      "Use the institutional email and password issued during registration. Once signed in, your courses, materials and assessments appear automatically.",
  },
  {
    question: "What devices can I use?",
    answer:
      "GU-LMS works in modern browsers on laptops, tablets and smartphones. For assessments, a stable connection and a quiet environment are recommended.",
  },
  {
    question: "How are online assessments secured?",
    answer:
      "Assessments can run with timed windows, attempt controls, question randomisation and proctoring signals where configured by your faculty.",
  },
  {
    question: "I forgot my password. What should I do?",
    answer: (
      <>
        Go to{" "}
        <a
          href={`${BLACKBOARD_URL.replace(/\/$/, "")}/forgot-password`}
          className="text-primary font-medium hover:underline">
          reset your password
        </a>{" "}
        or contact the ICT Service Desk if your account remains locked.
      </>
    ),
  },
  {
    question: "Who do I contact for technical support?",
    answer:
      "Email the ICT Service Desk from your institutional account with your student or staff ID, a description of the issue and screenshots if helpful.",
  },
];

function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
}: {
  href: string;
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
  className?: string;
  children: ReactNode;
}) {
  const classNameValue = cn(buttonVariants({ variant, size }), className);

  return (
    <a href={href} className={classNameValue}>
      {children}
    </a>
  );
}

function GlassPanel({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "ring-primary/10 rounded-[1.75rem] border border-white/60 bg-white/80 shadow-[0_28px_60px_-30px_hsl(222_47%_22%/0.55)] ring-1 backdrop-blur-xl dark:border-white/10 dark:bg-slate-800/75 dark:shadow-[0_28px_60px_-28px_rgba(0,0,0,0.75)] dark:ring-white/5",
        className,
      )}
      {...props}>
      {children}
    </div>
  );
}

function IconChip({
  icon,
  className,
}: {
  icon: SiteIconName;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "bg-primary/10 text-primary ring-primary/15 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ring-1",
        className,
      )}>
      <SiteIcon name={icon} className="h-5 w-5" />
    </span>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}>
      <p
        className={cn(
          "text-primary flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase",
          align === "center" && "justify-center",
        )}>
        <span aria-hidden className="bg-primary/60 h-px w-6" />
        {eyebrow}
        {align === "center" && (
          <span aria-hidden className="bg-primary/60 h-px w-6" />
        )}
      </p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground mt-4 text-base leading-7">
          {description}
        </p>
      )}
    </div>
  );
}

function LandingProductVisual() {
  return (
    <div
      aria-hidden
      className="relative -mx-5 mt-8 min-w-0 lg:mx-auto lg:mt-0 lg:w-full lg:max-w-[34rem]">
      {/* dashed orbit behind the cards — desktop only */}
      <svg
        className="text-primary/25 absolute top-1/2 left-1/2 hidden h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 lg:block"
        viewBox="0 0 400 400"
        fill="none">
        <circle
          cx="200"
          cy="200"
          r="185"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
        <circle
          cx="200"
          cy="200"
          r="120"
          stroke="currentColor"
          strokeOpacity="0.6"
          strokeWidth="1.2"
        />
      </svg>

      <div className="flex snap-x snap-mandatory scrollbar-none gap-3 overflow-x-auto scroll-smooth px-5 pb-2 lg:block lg:h-[32rem] lg:w-full lg:snap-none lg:overflow-visible lg:p-0 lg:pb-0">
        {/* Card A — weekly course view */}
        <div className="landing-float ring-primary/10 w-[min(19.5rem,85vw)] shrink-0 snap-center rounded-2xl border border-white/60 bg-white/85 p-4 shadow-[0_28px_60px_-30px_hsl(222_47%_22%/0.55)] ring-1 backdrop-blur-xl lg:absolute lg:top-2 lg:left-0 lg:w-[20rem] dark:border-white/10 dark:bg-slate-800/75">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="bg-primary/10 text-primary flex h-8 w-8 items-center justify-center rounded-lg">
                <SiteIcon name="folder-open" className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[12px] leading-4 font-semibold">
                  CS 401 · Database Systems
                </p>
                <p className="text-muted-foreground mt-0.5 text-[10px]">
                  Introduction to DBMS
                </p>
              </div>
            </div>
            <span className="bg-primary/10 text-primary rounded-full px-2 py-0.5 text-[10px] font-semibold">
              Week 4
            </span>
          </div>

          <ul className="mt-3 space-y-2">
            <li className="bg-success/5 flex items-center justify-between gap-2 rounded-lg px-2.5 py-2">
              <span className="flex items-center gap-2 text-[11px] font-medium">
                <SiteIcon
                  name="check-circle"
                  className="text-success h-4 w-4"
                />
                Introduction to DBMS
              </span>
              <span className="text-success text-[10px] font-semibold">
                Done
              </span>
            </li>
            <li className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2">
              <span className="flex items-center gap-2 text-[11px] font-medium">
                <SiteIcon name="play-circle" className="text-primary h-4 w-4" />
                Tables and Relations
              </span>
              <span className="text-muted-foreground text-[10px] font-semibold">
                Reading · 90%
              </span>
            </li>
            <li className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2">
              <span className="flex items-center gap-2 text-[11px] font-medium">
                <SiteIcon
                  name="circle-dashed"
                  className="text-muted-foreground h-4 w-4"
                />
                Normalization
              </span>
              <span className="text-muted-foreground text-[10px] font-semibold">
                Locked
              </span>
            </li>
          </ul>

          <div className="mt-3">
            <div className="text-muted-foreground flex items-center justify-between text-[10px] font-medium">
              <span>Week 4 progress</span>
              <span>68%</span>
            </div>
            <div className="bg-muted mt-1.5 h-1.5 overflow-hidden rounded-full">
              <div
                className="bg-primary h-full rounded-full"
                style={{ width: "68%" }}
              />
            </div>
          </div>
        </div>

        {/* Pill — new materials */}
        <div className="landing-float-slow ring-border/60 flex w-max shrink-0 snap-center items-center gap-2 self-center rounded-full border border-white/60 bg-white/80 py-1.5 pr-3.5 pl-2 shadow-lg ring-1 backdrop-blur-md lg:absolute lg:top-24 lg:right-0 dark:border-white/10 dark:bg-slate-800/75">
          <span className="bg-primary text-primary-foreground relative flex h-6 w-6 items-center justify-center rounded-full">
            <SiteIcon name="bell" className="h-3.5 w-3.5" />
            <span className="bg-danger absolute -top-0.5 -right-0.5 flex h-3 w-3 items-center justify-center rounded-full text-[8px] font-bold text-white ring-2 ring-white">
              3
            </span>
          </span>
          <span className="text-[11px] font-semibold">
            3 new materials posted
          </span>
        </div>

        {/* Card B — reading completion ring */}
        <div className="landing-float-slow ring-primary/10 w-[min(17rem,80vw)] shrink-0 snap-center rounded-2xl border border-white/60 bg-white/85 p-4 shadow-[0_28px_60px_-30px_hsl(222_47%_22%/0.55)] ring-1 backdrop-blur-xl lg:absolute lg:right-2 lg:bottom-0 lg:w-[17.5rem] dark:border-white/10 dark:bg-slate-800/75">
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 80 80"
              className="h-20 w-20 shrink-0"
              role="presentation">
              <circle
                cx="40"
                cy="40"
                r="31"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="9"
              />
              <circle
                cx="40"
                cy="40"
                r="31"
                fill="none"
                stroke="hsl(var(--primary))"
                strokeWidth="9"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 31}
                strokeDashoffset={2 * Math.PI * 31 * 0.1}
                transform="rotate(-90 40 40)"
              />
              <circle
                cx="40"
                cy="40"
                r="17.5"
                fill="hsl(var(--success) / 0.14)"
              />
              <path
                d="M33 40.5l5 5 9.5-11"
                fill="none"
                stroke="hsl(var(--success))"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div>
              <p className="text-[13px] leading-5 font-semibold">
                Reading goal reached
              </p>
              <p className="text-muted-foreground mt-0.5 text-[10px]">
                Introduction to DBMS · 90%
              </p>
            </div>
          </div>
          <div className="bg-success/5 mt-3 flex items-center gap-1.5 rounded-lg px-2.5 py-2">
            <SiteIcon name="book-open-check" className="text-success h-4 w-4" />
            <p className="text-success text-[10px] font-semibold">
              Marked complete · progress saved
            </p>
          </div>
        </div>

        {/* Chip — required lesson */}
        <div className="landing-float border-primary/15 bg-primary/5 flex h-max w-max shrink-0 snap-center items-center gap-1.5 self-center rounded-full border py-1 pr-3 pl-2 backdrop-blur-sm lg:absolute lg:bottom-36 lg:left-2">
          <SiteIcon
            name="book-open-check"
            className="text-primary h-3.5 w-3.5"
          />
          <span className="text-primary text-[10px] font-semibold">
            Required · 100% read
          </span>
        </div>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const { institution, admissions, faculties } = await getPublicHomeData();

  const institutionName = institution.name ?? "Gracious University";
  const productName = "Official Website";
  const contactEmail = institution.contactEmail ?? "info@university.edu";
  const programmeCards = catalogueCards(faculties);
  const primaryHref = BLACKBOARD_URL;
  const primaryLabel = "Online Blackboard";

  return (
    <main id="top" className="relative min-h-screen overflow-x-clip">
      <BrandCanvas />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 sm:px-8">
        {/* Top bar */}
        <header className="bg-background/70 border-border/60 sticky top-0 z-40 -mx-5 border-b px-5 backdrop-blur-xl sm:-mx-8 sm:px-8">
          <div className="flex h-16 items-center justify-between gap-3">
            <a
              href="#top"
              className="group flex min-w-0 items-center gap-2.5 outline-none"
              aria-label={`${institutionName} — home`}>
              <BrandMark size="md" logoUrl={institution.logoUrl} />
              <span className="min-w-0">
                <span className="text-muted-foreground block truncate text-[10px] font-semibold tracking-[0.18em] uppercase">
                  {institutionName}
                </span>
                <span className="block truncate text-[15px] font-semibold tracking-tight">
                  {productName}
                </span>
              </span>
            </a>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-muted-foreground hover:bg-surface hover:text-foreground rounded-md px-3 py-2 text-sm font-medium transition-colors">
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <a
                href={BLACKBOARD_LOGIN_URL}
                className="text-muted-foreground hover:text-foreground inline-flex h-9 items-center rounded-md px-3 text-sm font-medium transition-colors">
                Sign in
              </a>
              <ButtonLink href={primaryHref} size="sm">
                Online Blackboard
              </ButtonLink>
            </div>

            <MobileNavigation
              links={NAV_LINKS}
              loginUrl={BLACKBOARD_LOGIN_URL}
              blackboardUrl={BLACKBOARD_URL}
            />
          </div>
        </header>

        {/* Hero */}
        <section className="py-10 lg:py-14">
          <div className="grid w-full grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-10">
            <div className="max-w-xl">
              <p className="auth-rise text-primary flex flex-wrap items-center gap-2 text-[10px] font-semibold tracking-[0.2em] uppercase">
                <span aria-hidden className="bg-primary/60 h-px w-6" />
                {institutionName} · Official university website
              </p>

              <h1 className="auth-rise auth-rise-delay-1 mt-4 text-[2.55rem] leading-[1.04] font-semibold tracking-tight sm:text-6xl">
                Every lecture.
                <br />
                Every lesson.{" "}
                <span className="relative inline-block">
                  One campus.
                  <svg
                    aria-hidden
                    className="absolute -bottom-2 left-0 w-full"
                    viewBox="0 0 220 12"
                    fill="none"
                    preserveAspectRatio="none">
                    <path
                      d="M4 8c60-5 150-5 212 0"
                      stroke="hsl(var(--primary))"
                      strokeOpacity="0.55"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="auth-rise auth-rise-delay-2 text-muted-foreground mt-5 max-w-md text-base leading-7">
                From orientation to graduation, {institutionName} brings
                courses, assessments, feedback, timetables and progress into one
                secure academic home.
              </p>

              <div className="auth-rise auth-rise-delay-2 mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink href={primaryHref} size="lg" className="group">
                  {primaryLabel}
                  <SiteIcon
                    name="arrow-right"
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </ButtonLink>
                <ButtonLink href="#programmes" variant="outline" size="lg">
                  Explore programmes
                </ButtonLink>
              </div>

              <div className="auth-rise auth-rise-delay-2 text-muted-foreground mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <a
                  href={`${BLACKBOARD_URL.replace(/\/$/, "")}/forgot-password`}
                  className="hover:text-foreground transition-colors hover:underline">
                  Forgot your credentials?
                </a>
                <span
                  aria-hidden
                  className="bg-border hidden h-1 w-1 rounded-full sm:block"
                />
                <a
                  href={`mailto:${contactEmail}`}
                  className="hover:text-foreground inline-flex items-center gap-1.5 transition-colors hover:underline">
                  <SiteIcon name="mail" className="h-3.5 w-3.5" />
                  ICT support
                </a>
              </div>

              <ul className="auth-rise auth-rise-delay-3 mt-7 hidden flex-col gap-2 sm:flex">
                {TRUST.map((item) => (
                  <li
                    key={item}
                    className="text-muted-foreground flex items-center gap-2 text-sm">
                    <span className="bg-success/15 flex h-4.5 w-4.5 items-center justify-center rounded-full">
                      <SiteIcon
                        name="check"
                        className="text-success h-3 w-3"
                        strokeWidth={3}
                      />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Compact highlights for small screens */}
              <div className="mt-7 flex flex-wrap gap-2 sm:hidden">
                {MOBILE_HIGHLIGHTS.map((item) => (
                  <span
                    key={item}
                    className="text-muted-foreground border-border inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium">
                    <SiteIcon
                      name="check"
                      className="text-success h-3 w-3"
                      strokeWidth={3.5}
                    />
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <LandingProductVisual />
          </div>
        </section>

        <section aria-label="University at a glance" className="mt-10">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {STATS.map((stat) => (
              <GlassPanel
                key={stat.label}
                className="flex items-center gap-4 p-5">
                <IconChip icon={stat.icon} className="h-10 w-10 rounded-lg" />
                <div>
                  <p className="text-xl font-semibold tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-muted-foreground mt-0.5 text-xs leading-5">
                    {stat.label}
                  </p>
                </div>
              </GlassPanel>
            ))}
          </div>
        </section>

        <section id="programmes" className="mt-20 scroll-mt-24">
          <SectionHeading
            eyebrow="Schools & programmes"
            title="Find your field. Build your future."
            description={
              programmeCards.length
                ? `${institutionName} offers programmes across ${programmeCards.length} ${programmeCards.length === 1 ? "faculty" : "faculties"}. Explore schools, degrees and departments below.`
                : `${institutionName} is preparing its public programme catalogue. Check back soon for schools, degrees and departments.`
            }
          />
          <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {programmeCards.length ? (
              programmeCards.map((programme) => (
                <GlassPanel key={programme.title} className="flex flex-col p-6">
                  <IconChip icon={programme.icon} />
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">
                    {programme.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">
                    {programme.summary}
                  </p>
                  {programme.degrees.length ? (
                    <ul className="mt-5 space-y-2.5">
                      {programme.degrees.map((degree) => (
                        <li
                          key={degree}
                          className="text-foreground/90 flex items-center gap-2 text-sm">
                          <SiteIcon
                            name="check"
                            className="text-success h-4 w-4 shrink-0"
                            strokeWidth={3}
                          />
                          {degree}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  <div className="mt-auto pt-6">
                    <ButtonLink
                      href="#admissions"
                      variant="outline"
                      size="sm"
                      className="w-full">
                      Explore admissions
                      <SiteIcon name="arrow-right" className="h-4 w-4" />
                    </ButtonLink>
                  </div>
                </GlassPanel>
              ))
            ) : (
              <GlassPanel className="col-span-full p-8 text-center">
                <SiteIcon
                  name="graduation-cap"
                  className="text-primary mx-auto h-8 w-8"
                />
                <h3 className="mt-4 text-lg font-semibold tracking-tight">
                  Programme catalogue coming soon
                </h3>
                <p className="text-muted-foreground mx-auto mt-2 max-w-xl text-sm leading-6">
                  Faculties and programmes will appear here once the university
                  publishes them in the admin catalogue.
                </p>
              </GlassPanel>
            )}
          </div>
        </section>

        <section id="why-gu" className="mt-20 scroll-mt-24">
          <SectionHeading
            eyebrow="The GU difference"
            title="A connected campus experience"
            description="Modern systems should reduce friction, not add it. GRHIEX keeps academic life clear, secure and accessible."
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feature) => (
              <GlassPanel key={feature.title} className="p-6">
                <IconChip
                  icon={feature.icon}
                  className="h-10 w-10 rounded-lg"
                />
                <h3 className="mt-4 text-base font-semibold tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground mt-2 text-sm leading-6">
                  {feature.description}
                </p>
              </GlassPanel>
            ))}
          </div>
        </section>

        <section id="admissions" className="mt-20 scroll-mt-24">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <GlassPanel className="p-6 sm:p-8">
              <SectionHeading
                eyebrow={admissions.eyebrow}
                title={admissions.title}
                description={admissions.description}
              />
              {admissions.dates.length > 0 ? (
                <div className="mt-7 grid gap-3">
                  {admissions.dates.map((item) => {
                    const Icon = admissionDateIcon(item.icon);
                    return (
                      <div
                        key={`${item.label}-${item.value}`}
                        className="border-border/70 bg-surface/70 flex items-center gap-3 rounded-2xl border p-4">
                        <span className="bg-primary/10 text-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                          <SiteIcon name={Icon} className="h-5 w-5" />
                        </span>
                        <div>
                          <p className="text-muted-foreground text-[11px] font-medium">
                            {item.label}
                          </p>
                          <p className="text-sm font-semibold">{item.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="border-border/70 bg-surface/70 text-muted-foreground mt-7 rounded-2xl border p-4 text-sm leading-6">
                  {admissions.emptyText}
                </p>
              )}
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink
                  href={`mailto:${contactEmail}?subject=Admissions%20enquiry`}>
                  {admissions.primaryLabel}
                </ButtonLink>
                <ButtonLink href="#faq" variant="outline">
                  {admissions.secondaryLabel}
                </ButtonLink>
              </div>
            </GlassPanel>

            {admissions.steps.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {admissions.steps.map((step, index) => (
                  <GlassPanel key={step.title} className="p-5">
                    <div className="flex items-center gap-3">
                      <span className="bg-primary text-primary-foreground flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-bold">
                        {index + 1}
                      </span>
                      <h3 className="text-base font-semibold tracking-tight">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground mt-3 text-sm leading-6">
                      {step.description}
                    </p>
                  </GlassPanel>
                ))}
              </div>
            ) : (
              <GlassPanel className="flex items-center gap-4 p-6 sm:p-8">
                <IconChip icon="calendar" className="h-12 w-12 rounded-2xl" />
                <div>
                  <h3 className="text-base font-semibold tracking-tight">
                    {admissions.title}
                  </h3>
                  <p className="text-muted-foreground mt-1 text-sm leading-6">
                    {admissions.emptyText}
                  </p>
                </div>
              </GlassPanel>
            )}
          </div>
        </section>

        <section id="news" className="mt-20 scroll-mt-24">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Campus news"
              title="Stories from the GU community"
              description="Admissions updates, research milestones and campus life — published for students, families and partners."
            />
            <ButtonLink
              href={`mailto:${contactEmail}?subject=Media%20enquiry`}
              variant="outline"
              size="sm"
              className="w-fit">
              Contact newsroom
            </ButtonLink>
          </div>
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {NEWS.map((item) => (
              <GlassPanel key={item.title} className="flex flex-col p-6">
                <div className="flex items-center justify-between gap-3">
                  <Badge variant="outline">{item.tag}</Badge>
                  <span className="text-muted-foreground text-xs font-medium">
                    {item.date}
                  </span>
                </div>
                <h3 className="mt-4 text-lg leading-6 font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm leading-6">
                  {item.excerpt}
                </p>
                <p className="text-primary mt-auto pt-5 text-sm font-semibold">
                  GU Newsroom
                </p>
              </GlassPanel>
            ))}
          </div>
        </section>

        <section id="faq" className="mt-20 scroll-mt-24">
          <SectionHeading
            eyebrow="Help centre"
            title="Frequently asked questions"
            description="Quick answers for students, lecturers, staff and applicants using the official portal."
            align="center"
          />
          <div className="mx-auto mt-8 max-w-3xl space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.question}
                className="group border-border/70 rounded-2xl border bg-white/80 shadow-[0_18px_40px_-28px_hsl(222_47%_22%/0.45)] backdrop-blur-xl dark:bg-slate-800/75">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <SiteIcon
                    name="chevron-down"
                    className="text-muted-foreground h-4 w-4 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <div className="text-muted-foreground px-5 pb-5 text-sm leading-6">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-20">
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,hsl(222_47%_18%)_0%,hsl(221_60%_32%)_55%,hsl(215_80%_45%)_100%)] px-6 py-10 text-white shadow-[0_36px_80px_-40px_hsl(222_47%_22%/0.8)] sm:px-10 sm:py-14">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden
              className="bg-primary/30 pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-3xl"
            />
            <div className="relative max-w-2xl">
              <p className="text-[10px] font-semibold tracking-[0.22em] text-white/65 uppercase">
                <SiteIcon
                  name="sparkles"
                  className="mr-1.5 inline h-3.5 w-3.5"
                />
                Your campus awaits
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to learn, assess and grow?
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base">
                Sign in to continue your academic journey or contact the
                admissions team to start a new one.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink
                  href={primaryHref}
                  size="lg"
                  className="bg-white text-slate-900 hover:bg-white/90">
                  Open Online Blackboard
                  <SiteIcon name="arrow-right" className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink
                  href={`mailto:${contactEmail}`}
                  variant="outline"
                  size="lg"
                  className="border-white/25 bg-white/5 text-white hover:border-white/40 hover:bg-white/10 hover:text-white">
                  Contact admissions
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer
          id="contact"
          className="border-border/60 mt-16 scroll-mt-24 border-t">
          <div className="grid gap-10 py-10 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
            <div>
              <a
                href="#top"
                className="flex w-fit items-center gap-2.5 outline-none">
                <BrandMark size="sm" logoUrl={institution.logoUrl} />
                <span className="min-w-0">
                  <span className="text-muted-foreground block truncate text-[10px] font-semibold tracking-[0.18em] uppercase">
                    {institutionName}
                  </span>
                  <span className="block truncate text-sm font-semibold tracking-tight">
                    {productName}
                  </span>
                </span>
              </a>
              <p className="text-muted-foreground mt-4 max-w-sm text-sm leading-6">
                {institution.tagline ??
                  `${institutionName} official learning, admissions and campus information portal.`}
              </p>
              <div className="text-muted-foreground mt-5 space-y-2 text-sm">
                <a
                  href={`mailto:${contactEmail}`}
                  className="hover:text-foreground flex items-center gap-2 transition-colors">
                  <SiteIcon name="mail" className="h-4 w-4" />
                  {contactEmail}
                </a>
                <p className="flex items-center gap-2">
                  <SiteIcon name="map-pin" className="h-4 w-4" />
                  {institutionName} Main Campus
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-foreground text-sm font-semibold">Explore</h3>
              <ul className="text-muted-foreground mt-4 space-y-2.5 text-sm">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="hover:text-foreground transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={BLACKBOARD_URL}
                    className="hover:text-foreground transition-colors">
                    Online Blackboard
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-foreground text-sm font-semibold">
                Resources
              </h3>
              <ul className="text-muted-foreground mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href="#admissions"
                    className="hover:text-foreground transition-colors">
                    Academic calendar
                  </a>
                </li>
                <li>
                  <a
                    href="#programmes"
                    className="hover:text-foreground transition-colors">
                    Course catalogue
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="hover:text-foreground transition-colors">
                    ICT support
                  </a>
                </li>
                <li>
                  <a
                    href={`${BLACKBOARD_URL.replace(/\/$/, "")}/forgot-password`}
                    className="hover:text-foreground transition-colors">
                    Reset password
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-foreground text-sm font-semibold">Contact</h3>
              <div className="text-muted-foreground mt-4 space-y-2.5 text-sm">
                <p className="text-foreground font-medium">ICT Service Desk</p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="hover:text-foreground flex items-center gap-2 transition-colors">
                  <SiteIcon name="mail" className="h-4 w-4" />
                  {contactEmail}
                </a>
                <p className="flex items-center gap-2">
                  <SiteIcon name="clock" className="h-4 w-4" />
                  Monday – Friday, 8:00 – 17:00
                </p>
              </div>
            </div>
          </div>

          <div className="border-border/60 flex flex-col gap-3 border-t py-5 text-[11px] sm:flex-row sm:items-center sm:justify-between">
            <p>
              © 2026 {institutionName} · {productName}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={BLACKBOARD_LOGIN_URL}
                className="hover:text-foreground transition-colors hover:underline">
                Online Blackboard
              </a>
              <span aria-hidden className="bg-border h-1 w-1 rounded-full" />
              <a
                href={`${BLACKBOARD_URL.replace(/\/$/, "")}/forgot-password`}
                className="hover:text-foreground transition-colors hover:underline">
                Reset password
              </a>
              <span aria-hidden className="bg-border h-1 w-1 rounded-full" />
              <span className="inline-flex items-center gap-1">
                <SiteIcon
                  name="shield-check"
                  className="text-success h-3.5 w-3.5"
                />
                Secured sign-in
              </span>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
