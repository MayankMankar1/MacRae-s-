import Link from "next/link";
import SettlePanel from "./components/SettlePanel";

export default function Home() {
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="mx-auto flex max-w-5xl flex-col-reverse items-center gap-12 px-6 pb-20 pt-14 lg:flex-row lg:items-center lg:pt-24">
        <div className="flex-1">
          <p className="font-mono-ui text-[12px] uppercase tracking-widest text-text-faint">
            a Chrome extension
          </p>
          <h1 className="mt-4 max-w-xl font-display text-[40px] font-medium leading-[1.1] tracking-tight text-text sm:text-[52px]">
            Screenshots shouldn&rsquo;t capture a page that&rsquo;s still loading.
          </h1>
          <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-text-dim">
            Most full-page screenshot tools scroll and shoot on a fixed timer.
            This one watches the page&rsquo;s layout, network requests, and
            animations, and only takes the picture once they&rsquo;ve actually
            gone still.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#install"
              className="rounded-full bg-settled px-6 py-3 text-[14px] font-medium text-[#06201c] transition hover:brightness-110"
            >
              Add to Chrome — free
            </a>
            <a
              href="#how-it-works"
              className="font-mono-ui text-[13px] text-text-dim underline decoration-border underline-offset-4 hover:text-text"
            >
              see how it decides
            </a>
          </div>
        </div>
        <div className="flex flex-1 justify-center lg:justify-end">
          <SettlePanel />
        </div>
      </section>

      {/* ---------- The problem ---------- */}
      <section className="border-t border-border-soft bg-bg-raised/40">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="max-w-xl font-display text-[28px] font-medium leading-tight text-text">
            A fixed delay doesn&rsquo;t know if the page is ready. Only the page knows that.
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-unsettled/25 bg-unsettled-dim/30 p-6">
              <p className="font-mono-ui text-[11px] uppercase tracking-widest text-unsettled">
                timer-based capture
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-text-dim">
                <li>— scrolls, waits ~200ms, shoots</li>
                <li>— catches CSS transitions mid-motion</li>
                <li>— lazy images still show placeholders</li>
                <li>— sticky headers repeat down the page</li>
              </ul>
            </div>
            <div className="rounded-xl border border-settled/25 bg-settled-dim/40 p-6">
              <p className="font-mono-ui text-[11px] uppercase tracking-widest text-settled">
                settle-detection capture
              </p>
              <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-text-dim">
                <li>— scrolls, watches three live signals</li>
                <li>— waits for animations to finish</li>
                <li>— waits for images and fetches to land</li>
                <li>— hides sticky headers after the first frame</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how-it-works" className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="font-display text-[28px] font-medium text-text">How it decides</h2>
        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-text-dim">
          Three checks run in parallel at every scroll position. Capture only
          fires once all three agree — or a max-wait timeout is hit, so a page
          with a permanent spinner can&rsquo;t stall the whole thing.
        </p>
        <ol className="mt-10 grid gap-8 sm:grid-cols-3">
          {[
            {
              n: "01",
              title: "Scroll",
              body: "Jumps to the next section instantly — no smooth-scroll animation to wait out.",
            },
            {
              n: "02",
              title: "Watch",
              body: "A mutation observer, wrapped fetch/XHR calls, and the Web Animations API all report back until they've stayed quiet for a full beat.",
            },
            {
              n: "03",
              title: "Capture",
              body: "Only then does it screenshot that section — then stitches every section into one image, accounting for device pixel ratio.",
            },
          ].map((step) => (
            <li key={step.n}>
              <span className="font-mono-ui text-[13px] text-settled">{step.n}</span>
              <h3 className="mt-2 font-display text-[19px] text-text">{step.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-text-dim">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Modes ---------- */}
      <section className="border-t border-border-soft bg-bg-raised/40">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="font-display text-[28px] font-medium text-text">Two modes, your call</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-bg p-6">
              <h3 className="font-display text-[18px] text-text">Quality</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-text-dim">
                Full settle-detection on every section. Slower, but it&rsquo;s
                the mode built to actually catch a fully-loaded page.
              </p>
            </div>
            <div className="rounded-xl border border-border bg-bg p-6">
              <h3 className="font-display text-[18px] text-text">Fast</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-text-dim">
                A fixed, adjustable delay between scrolls — for when you
                already know the page loads quickly and just want speed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Pricing teaser ---------- */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-border bg-bg-raised p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-[24px] text-text">
              Quality mode is free for your first 3 captures.
            </h2>
            <p className="mt-2 max-w-md text-[14px] leading-relaxed text-text-dim">
              Fast mode and area selection stay free and unlimited, always.
            </p>
          </div>
          <Link
            href="/pricing"
            className="shrink-0 rounded-full border border-settled/40 bg-settled/10 px-5 py-2.5 font-mono-ui text-[13px] text-settled hover:bg-settled/15"
          >
            see pricing →
          </Link>
        </div>
      </section>

      {/* ---------- Install ---------- */}
      <section id="install" className="border-t border-border-soft">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="font-display text-[28px] font-medium text-text">
            Stop shipping half-loaded screenshots.
          </h2>
          <a
            href="#"
            className="mt-8 inline-block rounded-full bg-settled px-7 py-3.5 text-[14px] font-medium text-[#06201c] transition hover:brightness-110"
          >
            Add to Chrome — free
          </a>
          <p className="mt-3 font-mono-ui text-[11px] text-text-faint">
            Chrome, Edge, and other Chromium browsers · Manifest V3
          </p>
        </div>
      </section>
    </>
  );
}
