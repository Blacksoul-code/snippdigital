import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-mute">Error 404</p>
      <h1 className="mt-4 font-display text-[clamp(3rem,10vw,8rem)] font-semibold uppercase leading-none tracking-[-0.04em]">
        Page not <span className="text-accent">found.</span>
      </h1>
      <p className="mt-6 max-w-md text-bone/70">The page you are looking for does not exist or has moved.</p>
      <Link href="/" className="mt-10 inline-flex h-14 items-center rounded-full bg-accent px-8 font-medium text-ink transition-colors hover:bg-bone">Back to home</Link>
    </div>
  );
}
