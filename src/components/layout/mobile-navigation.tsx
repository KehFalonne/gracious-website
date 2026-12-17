type NavigationLink = { label: string; href: string };

export function MobileNavigation({
  links,
  loginUrl,
  blackboardUrl,
}: {
  links: NavigationLink[];
  loginUrl: string;
  blackboardUrl: string;
}) {
  return (
    <details className="group relative lg:hidden">
      <summary
        className="hover:bg-surface text-foreground inline-flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md transition-colors [&::-webkit-details-marker]:hidden"
        aria-label="Toggle navigation menu"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 group-open:hidden" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
        <svg aria-hidden viewBox="0 0 24 24" className="hidden h-5 w-5 group-open:block" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="m18 6-12 12M6 6l12 12" />
        </svg>
      </summary>
      <nav
        id="landing-mobile-nav"
        aria-label="Mobile"
        className="border-border/60 absolute inset-x-0 top-10 z-20 min-w-64 border bg-white/95 px-5 py-3 shadow-lg backdrop-blur-xl dark:bg-slate-900/95"
      >
        <div className="flex flex-col gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-foreground hover:bg-surface rounded-lg px-3 py-2.5 text-sm font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="border-border/60 mt-3 flex gap-2 border-t pt-3">
          <a
            href={loginUrl}
            className="border-border text-foreground hover:bg-surface inline-flex h-10 flex-1 items-center justify-center rounded-md border px-4 text-sm font-medium transition-colors"
          >
            Sign in
          </a>
          <a
            href={blackboardUrl}
            className="bg-primary text-primary-foreground inline-flex h-10 flex-1 items-center justify-center rounded-md px-4 text-sm font-medium"
          >
            Online Blackboard
          </a>
        </div>
      </nav>
    </details>
  );
}
