import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Cta from "../sections/Cta";
import { Reveal } from "../lib/motion";
import { usePageMeta } from "../lib/meta";
import { sanitizeText } from "../lib/security";
import { docSections, posts, statusComponents, teams, templates, type Team } from "../data/site";
import { ArrowLeftOutline18, ArrowRightOutline18, CheckOutline18, ClockOutline18, MagnifierOutline18 } from "../components/icons";
import { ButtonLink, Container, cx, IconTile, StatusPill } from "../components/ui";
import { teamIcon } from "./Product";
import NotFoundView from "./NotFoundView";

/* ------------------------------------------------------------------ */
/* Docs                                                                */
/* ------------------------------------------------------------------ */

export function Docs() {
  usePageMeta("Docs", "Guides and reference for building, connecting and running Nexra agents.");
  const [q, setQ] = useState("");
  const query = sanitizeText(q, 60).toLowerCase();
  const list = docSections
    .map((s) => ({ ...s, links: s.links.filter((l) => !query || l.toLowerCase().includes(query) || s.title.toLowerCase().includes(query)) }))
    .filter((s) => s.links.length > 0);

  return (
    <>
      <PageHero eyebrow="Docs" title="Everything you need to build with Nexra" lead="Guides, concepts and API reference — from your first agent to enterprise rollout.">
        <label className="mx-auto mt-2 flex w-full max-w-[560px] items-center gap-2.5 rounded-full border border-line bg-white px-5 shadow-[0_8px_24px_rgba(15,23,51,0.06)] transition-[border-color,box-shadow] focus-within:border-brand focus-within:shadow-[0_0_0_4px_rgba(61,90,254,0.15)]">
          <MagnifierOutline18 width={18} height={18} aria-hidden="true" className="text-muted" />
          <span className="sr-only">Search the docs</span>
          <input
            type="search"
            value={q}
            maxLength={60}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the docs"
            className="h-14 w-full bg-transparent text-[16px] outline-none placeholder:text-muted"
          />
        </label>
      </PageHero>
      <section className="section-y bg-white">
        <Container>
          {list.length === 0 ? (
            <p className="text-center text-[16px] text-body">No results for “{query}”.</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {list.map((s, i) => (
                <Reveal key={s.title} delay={(i % 3) * 80} className="flex flex-col gap-4 rounded-[24px] border border-line bg-white p-7">
                  <h2 className="text-[20px] font-semibold">{s.title}</h2>
                  <p className="text-[15px] leading-[1.6] text-body">{s.body}</p>
                  <ul className="flex flex-col gap-1">
                    {s.links.map((l) => (
                      <li key={l}>
                        <Link
                          to="/docs"
                          className="group -mx-3 flex items-center justify-between rounded-xl px-3 py-2 text-[15px] font-medium text-ink transition-colors hover:bg-[#f8f8ff] hover:text-brand"
                        >
                          {l}
                          <ArrowRightOutline18 width={14} height={14} aria-hidden="true" className="opacity-0 transition-[opacity,transform] group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          )}
        </Container>
      </section>
      <section className="section-y bg-[#f8f8ff]">
        <Container className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-4">
            <h2 className="h-section">REST API & webhooks</h2>
            <p className="lead">Trigger agents from your own systems, stream task events and add custom actions — with scoped API keys and signed webhooks.</p>
          </Reveal>
          <Reveal delay={120} className="overflow-hidden rounded-[20px] bg-ink p-6 text-[13px] leading-[1.7] text-[#c9d1ff] shadow-panel">
            <pre className="overflow-x-auto font-mono">
              <code>{`curl https://api.nexra.example/v1/tasks \\
  -H "Authorization: Bearer $NEXRA_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent": "atlas",
    "input": { "ticket_id": "48213" },
    "mode": "shadow"
  }'`}</code>
            </pre>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Templates                                                           */
/* ------------------------------------------------------------------ */

export function Templates() {
  usePageMeta("Templates", "Ready-made agent templates for support, finance, sales and IT — live in minutes.");
  const [team, setTeam] = useState<Team | "all">("all");
  const list = templates.filter((t) => team === "all" || t.team === team);
  return (
    <>
      <PageHero eyebrow="Templates" title="Start from a template, live in minutes" lead="Battle-tested agent templates built from thousands of real deployments. Customise anything." />
      <section className="section-y bg-white">
        <Container className="flex flex-col gap-10">
          <div className="no-scrollbar mx-auto flex max-w-full gap-2 overflow-x-auto">
            {([["all", "All"], ...teams.map((t) => [t.id, t.label])] as Array<[Team | "all", string]>).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={team === id}
                onClick={() => setTeam(id)}
                className={cx(
                  "shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors",
                  team === id ? "border-brand bg-brand text-white" : "border-line bg-white text-body hover:border-brand/40",
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {list.map((t, i) => {
              const ti = teamIcon[t.team];
              return (
                <Reveal
                  key={t.name}
                  delay={(i % 3) * 80}
                  as="article"
                  className="group flex flex-col gap-4 rounded-[24px] border border-line bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_20px_40px_rgba(15,23,51,0.07)]"
                >
                  <div className="flex items-center justify-between">
                    <IconTile icon={ti.icon} tone={ti.tone} bg={ti.bg} size={44} />
                    <span className="flex items-center gap-1.5 text-[13px] text-muted">
                      <ClockOutline18 width={14} height={14} aria-hidden="true" /> {t.setup} setup
                    </span>
                  </div>
                  <h2 className="text-[19px] font-semibold">{t.name}</h2>
                  <p className="flex-1 text-[15px] leading-[1.6] text-body">{t.body}</p>
                  <Link to="/signup" state={{ template: t.name }} className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand">
                    Use template
                    <ArrowRightOutline18 width={14} height={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>
      <Cta />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

export function Blog() {
  usePageMeta("Blog", "Playbooks, guides and customer stories about running AI agents in operations.");
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHero eyebrow="Blog" title="Notes on running AI agents in the real world" lead="Playbooks, product updates and stories from operations teams." />
      <section className="section-y bg-white">
        <Container className="flex flex-col gap-10">
          <Reveal>
            <Link
              to={`/blog/${featured.slug}`}
              className="group grid overflow-hidden rounded-[28px] border border-line bg-white transition-shadow duration-500 hover:shadow-[0_24px_48px_rgba(15,23,51,0.08)] lg:grid-cols-2"
            >
              <div className="bg-brand-gradient relative flex min-h-[260px] items-end overflow-hidden p-8 text-white">
                <div aria-hidden="true" className="absolute -top-20 -right-20 size-72 rounded-full bg-white/10 transition-transform duration-700 group-hover:scale-110" />
                <p className="relative text-[14px] font-semibold tracking-[0.04em] uppercase">Featured</p>
              </div>
              <div className="flex flex-col justify-center gap-4 p-8 sm:p-10">
                <p className="text-[14px] font-semibold text-brand">{featured.category}</p>
                <h2 className="text-[30px] leading-[1.2] font-semibold tracking-[-0.02em] group-hover:text-brand">{featured.title}</h2>
                <p className="text-[16px] leading-[1.6] text-body">{featured.excerpt}</p>
                <p className="text-[14px] text-muted">
                  {featured.date} · {featured.read}
                </p>
              </div>
            </Link>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 80}>
                <Link
                  to={`/blog/${p.slug}`}
                  className="group flex h-full flex-col gap-3 rounded-[24px] border border-line bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_20px_40px_rgba(15,23,51,0.07)]"
                >
                  <p className="text-[13px] font-semibold text-brand">{p.category}</p>
                  <h2 className="text-[20px] leading-[1.3] font-semibold group-hover:text-brand">{p.title}</h2>
                  <p className="flex-1 text-[15px] leading-[1.6] text-body">{p.excerpt}</p>
                  <p className="text-[13px] text-muted">
                    {p.date} · {p.read}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <Cta />
    </>
  );
}

export function Article() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  usePageMeta(post ? post.title : "Article not found", post?.excerpt);
  if (!post) return <NotFoundView />;
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  return (
    <>
      <PageHero eyebrow={post.category} title={post.title} lead={post.excerpt}>
        <p className="text-[14px] text-muted">
          {post.date} · {post.read}
        </p>
      </PageHero>
      <article className="section-y bg-white">
        <Container>
          <div className="mx-auto flex max-w-[720px] flex-col gap-6">
            {post.body.map((para, i) => (
              <Reveal as="p" key={i} className="text-[18px] leading-[1.75] text-body first:text-[20px] first:text-ink">
                {para}
              </Reveal>
            ))}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
              <Link to="/blog" className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">
                <ArrowLeftOutline18 width={16} height={16} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
                All articles
              </Link>
              <ButtonLink to="/signup">Try Nexra free</ButtonLink>
            </div>
          </div>
        </Container>
      </article>
      <section className="section-y bg-[#f8f8ff]">
        <Container className="flex flex-col gap-8">
          <h2 className="text-[28px] font-semibold tracking-[-0.02em]">Keep reading</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {more.map((p) => (
              <Link
                key={p.slug}
                to={`/blog/${p.slug}`}
                className="group flex flex-col gap-3 rounded-[24px] border border-line bg-white p-7 transition-shadow hover:shadow-[0_20px_40px_rgba(15,23,51,0.07)]"
              >
                <p className="text-[13px] font-semibold text-brand">{p.category}</p>
                <h3 className="text-[20px] font-semibold group-hover:text-brand">{p.title}</h3>
                <p className="text-[15px] text-body">{p.excerpt}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Status                                                              */
/* ------------------------------------------------------------------ */

// Deterministic pseudo-history so the bars look real without a backend.
const history = (seed: number) =>
  Array.from({ length: 60 }, (_, i) => {
    const v = Math.sin(seed * 97 + i * 13.37) * 10000;
    const r = v - Math.floor(v);
    return r > 0.985 ? "down" : r > 0.955 ? "degraded" : "up";
  });

export function Status() {
  usePageMeta("Status", "Live and historical uptime for Nexra services.");
  return (
    <>
      <PageHero eyebrow="Status" title="All systems operational">
        <div className="flex justify-center">
          <StatusPill live>Updated just now</StatusPill>
        </div>
      </PageHero>
      <section className="section-y bg-white">
        <Container>
          <div className="mx-auto flex max-w-[920px] flex-col gap-4">
            {statusComponents.map((c, idx) => {
              const days = history(idx + 1);
              return (
                <Reveal key={c.name} delay={idx * 60} className="flex flex-col gap-4 rounded-[20px] border border-line bg-white p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span aria-hidden="true" className="flex size-6 items-center justify-center rounded-full bg-green-soft text-green">
                        <CheckOutline18 width={13} height={13} strokeWidth={2.2} />
                      </span>
                      <p className="text-[16px] font-semibold">{c.name}</p>
                    </div>
                    <p className="text-[14px] text-muted">{c.uptime} uptime · 60 days</p>
                  </div>
                  <div className="flex h-8 gap-[3px]" role="img" aria-label={`${c.name}: ${c.uptime} uptime over the last 60 days`}>
                    {days.map((d, i) => (
                      <span
                        key={i}
                        title={d === "up" ? "No incidents" : d === "degraded" ? "Degraded performance" : "Partial outage"}
                        className={cx("flex-1 rounded-[3px] transition-transform hover:scale-y-110", d === "up" ? "bg-green/80" : d === "degraded" ? "bg-amber" : "bg-red")}
                      />
                    ))}
                  </div>
                </Reveal>
              );
            })}
            <p className="mt-4 text-center text-[14px] text-muted">Subscribe to incident updates from the footer, or follow the in-app status banner.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
