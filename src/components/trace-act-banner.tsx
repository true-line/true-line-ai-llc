// Site-wide notice opposing the TRACE Act, shown above every page.
export function TraceActBanner() {
  return (
    <div className="bg-background px-6 pt-6">
      <aside
        aria-label="TRACE Act notice"
        className="mx-auto max-w-6xl rounded-xl border border-border border-b-2 border-b-advocacy bg-card px-6 py-4 text-base leading-relaxed text-foreground"
      >
        <p>
          <strong className="font-semibold text-advocacy">
            Oppose AI regulatory capture and attacks on freedom.
          </strong>{" "}
          We voted for regulation of data centers and Big Tech’s abuse of workers—not restrictions
          on access to knowledge.{" "}
          <strong className="font-semibold">Stand against the TRACE Act. Keep AI open.</strong>
        </p>
      </aside>
    </div>
  );
}
