import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import heroMath from "@/assets/hero-math.jpg";

const STUDENT_FEEDBACK_URL = "https://docs.google.com/forms/d/1d4rkwxclHnzyoEi89CLobsJsAUALfWFo-2JObVESGOg/viewform";
const TEACHER_FEEDBACK_URL = "https://docs.google.com/forms/d/1FBMx_rAUhJpq8kIkSACDfONo93pUOZpwa399y_wBu3E/viewform";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Problem />
      <How />
      <Sample />
      <Founder />
      <Manifesto />
      <CTA />
      <Footer />
    </div>
  );
}

function LemmaMark() {
  return (
    <span
      aria-hidden
      className="grid h-8 w-8 place-items-center rounded-md bg-primary font-display text-primary-foreground"
    >
      <span className="text-base italic">ℓ</span>
    </span>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <LemmaMark />
          <span className="font-display text-xl font-semibold tracking-tight">Lemma</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#how" className="hover:text-foreground">How it works</a>
          <a href="#sample" className="hover:text-foreground">Sample problem</a>
          <a href="#mission" className="hover:text-foreground">Mission</a>
        </nav>
        <a
          href="/train"
          className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          Try the trainer
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 grid-paper opacity-70" aria-hidden />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-28">
        <div className="flex flex-col justify-center">
          <h1 className="font-display text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Competition math,{" "}
            <em className="italic text-amber">open</em> to everyone.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            The training ground that used to live inside elite prep schools: AMC, AIME,
            MATHCOUNTS, and MOEMS practice with adaptive problems, worked solutions, and AI-guided hints.
            Free, forever, with no signup.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="/train"
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Try the trainer →
            </a>
            <a
              href="#sample"
              className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              See a sample problem
            </a>
          </div>
          <dl className="mt-14 grid max-w-2xl grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-[auto_1fr] border-t border-border pt-8">
            {[
              ["AMC · AIME · MATHCOUNTS · MOEMS", "Contest-grade problems"],
              ["$0 · No signup", "Free for every student"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="font-display text-xl font-semibold">
                  {k}
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-2xl bg-amber-soft/40 blur-2xl" aria-hidden />
          <figure className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-paper)]">
            <img
              src={heroMath}
              alt="Handwritten geometry proofs, series identities, and Fibonacci spiral in navy ink on cream paper"
              width={1600}
              height={1200}
              className="h-full w-full object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = ["AMC 8", "AMC 10", "AMC 12", "AIME", "MATHCOUNTS", "MOEMS"];
  return (
    <div className="border-y border-border bg-secondary/60 py-5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
        <span className="text-foreground/70">Preparing for</span>
        {items.map((i) => (
          <span key={i}>{i}</span>
        ))}
      </div>
    </div>
  );
}

function Problem() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-12">
        
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-amber">§ 01 · The gap</p>
          <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight sm:text-5xl">
            No student should be priced out of loving a hard problem.
          </h2>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <p className="text-lg leading-relaxed text-muted-foreground">
            Competition math has become an arms race of paid coaches, private classes, and
            summer programs that can cost thousands of dollars. A curious kid with an internet connection can find last
            year&apos;s AMC in a PDF, try three problems alone, and quit.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Lemma is the coach and the practice room, free. It generates fresh problems at your
            level, gives you a nudge when you&apos;re stuck, and shows the elegant solution
            when you&apos;re done, the way a good teammate would.
          </p>
        </div>
      </div>
    </section>
  );
}

