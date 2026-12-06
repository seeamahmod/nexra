import { useState } from "react";
import { Link } from "react-router-dom";
import marcusImg from "../assets/img/testimonial-marcus.webp";
import priyaImg from "../assets/img/testimonial-priya.webp";
import anaImg from "../assets/img/testimonial-ana.webp";
import PageHero from "../components/PageHero";
import LogoStrip from "../sections/LogoStrip";
import Testimonials from "../sections/Testimonials";
import { RatingBadge, StatTiles } from "../sections/Results";
import { BenefitGrid } from "../sections/Benefits";
import Cta from "../sections/Cta";
import { Parallax, Reveal } from "../lib/motion";
import { usePageMeta } from "../lib/meta";
import { roles } from "../data/site";
import {
  ArrowRightOutline18,
  ArrowUpRightOutline18,
  ClockOutline18,
  EyeOutline18,
  GlobeOutline18,
  HeadsetOutline18,
  ShieldCheckOutline18,
  SparkleGlyph18,
  TargetOutline18,
} from "../components/icons";
import { ButtonLink, Container, cx, IconTile, SectionHeader, type IconType } from "../components/ui";

/* ------------------------------------------------------------------ */
/* Customers                                                           */
/* ------------------------------------------------------------------ */

const stories = [
  {
    company: "Northfold",
    person: "Marcus Bell, Head of CX",
    image: marcusImg,
    headline: "Refund queue cleared in week one",
    body: "Atlas now resolves 71% of Northfold’s tickets end to end, and first response time dropped from 9 hours to 40 seconds.",
    metrics: [
      ["71%", "tickets auto-resolved"],
      ["+12 pts", "CSAT"],
    ],
    to: "/blog/approvals-without-bottlenecks",
  },
  {
    company: "Lumenfield",
    person: "Priya Raman, VP Finance",
    image: priyaImg,
    headline: "Month-end close in two days",
    body: "Ledger reconciles Stripe, QuickBooks and three bank accounts continuously, so the books are clean the day the month ends.",
    metrics: [
      ["4 days", "faster close"],
      ["100%", "invoices checked"],
    ],
    to: "/blog/month-end-in-two-days",
  },
  {
    company: "Strataline",
    person: "Ana Souza, CISO",
    image: anaImg,
    headline: "Security signed off in one review",
    body: "Spend limits, approvals and an immutable audit log gave Strataline’s security team the controls they needed to say yes.",
    metrics: [
      ["0", "unapproved actions"],
      ["38", "access requests / day"],
    ],
    to: "/blog/soc2-for-ai-agents",
  },
];

