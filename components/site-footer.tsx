import Link from "next/link";
import { nav, site, socialProfiles } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-navy text-paper">
      <div className="wrap grid gap-10 py-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-heading text-2xl">{site.name}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-paper/75">
            AI expert with RPA and technology. Thirty-three years in sales and
            marketing, digital marketing, process re-engineering and operations.
          </p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper/60">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center text-paper/85 hover:text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-paper/60">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a
                href={`tel:${site.phoneTel}`}
                className="inline-flex min-h-11 items-center hover:text-white"
              >
                {site.phoneDisplay}
              </a>
            </li>
            {socialProfiles.map((profile) => (
              <li key={profile.href}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="inline-flex min-h-11 items-center hover:text-white"
                >
                  {profile.label}
                  {profile.note === "Personal" ? (
                    <span className="ml-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-paper/80">
                      Personal
                    </span>
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-5 font-mono text-xs text-paper/60 sm:flex-row sm:justify-between">
          <span>© 2026 Amit Garga</span>
          <span>Consultation is offered in a personal capacity.</span>
        </div>
      </div>
    </footer>
  );
}
