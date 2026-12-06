import f1 from "../assets/img/avatar-feat-1.webp";
import f2 from "../assets/img/avatar-feat-2.webp";
import f3 from "../assets/img/avatar-feat-3.webp";
import f4 from "../assets/img/avatar-feat-4.webp";
import f5 from "../assets/img/avatar-feat-5.webp";
import f6 from "../assets/img/avatar-feat-6.webp";
import type { ReactNode } from "react";
import { Reveal } from "../lib/motion";
import { BranchMergeOutline18, CheckOutline18, FileContentOutline18, InboxOutline18, UserOutline18 } from "../components/icons";
import { Container, IconTile, SectionHeader, StatusPill, TextLink, type IconType } from "../components/ui";

const mockShadow = "shadow-[0_2px_6px_rgba(15,23,51,0.06)]";

function TicketMock() {
  const tickets = [
    { id: "#48213", title: "Charged twice for March", src: f1, status: "Resolved", tone: "green" as const },
    { id: "#48214", title: "Change billing email", src: f2, status: "Resolved", tone: "green" as const },
    { id: "#48215", title: "Enterprise SSO question", src: f3, status: "Escalated", tone: "amber" as const },
  ];
  return (
    <div className="flex w-full flex-col gap-2.5">
      {tickets.map((t, i) => (
        <div
          key={t.id}
          className={`flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 ${mockShadow} transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:translate-x-1`}
          style={{ transitionDelay: `${i * 60}ms` }}
        >
          <img src={t.src} alt="" width={26} height={26} loading="lazy" className="size-[26px] shrink-0 rounded-full" />
          <div className="min-w-0 flex-1 font-semibold">
            <p className="text-[10px] text-muted">{t.id}</p>
            <p className="truncate text-[12px] text-ink">{t.title}</p>
          </div>
          <StatusPill tone={t.tone}>{t.status}</StatusPill>
        </div>
      ))}
    </div>
  );
}

function InvoiceMock() {
  return (
    <div className="flex items-center">
      <div className={`flex flex-col gap-1.5 rounded-xl bg-white p-3 ${mockShadow}`}>
        <p className="text-[10px] font-semibold text-muted">INVOICE #2291</p>
        <p className="text-[15px] font-semibold">$48,200</p>
        <p className="text-[10px] text-muted">Wren &amp; Co.</p>
      </div>
      <div className="flex items-center" aria-hidden="true">
        <span className="h-[2px] w-3 origin-left bg-green transition-transform duration-500 group-hover:scale-x-125" />
        <span className="flex size-[26px] items-center justify-center rounded-full bg-green text-white transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-110">
          <CheckOutline18 width={14} height={14} strokeWidth={2.2} />
        </span>
        <span className="h-[2px] w-3 origin-right bg-green transition-transform duration-500 group-hover:scale-x-125" />
      </div>
      <div className={`flex flex-col gap-1.5 rounded-xl bg-white p-3 ${mockShadow}`}>
        <p className="text-[10px] font-semibold text-muted">STRIPE PAYOUT</p>
        <p className="text-[15px] font-semibold">$48,200</p>
        <p className="text-[10px] text-muted">Matched · PO-2291</p>
      </div>
    </div>
  );
}

function CrmMock() {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex gap-2">
        {[
          { src: f4, name: "J. Ortiz" },
          { src: f5, name: "Jamie O." },
        ].map((p) => (
          <span key={p.name} className={`flex items-center gap-2 rounded-full bg-white px-3 py-2 ${mockShadow}`}>
            <img src={p.src} alt="" width={24} height={24} loading="lazy" className="size-6 rounded-full" />
            <span className="text-[12px] font-semibold">{p.name}</span>
          </span>
        ))}
      </div>
      <BranchMergeOutline18 width={22} height={22} aria-hidden="true" className="rotate-180 text-brand transition-transform duration-500 group-hover:translate-y-0.5" />
      <span className={`flex items-center gap-2 rounded-full border-[1.5px] border-brand bg-white px-3 py-2 ${mockShadow}`}>
        <img src={f6} alt="" width={24} height={24} loading="lazy" className="size-6 rounded-full" />
        <span className="text-[12px] font-semibold">Jamie Ortiz</span>
        <span className="hidden text-[11px] text-muted sm:inline">2 records merged</span>
        <StatusPill>Clean</StatusPill>
      </span>
    </div>
  );
}

const cards: Array<{ title: string; body: string; icon: IconType; mock: ReactNode; to: string }> = [
  {
    title: "Ticket triage",
    body: "Agents read, tag and resolve support tickets — escalating only what truly needs a human.",
    icon: InboxOutline18,
    mock: <TicketMock />,
    to: "/agents#support",
  },
  {
    title: "Invoice reconciliation",
    body: "Match payments to POs across Stripe, QuickBooks and your bank — down to the cent.",
    icon: FileContentOutline18,
    mock: <InvoiceMock />,
    to: "/agents#finance",
  },
  {
    title: "CRM hygiene",
    body: "Merge duplicates, enrich missing fields and keep every record up to date automatically.",
    icon: UserOutline18,
    mock: <CrmMock />,
    to: "/agents#sales",
  },
];

export default function Features() {
  return (
    <section id="features" className="section-y bg-[#f8f8ff]">
      <Container className="flex flex-col gap-14">
        <SectionHeader
          eyebrow="Features"
          title="One workspace for every repetitive workflow"
          lead="Pick a ready-made agent or describe your own. Each one connects to your tools and works inside the limits you set."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal
              key={c.title}
              delay={i * 110}
              as="article"
              className="group flex flex-col rounded-[24px] border border-line bg-white p-2 shadow-[0_4px_16px_rgba(15,23,51,0.04)] transition-[transform,box-shadow] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:shadow-[0_24px_48px_rgba(15,23,51,0.08)]"
            >
              <div className="flex h-[230px] items-center justify-center overflow-hidden rounded-[18px] bg-[#f8f8ff] p-5">{c.mock}</div>
              <div className="flex flex-1 flex-col justify-between gap-6 px-5 pt-6 pb-[22px]">
                <div className="flex flex-col gap-2.5">
                  <IconTile icon={c.icon} />
                  <h3 className="text-[20px] font-semibold tracking-[-0.01em]">{c.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-body">{c.body}</p>
                </div>
                <TextLink to={c.to}>Learn more</TextLink>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
