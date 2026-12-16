import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="container-x grid min-h-dvh place-content-center py-24 text-center">
      <p className="label">404 · route not found</p>
      <h1 className="mt-6 font-display text-[clamp(3rem,10vw,7rem)] leading-none text-ink">
        Nothing runs here<span className="text-signal">.</span>
      </h1>
      <p className="mx-auto mt-6 max-w-md text-lg text-ink-2">The page you were looking for doesn&apos;t exist, or it moved.</p>
      <Link
        href="/"
        className="mx-auto mt-10 inline-flex h-12 items-center gap-2 rounded-full border border-signal bg-signal-50 px-6 font-medium text-signal-ink transition-colors hover:bg-signal-100"
      >
        <ArrowLeft size={17} aria-hidden /> Back to the portfolio
      </Link>
    </main>
  );
}
