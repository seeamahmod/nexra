import { useMemo, useState } from "react";
import PageHero from "../components/PageHero";
import Features from "../sections/Features";
import Hub, { Console } from "../sections/Hub";
import Cta from "../sections/Cta";
import { ApprovalsPanel } from "../sections/Approvals";
import { Reveal } from "../lib/motion";
import { usePageMeta } from "../lib/meta";
import { sanitizeText } from "../lib/security";
import { agents, changelog, integrations, teams, type Team } from "../data/site";
import {
  BoltOutline18,
  CheckOutline18,
  EyeOutline18,
  HeadsetOutline18,
  LinkOutline18,
  MagnifierOutline18,
  ReceiptOutline18,
  ShieldCheckOutline18,
  SparkleGlyph18,
  TargetOutline18,
} from "../components/icons";
import { ButtonLink, Container, cx, IconTile, SectionHeader, StatusPill, type IconType } from "../components/ui";

export const teamIcon: Record<Team, { icon: IconType; tone: string; bg: string }> = {
  support: { icon: HeadsetOutline18, tone: "#3d5afe", bg: "rgba(61,90,254,0.12)" },
  finance: { icon: ReceiptOutline18, tone: "#7c5cff", bg: "rgba(124,92,255,0.12)" },
  sales: { icon: TargetOutline18, tone: "#06aed4", bg: "rgba(6,174,212,0.12)" },
  it: { icon: ShieldCheckOutline18, tone: "#f79009", bg: "rgba(247,144,9,0.12)" },
};

