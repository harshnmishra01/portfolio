import { ArrowUp } from "lucide-react";
import { nav, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-10 border-t border-line bg-paper-2/70">
      <div className="container-x flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-[clamp(3rem,9vw,7rem)] leading-[0.85] tracking-tight text-ink">
            Harsh<span className="text-signal">.</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-3">
            {site.tagline} Built with Next.js, Tailwind CSS and Motion. Every fact here is from my résumé or my public repositories.
          </p>
        </div>
        <div className="flex flex-col gap-6 md:items-end">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {nav.map((n) => (
                <li key={n.id}>
                  <a href={`#${n.id}`} className="text-ink-2 underline-offset-4 hover:text-ink hover:underline">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-4 text-sm text-ink-3">
            <span>© {year} {site.name}</span>
            <a
              href="#top"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line-2 bg-card px-4 text-ink-2 transition-colors hover:border-ink hover:text-ink"
            >
              <ArrowUp size={14} aria-hidden /> Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
