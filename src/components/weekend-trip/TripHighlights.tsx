interface TripHighlightsProps {
  highlights: string[];
}

export function TripHighlights({ highlights }: TripHighlightsProps) {
  if (highlights.length === 0) {
    return null;
  }

  return (
    <section aria-label="Trip highlights" className="mt-9 sm:mt-10">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-5 w-1.5 shrink-0 rounded-full bg-[#1769AA]"
        />
        <h2 className="text-lg font-bold text-[#171717] sm:text-xl">
          Trip highlights
        </h2>
      </div>

      <ul className="mt-4 space-y-3">
        {highlights.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#171717]/90"
          >
            <span
              aria-hidden="true"
              className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#171717]"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
