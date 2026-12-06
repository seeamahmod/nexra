import { useId, useState } from "react";
import lena from "../assets/img/avatar-lena.webp";
import { Reveal } from "../lib/motion";
import { ChatBubbleOutline18, MinusOutline18, PlusOutline18 } from "../components/icons";
import { Container, cx, Eyebrow } from "../components/ui";
import { Link } from "react-router-dom";

export const faqs: Array<{ q: string; a: string }> = [
  {
    q: "What exactly is a Nexra agent?",
    a: "An agent is an AI teammate that works inside your tools — it reads context, follows the policies you write in plain English, takes actions and logs every step. Anything outside its limits is sent to a human for approval.",
  },
  {
    q: "Do I need engineers to set it up?",
    a: "No. Pick a template, connect your tools with OAuth and describe your policies in plain English. Most teams go live in an afternoon. Engineers can extend agents with our REST API and webhooks if they want to.",
  },
  {
    q: "Is my data used to train AI models?",
    a: "Never. Your data is encrypted in transit and at rest, isolated per workspace and is never used to train our models or anyone else’s. Enterprise plans can run in a private VPC.",
  },
  {
    q: "Which tools does Nexra integrate with?",
    a: "120+ native integrations including Zendesk, Intercom, Stripe, QuickBooks, NetSuite, Salesforce, HubSpot, Slack, Okta and Jira — plus a REST API and webhooks for everything else.",
  },
  {
    q: "Can agents run in “shadow mode” first?",
    a: "Yes. In shadow mode an agent drafts every action without executing it, so you can compare its decisions with your team’s before switching it on. You choose when — and for which actions — it goes live.",
  },
  {
    q: "How is pricing calculated?",
    a: "You pay per active agent, not per seat. Starter is free for one agent and 500 tasks a month. Growth is $79 per agent per month billed annually with unlimited tasks. Enterprise has volume pricing from 25 agents.",
  },
];

export function Accordion({ items, defaultOpen = 0 }: { items: Array<{ q: string; a: string }>; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  return (
    <div className="flex flex-col gap-3">
      {items.map((it, i) => {
        const on = open === i;
        const btnId = `${base}-b${i}`;
        const panelId = `${base}-p${i}`;
        return (
          <div
            key={it.q}
            className={cx(
              "rounded-2xl border bg-white transition-[border-color,box-shadow] duration-500",
              on ? "border-brand/35 shadow-[0_8px_24px_rgba(15,23,51,0.06)]" : "border-line hover:border-brand/25",
            )}
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={on}
                aria-controls={panelId}
                onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-[22px] text-left"
              >
                <span className="text-[17px] font-semibold">{it.q}</span>
                <span
                  aria-hidden="true"
                  className={cx(
                    "flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-300",
                    on ? "bg-brand text-white" : "bg-[#f8f8ff] text-ink",
                  )}
                >
                  {on ? <MinusOutline18 width={14} height={14} strokeWidth={2} /> : <PlusOutline18 width={14} height={14} strokeWidth={2} />}
                </span>
              </button>
            </h3>
            {/* grid-rows trick animates height smoothly */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className={cx("grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-soft)]", on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden" {...(!on ? { inert: true } : {})}>
                <p className="px-6 pb-[22px] text-[15px] leading-[1.65] text-body">{it.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function SupportCard() {
  return (
    <Link
      to="/contact"
      className="group flex w-full items-center gap-3.5 rounded-2xl border border-line bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-brand/35 hover:shadow-[0_8px_24px_rgba(15,23,51,0.06)]"
    >
      <span className="relative shrink-0">
        <img src={lena} alt="" width={44} height={44} loading="lazy" className="size-11 rounded-full object-cover" />
        <span aria-hidden="true" className="live-dot absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-white bg-green text-green" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] font-semibold">Talk to Lena</span>
        <span className="block text-[13px] font-medium text-green">Customer success · online now</span>
      </span>
      <span aria-hidden="true" className="flex size-10 items-center justify-center rounded-[10px] bg-brand text-white transition-transform duration-300 group-hover:scale-105">
        <ChatBubbleOutline18 width={18} height={18} />
      </span>
    </Link>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="section-y bg-[#f8f8ff]">
      <Container className="grid items-start gap-12 lg:grid-cols-[400px_1fr] lg:gap-20">
        <Reveal className="flex flex-col items-start gap-7 lg:sticky lg:top-28">
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="h-section">Frequently asked questions</h2>
            <p className="lead">Can’t find your answer? Our team replies within 2 hours.</p>
          </div>
          <SupportCard />
        </Reveal>
        <Reveal delay={120}>
          <Accordion items={faqs} />
        </Reveal>
      </Container>
    </section>
  );
}