function HeroCtas() {
  return (
    <div className="flex flex-wrap justify-center gap-3 pt-2">
      <ButtonLink to="/signup">Start free trial</ButtonLink>
      <ButtonLink to="/demo" variant="light">
        Book a demo
      </ButtonLink>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Agents                                                              */
/* ------------------------------------------------------------------ */

export function Agents() {
  usePageMeta("Agents", "Ready-made AI agents for support, finance, sales and IT — each one connected to your tools and working inside the limits you set.");
  const [filter, setFilter] = useState<Team | "all">("all");
  const shown = filter === "all" ? teams : teams.filter((t) => t.id === filter);

  return (
    <>
      <PageHero
        eyebrow="Agents"
        title="An AI teammate for every repetitive queue"
        lead="Pick a ready-made agent, connect your tools and describe the job in plain English. It starts in shadow mode, so nothing goes live until you say so."
      >
        <HeroCtas />
      </PageHero>

      <section className="section-y bg-white">
        <Container className="flex flex-col gap-12">
          <div role="tablist" aria-label="Filter agents by team" className="no-scrollbar mx-auto flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-soft p-1">
            {([["all", "All agents"], ...teams.map((t) => [t.id, t.label])] as Array<[Team | "all", string]>).map(([id, label]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                onClick={() => setFilter(id)}
                className={cx(
                  "shrink-0 rounded-full px-5 py-2.5 text-[14px] whitespace-nowrap transition-[background-color,box-shadow,color] duration-300",
                  filter === id ? "bg-white font-semibold text-ink shadow-[0_1px_4px_rgba(15,23,51,0.1)]" : "font-medium text-body hover:text-ink",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {shown.map((team) => {
            const t = teamIcon[team.id];
            return (
              <div key={team.id} id={team.id} className="flex scroll-mt-28 flex-col gap-6">
                <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                  <div className="flex items-center gap-3">
                    <IconTile icon={t.icon} tone={t.tone} bg={t.bg} size={44} />
                    <h2 className="text-[28px] font-semibold tracking-[-0.02em]">{team.label}</h2>
                  </div>
                  <p className="max-w-[520px] text-[15px] leading-[1.6] text-body">{team.blurb}</p>
                </Reveal>
                <div className="grid gap-6 md:grid-cols-2">
                  {agents
                    .filter((a) => a.team === team.id)
                    .map((a, i) => (
                      <Reveal
                        key={a.name}
                        delay={i * 90}
                        as="article"
                        className="group flex flex-col gap-5 rounded-[24px] border border-line bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_24px_48px_rgba(15,23,51,0.08)]"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3">
                            <span className="flex size-12 items-center justify-center rounded-[14px]" style={{ background: t.bg, color: t.tone }}>
                              <SparkleGlyph18 width={22} height={22} aria-hidden="true" />
                            </span>
                            <div>
                              <h3 className="text-[20px] font-semibold">{a.name}</h3>
                              <p className="text-[14px] text-muted">{a.role}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-[22px] font-semibold tracking-[-0.02em]">{a.stat[0]}</p>
                            <p className="text-[12px] text-muted">{a.stat[1]}</p>
                          </div>
                        </div>
                        <p className="text-[15px] leading-[1.6] text-body">{a.body}</p>
                        <ul className="flex flex-wrap gap-2">
                          {a.tasks.map((task) => (
                            <li key={task} className="flex items-center gap-1.5 rounded-full bg-[#f8f8ff] px-3 py-1.5 text-[13px] font-medium text-ink">
                              <CheckOutline18 width={12} height={12} strokeWidth={2.2} aria-hidden="true" className="text-brand" />
                              {task}
                            </li>
                          ))}
                        </ul>
                      </Reveal>
                    ))}
                </div>
              </div>
            );
          })}
        </Container>
      </section>

      <Features />
      <Hub />
      <Cta />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Builder                                                             */
/* ------------------------------------------------------------------ */

const builderSteps: Array<{ title: string; body: string; icon: IconType }> = [
  { title: "Describe the job", body: "Write what the agent should do in plain English — the same way you’d brief a new teammate.", icon: SparkleGlyph18 },
  { title: "Connect your tools", body: "One-click OAuth for 120+ apps. Choose exactly which actions the agent is allowed to take.", icon: LinkOutline18 },
  { title: "Set the guardrails", body: "Spend limits, risk thresholds and what always needs a human. Change them any time.", icon: ShieldCheckOutline18 },
  { title: "Test in shadow mode", body: "The agent drafts every action against live work without executing, so you can compare.", icon: EyeOutline18 },
  { title: "Go live, gradually", body: "Switch on one action at a time. Every step is logged, explained and reversible.", icon: BoltOutline18 },
];

export function Builder() {
  usePageMeta("Builder", "Build a custom Nexra agent in plain English — connect tools, set guardrails, test in shadow mode and go live.");
  const [brief, setBrief] = useState("Refund duplicate charges automatically. Never refund more than $500 without approval. Escalate anything that mentions legal action.");
  const rules = useMemo(
    () =>
      sanitizeText(brief, 600)
        .split(/(?<=\.)\s+/)
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 5),
    [brief],
  );

  return (
    <>
      <PageHero
        eyebrow="Builder"
        title="Build an agent the way you’d brief a teammate"
        lead="No flowcharts, no code. Describe the job, connect your tools and set the limits — Nexra turns it into an agent you can test before it touches a customer."
      >
        <HeroCtas />
      </PageHero>

      <section className="section-y bg-white">
        <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="flex flex-col gap-6">
            <SectionHeader align="left" eyebrow="Try it" title="Type a policy, watch it become rules" lead="This is a live preview — edit the brief and the agent’s rule set updates instantly." />
            <label className="flex flex-col gap-2">
              <span className="text-[14px] font-semibold">Agent brief</span>
              <textarea
                value={brief}
                maxLength={600}
                onChange={(e) => setBrief(e.target.value)}
                rows={5}
                className="w-full resize-y rounded-2xl border border-line bg-white p-4 text-[15px] leading-[1.6] outline-none transition-[border-color,box-shadow] focus:border-brand focus:shadow-[0_0_0_4px_rgba(61,90,254,0.15)]"
              />
              <span className="text-right text-[12px] text-muted">{brief.length}/600</span>
            </label>
          </Reveal>
          <Reveal delay={120} className="rounded-[28px] bg-[linear-gradient(139deg,#eef1ff_0%,#f4eeff_71%)] p-4 sm:p-10">
            <div className="flex flex-col gap-3 rounded-[18px] bg-white p-5 shadow-[0_20px_50px_rgba(15,23,51,0.12)]">
              <div className="flex items-center justify-between">
                <p className="text-[16px] font-semibold">Compiled rules</p>
                <StatusPill tone="brand">Shadow mode</StatusPill>
              </div>
              {rules.length === 0 && <p className="rounded-xl bg-[#f8f8ff] p-4 text-[14px] text-muted">Start typing to generate rules…</p>}
              {rules.map((r, i) => (
                <div key={`${i}-${r}`} className="animate-fade-up flex items-start gap-3 rounded-xl bg-[#f8f8ff] px-3.5 py-3" style={{ animationDelay: `${i * 60}ms` }}>
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-semibold text-white">{i + 1}</span>
                  <p className="text-[14px] leading-[1.5] font-medium">{r}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section-y bg-[#f8f8ff]">
        <Container className="flex flex-col gap-14">
          <SectionHeader eyebrow="How it works" title="From brief to live agent in five steps" />
          <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {builderSteps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 80} className="flex flex-col gap-4 rounded-[20px] border border-line bg-white p-6">
                <div className="flex items-center justify-between">
                  <IconTile icon={s.icon} size={44} />
                  <span className="text-[13px] font-semibold text-muted">0{i + 1}</span>
                </div>
                <h3 className="text-[18px] font-semibold">{s.title}</h3>
                <p className="text-[14px] leading-[1.6] text-body">{s.body}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="flex justify-center rounded-[28px] bg-[linear-gradient(139deg,#eef1ff_0%,#f4eeff_71%)] p-4 sm:p-10">
            <Console />
          </Reveal>
          <Reveal delay={120} className="flex justify-center rounded-[28px] bg-[linear-gradient(139deg,#eef1ff_0%,#f4eeff_71%)] p-4 sm:p-10">
            <ApprovalsPanel />
          </Reveal>
        </Container>
      </section>
      <Cta />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Integrations                                                        */
/* ------------------------------------------------------------------ */

export function Integrations() {
  usePageMeta("Integrations", "Connect Nexra agents to 120+ tools including Zendesk, Stripe, Salesforce, Slack and Okta — or bring your own with webhooks.");
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const categories = ["All", ...Array.from(new Set(integrations.map((i) => i.category)))];
  const query = sanitizeText(q, 60).toLowerCase();
  const list = integrations.filter((i) => (cat === "All" || i.category === cat) && i.name.toLowerCase().includes(query));

  return (
    <>
      <PageHero eyebrow="Integrations" title="Works with the tools you already use" lead="120+ native integrations with granular, per-action permissions — plus a REST API and webhooks for everything else." />
      <section className="section-y bg-white">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <label className="flex w-full items-center gap-2 rounded-full border border-line bg-white px-5 transition-[border-color,box-shadow] focus-within:border-brand focus-within:shadow-[0_0_0_4px_rgba(61,90,254,0.15)] lg:max-w-[360px]">
              <MagnifierOutline18 width={16} height={16} aria-hidden="true" className="text-muted" />
              <span className="sr-only">Search integrations</span>
              <input
                type="search"
                value={q}
                maxLength={60}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search integrations"
                className="h-12 w-full bg-transparent text-[15px] outline-none placeholder:text-muted"
              />
            </label>
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={cat === c}
                  onClick={() => setCat(c)}
                  className={cx(
                    "shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors",
                    cat === c ? "border-brand bg-brand text-white" : "border-line bg-white text-body hover:border-brand/40",
                  )}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
          <p className="text-[14px] text-muted" aria-live="polite">
            {list.length} integration{list.length === 1 ? "" : "s"}
          </p>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {list.map((it) => (
              <li
                key={it.name}
                className="group flex items-center gap-3.5 rounded-[18px] border border-line bg-white p-4 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_12px_28px_rgba(15,23,51,0.06)]"
              >
                <span aria-hidden="true" className="bg-brand-gradient flex size-11 shrink-0 items-center justify-center rounded-xl text-[16px] font-semibold text-white">
                  {it.name.charAt(0)}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-semibold">{it.name}</p>
                  <p className="text-[13px] text-muted">{it.category}</p>
                </div>
              </li>
            ))}
          </ul>
          {list.length === 0 && (
            <div className="rounded-[20px] border border-dashed border-line p-10 text-center">
              <p className="text-[16px] font-semibold">No matches</p>
              <p className="mt-1 text-[14px] text-body">Use webhooks and the REST API to connect anything that’s not listed.</p>
            </div>
          )}
        </Container>
      </section>
      <Cta />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Changelog                                                           */
/* ------------------------------------------------------------------ */

export function Changelog() {
  usePageMeta("Changelog", "New features, improvements and fixes shipped to Nexra.");
  const tone = { New: "brand", Improved: "green", Fixed: "amber" } as const;
  return (
    <>
      <PageHero eyebrow="Changelog" title="What’s new in Nexra" lead="We ship every week. Here are the highlights." />
      <section className="section-y bg-white">
        <Container>
          <ol className="relative mx-auto flex max-w-[860px] flex-col gap-12 border-l border-line pl-8 sm:pl-12">
            {changelog.map((c, i) => (
              <Reveal as="li" key={c.version} delay={i * 60} className="relative">
                <span aria-hidden="true" className="absolute top-1.5 -left-[39px] size-3.5 rounded-full border-[3px] border-white bg-brand shadow-[0_0_0_1px_#e6e9f2] sm:-left-[55px]" />
                <div className="flex flex-wrap items-center gap-3 text-[14px] text-muted">
                  <time>{c.date}</time>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-ink">{c.version}</span>
                  <StatusPill tone={tone[c.tag]}>{c.tag}</StatusPill>
                </div>
                <h2 className="mt-3 text-[24px] font-semibold tracking-[-0.02em]">{c.title}</h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-[15px] text-body">
                      <CheckOutline18 width={16} height={16} strokeWidth={2} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>
      <Cta />
    </>
  );
}