export function Customers() {
  usePageMeta("Customers", "4,000+ operations teams use Nexra agents to resolve tickets, reconcile invoices and keep their CRM clean.");
  return (
    <>
      <PageHero
        eyebrow="Customers"
        title="4,000+ ops teams got their evenings back"
        lead="From ten-person startups to global enterprises, teams use Nexra to hand off the busywork — and keep a human on every decision that matters."
      >
        <div className="flex justify-center pt-2">
          <RatingBadge />
        </div>
      </PageHero>
      <LogoStrip />

      <section className="section-y bg-white">
        <Container className="flex flex-col gap-14">
          <SectionHeader eyebrow="Customer stories" title="Real outcomes, in their own words" />
          <div className="flex flex-col gap-8">
            {stories.map((s, i) => (
              <Reveal
                key={s.company}
                as="article"
                className="grid overflow-hidden rounded-[28px] border border-line bg-white lg:grid-cols-[440px_1fr]"
              >
                <div className={cx("relative h-[280px] overflow-hidden lg:h-auto", i % 2 === 1 && "lg:order-2")}>
                  <Parallax speed={0.08} max={30} className="absolute -inset-y-8 inset-x-0">
                    <img src={s.image} alt="" loading="lazy" decoding="async" className="size-full object-cover" draggable={false} />
                  </Parallax>
                </div>
                <div className="flex flex-col justify-between gap-8 p-7 sm:p-10">
                  <div className="flex flex-col gap-3">
                    <p className="text-[14px] font-semibold text-brand">{s.company}</p>
                    <h3 className="text-[28px] leading-[1.2] font-semibold tracking-[-0.02em]">{s.headline}</h3>
                    <p className="text-[16px] leading-[1.6] text-body">{s.body}</p>
                    <p className="text-[14px] text-muted">— {s.person}</p>
                  </div>
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                    <dl className="flex gap-8">
                      {s.metrics.map(([v, l]) => (
                        <div key={l}>
                          <dt className="sr-only">{l}</dt>
                          <dd className="text-[32px] leading-none font-semibold tracking-[-0.03em]">{v}</dd>
                          <dd className="mt-1.5 text-[14px] text-body">{l}</dd>
                        </div>
                      ))}
                    </dl>
                    <Link to={s.to} className="group inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">
                      Read the story
                      <ArrowRightOutline18 width={16} height={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-y bg-[#f8f8ff]">
        <Container className="flex flex-col gap-14">
          <SectionHeader eyebrow="By the numbers" title="What Nexra customers see on average" />
          <StatTiles />
        </Container>
      </section>
      <Testimonials />
      <Cta />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

const values: Array<{ title: string; body: string; icon: IconType }> = [
  { title: "Humans stay in charge", body: "Agents should take work off people’s plates — never take decisions out of their hands.", icon: TargetOutline18 },
  { title: "Show the working", body: "Every action is explained. If we can’t show why an agent did something, it shouldn’t do it.", icon: EyeOutline18 },
  { title: "Earn trust slowly", body: "Shadow mode first, live gradually. Trust is built one correct decision at a time.", icon: ShieldCheckOutline18 },
  { title: "Measure what matters", body: "Hours saved, accuracy and cost per task — not vanity metrics.", icon: ClockOutline18 },
];

export function About() {
  usePageMeta("About", "Nexra builds AI agents for operations teams, from offices in Dhaka, Lisbon and Austin.");
  return (
    <>
      <PageHero
        eyebrow="About Nexra"
        title="We build agents that give people their evenings back"
        lead="Nexra started in 2023 when three ops leads got tired of spending nights on work a well-briefed assistant could do. Today we’re 140 people across Dhaka, Lisbon and Austin."
      />
      <section className="section-y bg-white">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="flex flex-col gap-5">
            <SectionHeader align="left" eyebrow="Our story" title="Ops teams deserve better tools" />
            <p className="lead">
              Operations teams keep companies running, yet most of their day goes to copy-pasting between tools, chasing approvals and fixing data. Automation promised to help but required engineers,
              brittle workflows and blind trust.
            </p>
            <p className="lead">
              We think AI agents change that — as long as they work like good teammates: they follow your policies, explain their reasoning, and ask before doing anything risky. That’s what we build.
            </p>
          </Reveal>
          <Reveal delay={120} className="grid grid-cols-2 gap-4">
            {[
              ["2023", "founded"],
              ["140", "people"],
              ["3", "offices"],
              ["$62M", "raised"],
            ].map(([v, l], i) => (
              <div key={l} className={cx("flex flex-col justify-end gap-1 rounded-[24px] p-7", i === 0 ? "bg-brand text-white" : "bg-[#f8f8ff]")}>
                <p className="text-[40px] leading-none font-semibold tracking-[-0.03em]">{v}</p>
                <p className={cx("text-[15px]", i === 0 ? "text-white/80" : "text-body")}>{l}</p>
              </div>
            ))}
          </Reveal>
        </Container>
      </section>
      <section className="section-y bg-[#f8f8ff]">
        <Container className="flex flex-col gap-14">
          <SectionHeader eyebrow="What we believe" title="Four principles behind every agent" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className="flex flex-col gap-3.5 rounded-[20px] border border-line bg-white p-7">
                <IconTile icon={v.icon} size={48} />
                <h3 className="text-[19px] font-semibold">{v.title}</h3>
                <p className="text-[15px] leading-[1.6] text-body">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="section-y bg-white">
        <Container className="flex flex-col gap-14">
          <SectionHeader eyebrow="Offices" title="Built in Dhaka, Lisbon & Austin" />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              ["Dhaka", "Engineering & design", "Gulshan Avenue"],
              ["Lisbon", "Product & EU customers", "Avenida da Liberdade"],
              ["Austin", "Go-to-market & enterprise", "South Congress"],
            ].map(([city, team, street], i) => (
              <Reveal key={city} delay={i * 80} className="flex flex-col gap-2 rounded-[24px] border border-line p-7">
                <GlobeOutline18 width={22} height={22} aria-hidden="true" className="text-brand" />
                <h3 className="mt-3 text-[22px] font-semibold">{city}</h3>
                <p className="text-[15px] text-body">{team}</p>
                <p className="text-[14px] text-muted">{street}</p>
              </Reveal>
            ))}
          </div>
          <div className="flex justify-center">
            <ButtonLink to="/careers" arrow>
              We’re hiring
            </ButtonLink>
          </div>
        </Container>
      </section>
      <Cta />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Careers                                                             */
/* ------------------------------------------------------------------ */

export function Careers() {
  usePageMeta("Careers", "Join Nexra and help build AI agents that give operations teams their evenings back.");
  const teamsList = ["All", ...Array.from(new Set(roles.map((r) => r.team)))];
  const [team, setTeam] = useState("All");
  const list = roles.filter((r) => team === "All" || r.team === team);
  return (
    <>
      <PageHero eyebrow="Careers" title="Do the best work of your career — then log off" lead="We’re a remote-friendly team that ships fast and protects evenings. Our own agents handle the busywork so we can focus on the hard problems." />
      <section className="section-y bg-white">
        <Container className="flex flex-col gap-14">
          <SectionHeader eyebrow="Benefits" title="Why people love working here" />
          <BenefitGridCareers />
        </Container>
      </section>
      <section id="roles" className="section-y bg-[#f8f8ff]">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader align="left" eyebrow="Open roles" title={`${roles.length} open positions`} />
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              {teamsList.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={team === t}
                  onClick={() => setTeam(t)}
                  className={cx(
                    "shrink-0 rounded-full border px-4 py-2 text-[14px] font-medium transition-colors",
                    team === t ? "border-brand bg-brand text-white" : "border-line bg-white text-body hover:border-brand/40",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <ul className="flex flex-col gap-3">
            {list.map((r) => (
              <li key={r.title}>
                <Link
                  to="/contact"
                  state={{ topic: `Careers: ${r.title}` }}
                  className="group flex flex-col gap-3 rounded-[20px] border border-line bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-brand/35 hover:shadow-[0_12px_28px_rgba(15,23,51,0.06)] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-[18px] font-semibold">{r.title}</p>
                    <p className="mt-1 text-[14px] text-muted">
                      {r.team} · {r.location} · {r.type}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand">
                    Apply
                    <ArrowUpRightOutline18 width={16} height={16} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <Cta />
    </>
  );
}

function BenefitGridCareers() {
  const perks: Array<{ title: string; body: string; icon: IconType }> = [
    { title: "No-meeting Wednesdays", body: "A full day every week for deep work, protected company-wide.", icon: ClockOutline18 },
    { title: "Work from anywhere", body: "Hybrid hubs in three cities, plus four remote weeks a year.", icon: GlobeOutline18 },
    { title: "Top-of-market equity", body: "Meaningful ownership for everyone, with a 10-year exercise window.", icon: SparkleGlyph18 },
    { title: "Health & wellbeing", body: "Full health cover for you and your family, plus a wellbeing budget.", icon: HeadsetOutline18 },
  ];
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {perks.map((p, i) => (
        <Reveal key={p.title} delay={i * 80} className="flex flex-col gap-3.5 rounded-[20px] border border-line bg-white p-7">
          <IconTile icon={p.icon} size={48} />
          <h3 className="text-[19px] font-semibold">{p.title}</h3>
          <p className="text-[15px] leading-[1.6] text-body">{p.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Press                                                               */
/* ------------------------------------------------------------------ */

const news = [
  { date: "Nov 20, 2026", outlet: "Company news", title: "Nexra passes 4,000 customers and 2 million hours handed back to teams" },
  { date: "Sep 9, 2026", outlet: "Company news", title: "Nexra raises $40M Series B to bring trustworthy AI agents to every ops team" },
  { date: "Jun 17, 2026", outlet: "Product", title: "Nexra launches approvals in Slack and Microsoft Teams" },
  { date: "Mar 3, 2026", outlet: "Security", title: "Nexra achieves SOC 2 Type II and HIPAA readiness" },
];

export function Press() {
  usePageMeta("Press", "Nexra news, press releases and media resources.");
  return (
    <>
      <PageHero eyebrow="Press" title="Nexra in the news" lead="Announcements, media resources and how to reach our communications team." />
      <section className="section-y bg-white">
        <Container className="grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-20">
          <div className="flex flex-col gap-4">
            <h2 className="text-[28px] font-semibold tracking-[-0.02em]">Press releases</h2>
            <ul className="flex flex-col">
              {news.map((n, i) => (
                <Reveal as="li" key={n.title} delay={i * 60} className="border-b border-line py-6 first:pt-2">
                  <p className="text-[14px] text-muted">
                    {n.date} · {n.outlet}
                  </p>
                  <p className="mt-2 text-[20px] leading-[1.35] font-semibold">{n.title}</p>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={120} className="flex h-fit flex-col gap-5 rounded-[24px] bg-[#f8f8ff] p-8 lg:sticky lg:top-28">
            <h2 className="text-[22px] font-semibold">Media kit</h2>
            <p className="text-[15px] leading-[1.6] text-body">Logos, product screenshots, founder photos and brand guidelines.</p>
            <BenefitList items={["Logo pack (SVG, PNG)", "Product screenshots", "Leadership headshots", "Brand guidelines"]} />
            <ButtonLink to="/contact" variant="dark">
              Request the media kit
            </ButtonLink>
            <p className="text-[14px] text-muted">For interviews, reach our comms team through the contact page.</p>
          </Reveal>
        </Container>
      </section>
      <section className="section-y bg-[#f8f8ff]">
        <Container className="flex flex-col gap-14">
          <SectionHeader eyebrow="Fast facts" title="Nexra at a glance" />
          <BenefitGrid />
        </Container>
      </section>
    </>
  );
}

function BenefitList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((i) => (
        <li key={i} className="flex items-center gap-2.5 text-[15px] text-body">
          <span aria-hidden="true" className="size-1.5 rounded-full bg-brand" />
          {i}
        </li>
      ))}
    </ul>
  );
}
