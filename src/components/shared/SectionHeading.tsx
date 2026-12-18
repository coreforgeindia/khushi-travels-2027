import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  actionLabel?: string;
  actionHref?: string;
  className?: string;
}

export function SectionHeading({
  title,
  actionLabel,
  actionHref,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
        className
      )}
    >
      <div className="flex items-center gap-3 sm:gap-3.5">
        {/* Brand blue vertical accent indicator */}
        <span
          aria-hidden="true"
          className="h-7 w-1.5 shrink-0 rounded-full bg-[#1769AA] sm:h-8 lg:h-9"
        />
        <h2 className="text-2xl leading-tight font-bold tracking-tight text-[#171717] sm:text-3xl lg:text-[2rem]">
          {title}
        </h2>
      </div>

      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className="inline-flex min-h-[44px] items-center gap-1.5 self-start text-sm font-semibold text-[#1769AA] transition-colors hover:text-[#103B63] sm:self-auto"
        >
          <span>{actionLabel}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
