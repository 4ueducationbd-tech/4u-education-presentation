import { useCallback, useEffect, useState, type ReactNode } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Database,
  Globe,
  LayoutDashboard,
  Phone,
  Sheet,
  ShieldCheck,
} from "lucide-react";

const SLIDES = 12;

export function Deck() {
  const [i, setI] = useState(0);
  const [notes, setNotes] = useState(false);

  const go = useCallback((n: number) => {
    setI(Math.max(0, Math.min(SLIDES - 1, n)));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        go(i + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        go(i - 1);
      } else if (e.key === "Home") go(0);
      else if (e.key === "End") go(SLIDES - 1);
      else if (e.key === "n" || e.key === "N") setNotes((v) => !v);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, i]);

  return (
    <div className="flex h-dvh flex-col bg-bg text-ink">
      <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-lg bg-brand-deep font-display text-xs font-extrabold text-ink">
            4U
          </span>
          <div className="leading-tight">
            <p className="font-display text-sm font-bold">4U Education</p>
            <p className="text-xs text-muted">Owner meeting · Data digitization</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNotes((v) => !v)}
            className="rounded-lg border border-line px-3 py-2 text-xs font-medium text-muted hover:text-ink"
          >
            {notes ? "Hide notes" : "Speaker notes"}
          </button>
          <span className="tabular-nums text-xs text-muted">
            {i + 1} / {SLIDES}
          </span>
        </div>
      </header>

      <main className="relative min-h-0 flex-1 overflow-y-auto">
        <div className="mx-auto flex min-h-full max-w-5xl flex-col justify-center px-5 py-8 sm:px-10">
          <Slide index={i} />
          {notes && (
            <p className="mt-6 max-w-3xl border-t border-line pt-4 text-sm leading-relaxed text-muted">
              {SPEAKER[i]}
            </p>
          )}
        </div>
      </main>

      <footer className="flex items-center justify-between gap-3 border-t border-line px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => go(i - 1)}
          disabled={i === 0}
          className="inline-flex items-center gap-1.5 rounded-lg border border-line px-3 py-2 text-sm font-medium disabled:opacity-40"
        >
          <ArrowLeft className="size-4" />
          Back
        </button>
        <div className="hidden items-center gap-1.5 sm:flex" aria-hidden>
          {Array.from({ length: SLIDES }, (_, n) => (
            <button
              key={n}
              type="button"
              onClick={() => go(n)}
              className={`h-1.5 rounded-full transition-[width] ${n === i ? "w-6 bg-brand" : "w-1.5 bg-line"}`}
              aria-label={`Go to slide ${n + 1}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(i + 1)}
          disabled={i === SLIDES - 1}
          className="inline-flex items-center gap-1.5 rounded-lg bg-brand-deep px-3 py-2 text-sm font-semibold text-ink disabled:opacity-40"
        >
          Next
          <ArrowRight className="size-4" />
        </button>
      </footer>
    </div>
  );
}

function Kicker({ children }: { children: string }) {
  return (
    <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
      {children}
    </p>
  );
}

function Slide({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <div>
          <Kicker>Owner meeting</Kicker>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">
            From scattered sheets to one operating system.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            How 4U Education organizes student and lead data, then turns the
            website + CRM prototype into a daily tool for counselors and owners.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 text-sm text-muted">
            <span className="rounded-full border border-line px-3 py-1">Dhaka & Kuala Lumpur</span>
            <span className="rounded-full border border-line px-3 py-1">25–35 minutes</span>
            <span className="rounded-full border border-line px-3 py-1">Decision, not a demo tour</span>
          </div>
        </div>
      );
    case 1:
      return (
        <div>
          <Kicker>Why we are here</Kicker>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">
            The data already exists. It just does not live in one place.
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "May intake, September intake, Facebook, WhatsApp, Event, Zisan, UK/Europe — each tab is its own world.",
              "Column names change. Stages are written differently. Phones appear in five formats.",
              "Follow-ups sit in a cell. When a counselor is busy, the date is missed.",
              "Website inquiries still land on WhatsApp. Nothing lands in a shared pipeline.",
            ].map((t) => (
              <li key={t} className="rounded-card border border-line bg-card p-4 text-sm leading-relaxed text-ink">
                {t}
              </li>
            ))}
          </ul>
        </div>
      );
    case 2:
      return (
        <div>
          <Kicker>Cost of staying on sheets</Kicker>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">What breaks today</h2>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[32rem] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-muted">
                <tr className="border-b border-line">
                  <th className="py-2 pr-4 font-medium">Problem</th>
                  <th className="py-2 pr-4 font-medium">What happens</th>
                  <th className="py-2 font-medium">Impact</th>
                </tr>
              </thead>
              <tbody className="text-ink">
                {[
                  ["Many tabs", "No single view of every lead", "Owners cannot see the real pipeline"],
                  ["Messy phones", "880…, +60…, spaces, Bangla digits", "Duplicates and failed WhatsApp"],
                  ["Loose stages", "Enrolled / Applied / NEW mixed", "Conversion numbers are not trusted"],
                  ["Remarks only", "No call or WhatsApp history", "Context is lost when staff change"],
                  ["Manual dates", "Follow-up lives in a cell", "Students drop without a chase"],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-line/80">
                    {row.map((c) => (
                      <td key={c} className="py-3 pr-4 align-top">
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    case 3:
      return (
        <div>
          <Kicker>The rule</Kicker>
          <h2 className="max-w-3xl font-display text-3xl font-bold sm:text-5xl">
            One person. One lead. Phone is the key.
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Card icon={<Database className="size-5 text-brand" />} title="One record">
              Every student and inquiry becomes a single lead, no matter which sheet or counselor first typed it.
            </Card>
            <Card icon={<Phone className="size-5 text-brand" />} title="Normalized phone">
              Numbers are cleaned to a standard form. The same phone updates the existing lead instead of creating a twin.
            </Card>
            <Card icon={<ShieldCheck className="size-5 text-brand" />} title="Nothing discarded">
              Passport, EMGS, fees, arrival, scholarship and odd columns stay attached. We do not flatten the history away.
            </Card>
          </div>
        </div>
      );
    case 4:
      return (
        <div>
          <Kicker>Standard fields</Kicker>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">What every lead always has</h2>
          <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {[
              "Full name",
              "Phone",
              "Email",
              "Country & city",
              "Level & program",
              "University / campus",
              "Source & campaign",
              "Stage",
              "Assigned counselor",
              "Next follow-up",
              "Notes",
              "Created date",
            ].map((f) => (
              <div key={f} className="flex items-center gap-2 rounded-xl border border-line bg-card px-3 py-2.5 text-sm">
                <Check className="size-4 shrink-0 text-ok" />
                {f}
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-muted">
            Extra sheet columns — passport, English, EMGS %, fees paid (RM), arrival, discount, intake, agent, last education — stay on the same record.
          </p>
        </div>
      );
    case 5:
      return (
        <div>
          <Kicker>Pipeline</Kicker>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">One stage list, used by everyone</h2>
          <ol className="mt-8 flex flex-wrap gap-2">
            {["NEW", "CONTACTED", "COUNSELING", "APPLIED", "OFFER", "VISA", "ENROLLED", "LOST"].map((s, n) => (
              <li key={s} className="flex items-center gap-2">
                <span className="rounded-full border border-line bg-card-2 px-3 py-1.5 font-display text-xs font-bold tracking-wide">
                  {n + 1}. {s}
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-card border border-line bg-card p-4 text-sm">
              <p className="font-semibold">Map old words once</p>
              <p className="mt-2 text-muted">Enrolled → ENROLLED. Applied → APPLIED. “In Malaysia” and “Arrived” stay as arrival status, not as a stage name.</p>
            </div>
            <div className="rounded-card border border-line bg-card p-4 text-sm">
              <p className="font-semibold">Every action is logged</p>
              <p className="mt-2 text-muted">Calls, WhatsApp, notes and stage changes record who, when, and what was said. Remarks stop being the only memory.</p>
            </div>
          </div>
        </div>
      );
    case 6:
      return (
        <div>
          <Kicker>Migration</Kicker>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Three phases. Sheets stay until the switch is safe.</h2>
          <ol className="mt-8 space-y-4">
            {[
              ["1 · Clean", "1–2 weeks", "Export every tab. Write one column map. Normalize phones. Deduplicate. Map stages and sources. Keep the original file as a backup."],
              ["2 · Import", "Then switch work", "May and September students come in as enrolled history. Open Facebook, WhatsApp, Event and Zisan rows become the live pipeline. Counselors work only in the CRM."],
              ["3 · Optional sync", "Until sheets retire", "If a sheet must stay for a while, new rows can flow in on a schedule or the moment a row is added. The goal is to stop opening new tabs."],
            ].map(([title, time, body]) => (
              <li key={title} className="grid gap-1 rounded-card border border-line bg-card p-4 sm:grid-cols-[10rem_1fr] sm:gap-4">
                <div>
                  <p className="font-display font-bold">{title}</p>
                  <p className="text-xs text-brand">{time}</p>
                </div>
                <p className="text-sm leading-relaxed text-muted">{body}</p>
              </li>
            ))}
          </ol>
        </div>
      );
    case 7:
      return (
        <div>
          <Kicker>The system</Kicker>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Two surfaces, one database</h2>
          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-card border border-line bg-card p-5">
              <Globe className="size-5 text-brand" />
              <h3 className="mt-3 font-display text-xl font-bold">Public website</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>Eligibility check: GPA and IELTS against partner universities.</li>
                <li>University finder, programs, visa guides.</li>
                <li>Apply form creates a lead. No more “it was only on WhatsApp.”</li>
              </ul>
            </div>
            <div className="rounded-card border border-line bg-card p-5">
              <LayoutDashboard className="size-5 text-brand" />
              <h3 className="mt-3 font-display text-xl font-bold">Owner & counselor CRM</h3>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                <li>KPIs, conversion, overdue follow-ups.</li>
                <li>Lead list, assign counselor, Kanban stages.</li>
                <li>Lead file: notes, timeline, scholarship and EMGS fields.</li>
                <li>Owner vs counselor access. Sheet import if we still need it.</li>
              </ul>
            </div>
          </div>
          <p className="mt-5 flex items-start gap-2 text-sm text-muted">
            <Sheet className="mt-0.5 size-4 shrink-0 text-warn" />
            The interactive prototype already shows this flow. It is a design we can walk, not the production system yet.
          </p>
        </div>
      );
    case 8:
      return (
        <div>
          <Kicker>From prototype to daily use</Kicker>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Yes — the HTML becomes a real system.</h2>
          <p className="mt-3 max-w-2xl text-muted">
            The file already fixes the data model, the screens, and the architecture. Production replaces mock data with a real database and logins.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[28rem] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-muted">
                <tr className="border-b border-line">
                  <th className="py-2 pr-4 font-medium">Step</th>
                  <th className="py-2 font-medium">Rough time</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Lock the column map to our real headers", "2–3 days"],
                  ["Backend, database, roles", "2–3 weeks"],
                  ["Sheet import, then stop creating new tabs", "about 1 week"],
                  ["Deploy, train counselors, migrate history", "about 1 week"],
                ].map((r) => (
                  <tr key={r[0]} className="border-b border-line/80">
                    <td className="py-3 pr-4">{r[0]}</td>
                    <td className="py-3 text-brand">{r[1]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm font-medium">Solid first version: about 6–8 weeks if CRM comes first and the public site stays simple.</p>
        </div>
      );
    case 9:
      return (
        <div>
          <Kicker>Ask today</Kicker>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">Five decisions</h2>
          <ol className="mt-8 space-y-3">
            {[
              "Approve the data model: one lead, phone as the unique key, fixed stages.",
              "Approve a one-time cleanup of current sheets. No new tabs after the cutover.",
              "Approve building the real system from the prototype — CRM first if we must sequence it.",
              "Name who owns data quality. Counselors work in the CRM, not in private sheets.",
              "Agree the timeline and what “version one” must include before go-live.",
            ].map((t, n) => (
              <li key={t} className="flex gap-3 rounded-card border border-line bg-card p-4">
                <span className="font-display text-lg font-extrabold text-brand">{n + 1}</span>
                <p className="text-sm leading-relaxed sm:text-base">{t}</p>
              </li>
            ))}
          </ol>
        </div>
      );
    case 10:
      return (
        <div>
          <Kicker>Talking close</Kicker>
          <blockquote className="max-w-3xl font-display text-2xl font-bold leading-snug sm:text-4xl">
            “This is not a fancy website. It is how we stop losing leads, give counselors a daily list, and give ownership a pipeline they can trust.”
          </blockquote>
          <p className="mt-8 max-w-2xl text-muted">
            The prototype proves the shape. The decision today is whether it becomes the operating system of 4U Education.
          </p>
        </div>
      );
    default:
      return (
        <div>
          <Kicker>Leave-behind</Kicker>
          <h2 className="font-display text-3xl font-bold sm:text-4xl">One page to keep</h2>
          <dl className="mt-8 divide-y divide-line rounded-card border border-line bg-card">
            {[
              ["Problem", "Multiple inconsistent sheets."],
              ["Solution", "One CRM and a public site that writes into it."],
              ["Data rules", "Phone unique. Fixed stages. Activity log. Extra fields kept."],
              ["Migration", "Clean, import, then switch the daily habit."],
              ["Time", "Prototype is ready. A usable v1 is about 6–8 weeks."],
              ["Ask", "Approve the model and the go-ahead to build."],
            ].map(([k, v]) => (
              <div key={k} className="grid gap-1 px-4 py-3 sm:grid-cols-[9rem_1fr] sm:items-baseline">
                <dt className="text-xs font-semibold uppercase tracking-wide text-brand">{k}</dt>
                <dd className="text-sm sm:text-base">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      );
  }
}

function Card({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: string;
}) {
  return (
    <div className="rounded-card border border-line bg-card p-4">
      {icon}
      <h3 className="mt-3 font-display text-lg font-bold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{children}</p>
    </div>
  );
}

const SPEAKER = [
  "Open by naming the meeting length and that you want a decision, not a feature tour.",
  "Walk the real tabs: May, September, Facebook, WhatsApp, Event, Zisan, UK/Europe. Say counselors update different places.",
  "Pause on phones and follow-ups. That is where enrollments leak.",
  "State the rule slowly: one person, one lead, phone is the match key. Nothing important is thrown away.",
  "These twelve fields are non-negotiable. Everything else rides along as extra data.",
  "Show the stage list. Agree we will not invent new status words in cells.",
  "Reassure them sheets are not deleted on day one. Backup first, then import, then change the habit.",
  "Point at the prototype if you have it open: website writes a lead; CRM is where counselors live.",
  "Answer the question directly: yes, the HTML can become the real system. Give the 6–8 week range, not a fake date.",
  "Read the five asks and wait. Do not fill the silence.",
  "Use this sentence, then stop.",
  "Offer to leave this last slide up while they discuss.",
];