function How() {
    const steps = [
    {
      k: "i",
      title: "Choose your problem",
      body: "Pick a contest, a topic, and a difficulty, from AMC 8 warm-ups to late AIME.",
    },
    {
      k: "ii",
      title: "Work it, timed",
      body: "Answer in the real contest format, with a running timer for real contest pacing.",
    },
    {
      k: "iii",
      title: "Hint, then submit",
      body: "Stuck? Ask for a hint. Then enter your answer and get instant feedback on whether you got it right.",
    },
    {
      k: "iv",
      title: "Review the solution",
      body: "Every problem comes with a full worked solution, so you learn the technique, not just the answer.",
    },
  ];
  return (
    <section id="how" className="border-t border-border bg-secondary/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            § 02 · How it works
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
            Four steps. One loop.
          </h2>
        </div>
        <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.k} className="flex flex-col bg-card p-8">
              <span className="font-mono text-xs uppercase tracking-widest text-amber">{s.k}.</span>
              <h3 className="mt-3 font-display text-2xl">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Sample() {
  const [showSolution, setShowSolution] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const choices: [string, string][] = [
    ["A", "12"],
    ["B", "24"],
    ["C", "36"],
    ["D", "48"],
    ["E", "72"],
  ];
  const [picked, setPicked] = useState<string | null>(null);
  const [verdict, setVerdict] = useState<null | "correct" | "wrong">(null);

  const check = (e: React.FormEvent) => {
    e.preventDefault();
    if (!picked) return;
    setVerdict(picked === "C" ? "correct" : "wrong");
  };

  return (
    <section id="sample" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-amber">§ 03 · A taste</p>
          <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
            A taste of what's inside.
          </h2>
          <p className="mt-6 text-muted-foreground">
            Every card in Lemma looks like this. Pick an answer, or tap for a hint if you get stuck.
          </p>
          <a
            href="/train"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90"
          >
            Try the full trainer →
          </a>
        </div>
        <div className="lg:col-span-8">
          <article className="rounded-2xl border border-border bg-card shadow-[var(--shadow-paper)]">
            <header className="flex items-center justify-between border-b border-border px-6 py-4">
              <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                <span className="whitespace-nowrap rounded-full bg-amber-soft/60 px-2 py-0.5 text-ink">AMC 8</span>
                <span>Algebra · Early (#1–10)</span>
              </div>
              <span className="font-mono text-xs text-muted-foreground">#00023</span>
            </header>
            <div className="rule-line px-6 py-8">
              <p className="font-serif text-xl leading-relaxed">
                Maya has 3 times as many stickers as Leo. After Maya gives Leo 12 stickers, they
                have the same number. How many stickers did Maya have at the start?
              </p>
              <form onSubmit={check} className="mt-6">
                <div role="radiogroup" aria-label="Answer choices" className="flex flex-wrap gap-3">
                  {choices.map(([letter, value]) => (
                    <button
                      key={letter}
                      type="button"
                      role="radio"
                      aria-checked={picked === letter}
                      onClick={() => {
                        setPicked(letter);
                        setVerdict(null);
                      }}
                      className={`flex items-center gap-3 rounded-full border px-4 py-2 text-sm transition ${
                        picked === letter
                          ? "border-primary bg-secondary"
                          : "border-border bg-background hover:bg-secondary"
                      }`}
                    >
                      <span
                        className={`grid h-6 w-6 place-items-center rounded-full border font-mono text-xs ${
                          picked === letter
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border"
                        }`}
                      >
                        {letter}
                      </span>
                      <span className="font-mono">{value}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={!picked}
                  className="mt-4 rounded-full bg-amber px-5 py-2 text-sm font-medium text-ink transition hover:opacity-90 disabled:opacity-50"
                >
                  Submit
                </button>
              </form>
              {verdict && (
                <p
                  role="status"
                  className={`mt-4 rounded-xl border px-4 py-3 text-sm font-medium ${
                    verdict === "correct"
                      ? "border-border bg-secondary/60 text-foreground"
                      : "border-destructive/40 text-destructive"
                  }`}
                >
                  {verdict === "correct"
                    ? "✓ Correct. The answer is (C) 36."
                    : "✗ Not quite. Try again, take a hint, or reveal the solution."}
                </p>
              )}
              {showHint && !showSolution && (
                <div className="mt-6 rounded-xl border border-border bg-secondary/50 px-5 py-4 font-serif text-base leading-relaxed text-muted-foreground">
                  <p className="mb-2 font-mono text-xs uppercase tracking-widest text-amber">Hint</p>
                  <p>
                    Let Leo start with <span className="font-mono">x</span> stickers. How many does
                    Maya start with, in terms of <span className="font-mono">x</span>? Then write what
                    each has after the gift, and set those equal.
                  </p>
                </div>
              )}
              {showSolution && (
                <div className="mt-6 border-t border-border pt-6 font-serif text-base leading-relaxed text-muted-foreground">
                  <p className="font-mono text-xs uppercase tracking-widest text-amber mb-3">
                    Solution
                  </p>
                  <p>
                    Let Leo start with <span className="font-mono">x</span> stickers, so Maya starts
                    with <span className="font-mono">3x</span>. After the gift, Maya has{" "}
                    <span className="font-mono">3x − 12</span> and Leo has{" "}
                    <span className="font-mono">x + 12</span>.
                  </p>
                  <p className="mt-3">
                    Setting them equal: <span className="font-mono">3x − 12 = x + 12</span>, so{" "}
                    <span className="font-mono">2x = 24</span> and{" "}
                    <span className="font-mono">x = 12</span>.
                  </p>
                  <p className="mt-3">
                    Maya started with <span className="font-mono">3 · 12 = 36</span> stickers.
                  </p>
                  <p className="mt-3 font-medium text-foreground">Answer: (C) 36</p>
                </div>
              )}
            </div>
            <footer className="flex flex-wrap gap-3 border-t border-border px-6 py-4">
              <button
                onClick={() => setShowHint((h) => !h)}
                className="rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:bg-secondary"
              >
                {showHint ? "Hide hint" : "Hint"}
              </button>
              <button
                onClick={() => setShowSolution((s) => !s)}
                className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
              >
                {showSolution ? "Hide solution" : "Reveal solution"}
              </button>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}

function Founder() {
  const creds = [
    ["6×", "AIME Qualifier (2021–2026)"],
    ["Perfect", "AMC 8 Score (2022), top ~131 nationally"],
    ["3×", "Indiana MATHCOUNTS State team champion"],
  ];
  return (
    <section id="founder" className="border-t border-border bg-secondary/40 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-widest text-amber">
            § 04 · Who&apos;s building this
          </p>
          <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
            A note from the founder.
          </h2>
        </div>
        <div className="lg:col-span-8">
          <article className="rounded-2xl border border-border bg-card p-8 shadow-[var(--shadow-paper)] sm:p-10">
            <div className="flex items-center gap-4">
              <div
                aria-hidden
                className="grid h-14 w-14 place-items-center rounded-full bg-primary font-display text-2xl text-primary-foreground"
              >
                JP
              </div>
              <div>
                <p className="font-display text-xl">Justin Puno</p>
                <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Founder
                </p>
              </div>
            </div>
            <p className="mt-6 font-serif text-lg leading-relaxed text-foreground">
              I qualified for the AIME six years running and got a perfect score on the AMC 8 in
              2022. What I noticed along the way is that the biggest barrier to competition math
              isn&apos;t talent. It&apos;s <em>cost</em>. Coaches, camps, and problem books add
              up fast. Lemma is the tool I wish existed when I was starting out: unlimited
              practice, smart hints, and clean solutions, free for anyone who wants to try a
              hard problem.
            </p>
            <dl className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-3">
              {creds.map(([k, v]) => (
                <div key={v}>
                  <dt className="font-display text-2xl font-semibold">{k}</dt>
                  <dd className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section id="mission" className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto max-w-5xl px-6 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-amber">§ 05 · Mission</p>
        <blockquote className="mt-6 font-display text-3xl leading-snug tracking-tight sm:text-4xl lg:text-5xl">
          &ldquo;Anyone can fall in love with a hard problem. They just need a place to start.&rdquo;
        </blockquote>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.3em] text-primary-foreground/60">
          Lemma is free for students. Always.
        </p>
      </div>
    </section>
  );
}

function CTA() {
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (submitted) {
      const fadeTimer = setTimeout(() => setFading(true), 2000);
      const resetTimer = setTimeout(() => {
        setSubmitted(false);
        setFading(false);
        setFeedback("");
      }, 3000);
      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(resetTimer);
      };
    }
  }, [submitted]);

  return (
    <section id="feedback" className="mx-auto max-w-4xl px-6 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-widest text-amber">§ 06 · Feedback</p>
      <h2 className="mt-4 font-display text-4xl tracking-tight sm:text-5xl">
        Let us know what you think.
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
        Tell us what's confusing, what's missing, or what you'd want next.
      </p>
      {submitted ? (
        <p
          className={`mx-auto mt-8 max-w-md font-medium text-foreground transition-opacity duration-1000 ${
            fading ? "opacity-0" : "opacity-100"
          }`}
        >
          Thanks, got it. ✓
        </p>
      ) : (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setSending(true);
            setError(false);
            try {
              const res = await fetch("/api/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: feedback }),
              });
              if (!res.ok) throw new Error("failed");
              setSubmitted(true);
            } catch {
              setError(true);
            } finally {
              setSending(false);
            }
          }}
          className="mx-auto mt-8 flex max-w-md flex-col gap-3"
        >
          <label htmlFor="feedback" className="sr-only">
            Feedback
          </label>
          <textarea
            id="feedback"
            required
            rows={4}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="What should we build next?"
            className="rounded-2xl border border-border bg-card px-5 py-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-amber"
          />
          <button
            type="submit"
            disabled={sending}
            className="rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
          >
            {sending ? "Sending…" : "Send feedback"}
          </button>
          {error && (
            <p className="text-sm text-destructive">
              Something went wrong. Try again in a moment.
            </p>
          )}
        </form>
      )}
      <p className="mx-auto mt-8 max-w-md text-sm text-muted-foreground">
        Want to say more? Take the{" "}
        <a
          href={STUDENT_FEEDBACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline underline-offset-4 hover:text-amber"
        >
          student survey
        </a>{" "}
        or the{" "}
        <a
          href={TEACHER_FEEDBACK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-foreground underline underline-offset-4 hover:text-amber"
        >
          teacher survey
        </a>
        .
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row">
        <div className="flex items-center gap-2">
          <LemmaMark />
          <span>© {new Date().getFullYear()} Lemma. A student project. · <a href="/privacy" className="underline hover:text-foreground">Privacy policy</a> · <a href={STUDENT_FEEDBACK_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Student feedback</a> · <a href={TEACHER_FEEDBACK_URL} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">Teacher feedback</a></span>
        </div>
        <div className="font-mono text-xs uppercase tracking-widest">
          Made for the kid who loves problem 25.
        </div>
      </div>
    </footer>
  );
}
