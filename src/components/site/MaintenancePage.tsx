import { ArrowUpRight, Instagram } from "lucide-react";
import emblem from "@/assets/claralign-emblem.png.asset.json";

const title = "Claralign — Clarity for what’s next.";
const description = "Practical ideas, tools, and resources to make work and everyday life a little simpler.";

// Replace route-specific consulting metadata only while maintenance is enabled.
export function MaintenanceHead({ stylesheet }: { stylesheet: string }) {
  return (
    <>
      <meta charSet="utf-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content="noindex, nofollow" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <link rel="icon" type="image/png" href="/favicon.png" />
      <link rel="stylesheet" href={stylesheet} />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600&display=swap" />
    </>
  );
}

export function MaintenancePage() {
  return (
    <main className="claralign-holding flex min-h-svh flex-col bg-background px-6 py-8 text-foreground sm:px-8 sm:py-10">
      <div className="flex flex-1 items-center justify-center py-8 sm:py-12">
        <div className="w-full max-w-2xl text-center">
          <img
            src={emblem.url}
            alt="Claralign C emblem"
            width={1254}
            height={1254}
            fetchPriority="high"
            className="mx-auto size-36 object-contain sm:size-44"
          />
          <p className="mt-3 text-3xl font-medium leading-tight sm:text-4xl">Claralign</p>
          <div className="mx-auto mb-8 mt-8 h-px w-10 bg-primary" aria-hidden="true" />
          <h1 className="font-serif text-[42px] leading-[1.12] sm:text-[64px]">
            Clarity for what’s next.
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            {description}
          </p>
        </div>
      </div>
      <footer className="text-center">
        <a
          href="https://www.instagram.com/claralignhq/"
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm text-sm text-primary underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
        >
          <Instagram className="size-4 shrink-0" aria-hidden="true" />
          <span>Follow @claralignhq for updates</span>
          <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
        </a>
      </footer>
    </main>
  );
}
