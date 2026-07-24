export const metadata = { title: "Refund Policy — Full Page Capture" };

export default function RefundPolicy() {
  return (
    <section className="mx-auto max-w-2xl px-6 py-20">
      <p className="font-mono-ui text-[11px] uppercase tracking-widest text-unsettled">
        template — review before publishing
      </p>
      <h1 className="mt-3 font-display text-[32px] font-medium text-text">
        Refund Policy
      </h1>
      <p className="mt-2 font-mono-ui text-[12px] text-text-faint">
        Last updated: [date]
      </p>

      <div className="prose-content mt-10 space-y-6 text-[14.5px] leading-relaxed text-text-dim">
        <p>
          If Pro doesn&rsquo;t work the way you expected, email [your support
          email] within [14] days of purchase and we&rsquo;ll issue a full
          refund, no questions asked.
        </p>
        <p>
          Refunds are processed through [Dodo Payments / Lemon Squeezy] and
          typically appear back on your original payment method within [5–10
          business days], depending on your bank or card issuer.
        </p>
        <p>
          Since this is a one-time / short-cycle purchase rather than an
          ongoing subscription, there&rsquo;s nothing to &ldquo;cancel&rdquo;
          — Pro access simply doesn&rsquo;t renew unless you purchase again.
        </p>
      </div>
    </section>
  );
}
