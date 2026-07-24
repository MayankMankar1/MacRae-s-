const DODO_CHECKOUT_URL =
  process.env.NEXT_PUBLIC_DODO_CHECKOUT_URL || "#";

const freeFeatures = [
  "Fast mode — unlimited full-page captures",
  "Area selection — unlimited",
  "Quality mode (settle-detection) — first 3 captures",
  "Sticky header hiding, DPR-aware stitching",
];

const proFeatures = [
  "Everything in Free",
  "Quality mode — unlimited",
  "Priority fixes and new capture features",
  "Supports continued development",
];

export default function Pricing() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <p className="font-mono-ui text-[12px] uppercase tracking-widest text-text-faint">
        pricing
      </p>
      <h1 className="mt-4 max-w-xl font-display text-[36px] font-medium leading-tight text-text">
        Try the slow, careful mode. Pay only if it&rsquo;s worth it to you.
      </h1>
      <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-text-dim">
        Fast mode and area selection are free forever — no account, no limit.
        Quality mode, the settle-detection capture, is free for your first
        three uses so you can see what it actually catches.
      </p>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-bg-raised p-8">
          <h2 className="font-display text-[20px] text-text">Free</h2>
          <p className="mt-1 font-mono-ui text-[13px] text-text-faint">$0</p>
          <ul className="mt-6 space-y-3 text-[14px] leading-relaxed text-text-dim">
            {freeFeatures.map((f) => (
              <li key={f} className="flex gap-2.5">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-text-faint" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-settled/40 bg-settled-dim/30 p-8">
          <h2 className="font-display text-[20px] text-text">Pro</h2>
          <p className="mt-1 font-mono-ui text-[13px] text-settled">
            $5 / 3 months
          </p>
          <ul className="mt-6 space-y-3 text-[14px] leading-relaxed text-text-dim">
            {proFeatures.map((f) => (
              <li key={f} className="flex gap-2.5">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-settled" />
                {f}
              </li>
            ))}
          </ul>
          <a
            href={DODO_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 block rounded-full bg-settled px-5 py-3 text-center text-[14px] font-medium text-[#06201c] transition hover:brightness-110"
          >
            Get Pro
          </a>
          {DODO_CHECKOUT_URL === "#" && (
            <p className="mt-3 font-mono-ui text-[11px] text-unsettled">
              checkout link not configured — set NEXT_PUBLIC_DODO_CHECKOUT_URL
            </p>
          )}
        </div>
      </div>

      <div className="mt-14 rounded-xl border border-border-soft bg-bg-raised/50 p-6">
        <h3 className="font-display text-[16px] text-text">
          How the free limit works
        </h3>
        <p className="mt-2 text-[13.5px] leading-relaxed text-text-dim">
          The count lives in your browser&rsquo;s local extension storage.
          It resets if you reinstall the extension or switch Chrome
          profiles — it&rsquo;s a nudge toward Pro, not a hard lock. Paying
          keeps the light-touch approach possible and funds continued
          development.
        </p>
      </div>
    </section>
  );
}
