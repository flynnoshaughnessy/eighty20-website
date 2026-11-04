import Link from "next/link";
import { site } from "@/config/site";
import { questions } from "@/content/questions";
import { Logo } from "@/components/Logo";

export function SnapshotHeader() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:h-[72px] sm:px-6">
        <Link href="/" className="rounded-sm" aria-label={`${site.name} home`}>
          <Logo variant="dark" width={150} preload className="w-[128px] sm:w-[150px]" />
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 text-[15px] font-semibold text-muted hover:text-ink"
        >
          {questions.ui.exit}
          <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 4l8 8M12 4l-8 8" />
          </svg>
        </Link>
      </div>
    </header>
  );
}
