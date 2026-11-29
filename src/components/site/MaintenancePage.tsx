import logoUrl from "@/assets/claralign-logo.jpeg";

export function MaintenancePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6 py-10 text-foreground sm:px-8">
      <div className="w-full max-w-2xl text-center">
        <img
          src={logoUrl}
          alt="Claralign Solutions"
          width={1125}
          height={1110}
          className="mx-auto h-auto w-40 sm:w-56"
        />
        <div className="mx-auto my-6 h-px w-16 bg-border sm:my-8" aria-hidden="true" />
        <h1 className="font-serif text-4xl leading-tight tracking-tight text-primary sm:text-5xl">
          This website is currently closed.
        </h1>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Thank you for your interest in Claralign.
        </p>
      </div>
    </main>
  );
}
