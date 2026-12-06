import { useState } from "react";
import { Reveal } from "../lib/motion";
import {
  CheckOutline18,
  ClockOutline18,
  CreditCardOutline18,
  OfficeOutline18,
  RocketOutline18,
  SeedlingOutline18,
  ShieldCheckOutline18,
  SparkleGlyph18,
  XmarkOutline18,
} from "../components/icons";
import { ButtonLink, Container, cx, Eyebrow, type IconType } from "../components/ui";

type Billing = "monthly" | "annual";

export function BillingToggle({ value, onChange }: { value: Billing; onChange: (b: Billing) => void }) {
  return (
    <div role="radiogroup" aria-label="Billing period" className="flex items-center gap-1 rounded-full border border-line bg-soft p-1">
      {(
        [
          ["monthly", "Monthly"],
          ["annual", "Annually"],
        ] as const
      ).map(([key, label]) => {
        const on = value === key;
        return (
          <button
            key={key}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(key)}
            className={cx(
              "flex items-center gap-2 rounded-full py-2.5 text-[14px] transition-[background-color,box-shadow,color] duration-300",
              key === "annual" ? "pr-3 pl-5" : "px-5",
              on ? "bg-white font-semibold text-ink shadow-[0_1px_4px_rgba(15,23,51,0.1)]" : "font-medium text-body hover:text-ink",
            )}
          >
            {label}
            {key === "annual" && <span className="rounded-full bg-green-soft px-2 py-[3px] text-[11px] font-semibold text-green">2 months free</span>}
          </button>
        );
      })}
    </div>
  );
}

type Plan = {
  name: string;
  blurb: string;
  icon: IconType;
  cta: string;
  to: string;
  includesLabel: string;
  features: string[];
  highlight?: boolean;
};

const plans: Plan[] = [
  {
    name: "Starter",
    blurb: "Try one agent on one queue — perfect for a first win.",
    icon: SeedlingOutline18,
    cta: "Start for free",
    to: "/signup?plan=starter",
    includesLabel: "Includes",
    features: ["1 active agent", "500 tasks / month", "10 integrations", "Shadow mode & approvals", "Community support"],
  },
  {
    name: "Growth",
    blurb: "For teams running agents in production every day.",
    icon: RocketOutline18,
    cta: "Start 14-day free trial",
    to: "/signup?plan=growth",
    includesLabel: "Everything in Starter, plus",
    features: ["Unlimited tasks", "All 120+ integrations", "Custom guardrails & spend limits", "Audit log, replay & ROI reports", "Priority support · 2h response"],
    highlight: true,
  },
  {
    name: "Enterprise",
    blurb: "For organisations with security & scale needs.",
    icon: OfficeOutline18,
    cta: "Contact sales",
    to: "/demo?plan=enterprise",
    includesLabel: "Everything in Growth, plus",
    features: ["Unlimited agents", "SSO, SCIM & private VPC", "HIPAA, BAA & custom DPA", "99.99% uptime SLA", "Named success engineer"],
  },
];

function PlanPrice({ plan, billing }: { plan: Plan; billing: Billing }) {
  if (plan.name === "Starter")
    return (
      <div className="flex flex-col gap-1.5">
        <p className="flex items-end gap-2.5">
          <span className="text-[52px] leading-none font-semibold tracking-[-0.03em]">$0</span>
          <span className="text-[14px] font-medium text-body">forever</span>
        </p>
        <p className="flex items-center gap-1.5 text-[13px] text-muted">
          <ClockOutline18 width={14} height={14} aria-hidden="true" /> No credit card needed
        </p>
      </div>
    );
  if (plan.name === "Enterprise")
    return (
      <div className="flex flex-col gap-1.5">
        <p className="text-[40px] leading-none font-semibold tracking-[-0.03em]">Let’s talk</p>
        <p className="flex items-center gap-1.5 text-[13px] text-muted">
          <ClockOutline18 width={14} height={14} aria-hidden="true" /> Volume pricing from 25 agents
        </p>
      </div>
    );
  const annual = billing === "annual";
  return (
    <div className="flex flex-col gap-1.5">
      <p className="flex flex-wrap items-end gap-2.5">
        <span className={cx("text-[22px] font-medium text-muted line-through transition-opacity duration-300", !annual && "hidden")} aria-label="Was $99">
          $99
        </span>
        <span key={billing} className="animate-fade-up text-[52px] leading-none font-semibold tracking-[-0.03em]">
          {annual ? "$79" : "$99"}
        </span>
        <span className="text-[14px] font-medium text-body">per agent / month</span>
      </p>
      <p className={cx("flex items-center gap-1.5 text-[13px] font-medium", annual ? "text-green" : "text-muted")}>
        <CheckOutline18 width={14} height={14} strokeWidth={2} aria-hidden="true" />
        {annual ? "Billed annually · $948 per agent" : "Billed monthly · switch to annual to save $240"}
      </p>
    </div>
  );
}

export function PricingTable({ billing }: { billing: Billing }) {
  return (
    <div className="grid overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_20px_50px_rgba(15,23,51,0.06)] lg:grid-cols-3">
      {plans.map((p, i) => (
        <div
          key={p.name}
          className={cx(
            "relative flex flex-col gap-6 px-6 py-9 sm:px-8",
            i > 0 && "border-t border-line lg:border-t-0 lg:border-l",
            p.highlight && "bg-gradient-to-b from-[#f1f3ff] to-white",
          )}
        >
          {p.highlight && <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand to-violet" />}
          <div className="flex items-center justify-between">
            <span
              aria-hidden="true"
              className={cx("flex size-11 items-center justify-center rounded-xl", p.highlight ? "bg-brand text-white" : "bg-[#eef1ff] text-brand")}
            >
              <p.icon width={22} height={22} />
            </span>
            {p.highlight && (
              <span className="flex items-center gap-1.5 rounded-full bg-ink px-3 py-1.5 text-[12px] font-semibold text-white">
                <SparkleGlyph18 width={12} height={12} aria-hidden="true" /> Most popular
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-[22px] font-semibold tracking-[-0.01em]">{p.name}</h3>
            <p className="text-[15px] leading-[1.55] text-body">{p.blurb}</p>
          </div>
          <PlanPrice plan={p} billing={billing} />
          <ButtonLink to={p.to} variant={p.highlight ? "primary" : "light"} arrow={p.highlight} className="w-full">
            {p.cta}
          </ButtonLink>
          <hr className="border-line" />
          <p className="text-[13px] font-semibold">{p.includesLabel}</p>
          <ul className="flex flex-col gap-3.5">
            {p.features.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cx("flex size-5 shrink-0 items-center justify-center rounded-full", p.highlight ? "bg-brand text-white" : "bg-[#eef1ff] text-brand")}
                >
                  <CheckOutline18 width={12} height={12} strokeWidth={2.2} />
                </span>
                <span className="text-[15px] text-body">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function TrustRow() {
  const items: Array<[IconType, string]> = [
    [CreditCardOutline18, "No credit card required"],
    [XmarkOutline18, "Cancel anytime"],
    [ClockOutline18, "14-day free trial"],
    [ShieldCheckOutline18, "SOC 2 Type II"],
  ];
  return (
    <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
      {items.map(([Icon, label]) => (
        <li key={label} className="flex items-center gap-2 text-[14px] font-medium text-body">
          <Icon width={16} height={16} aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  );
}

export default function Pricing({ headingLevel = 2 }: { headingLevel?: 1 | 2 }) {
  const [billing, setBilling] = useState<Billing>("annual");
  const H = headingLevel === 1 ? "h1" : "h2";
  return (
    <section id="pricing" className="section-y bg-white">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="flex flex-col items-start gap-4">
            <Eyebrow>Pricing</Eyebrow>
            <H className="h-section">
              Pay per agent.
              <br /> Not per seat, not per surprise.
            </H>
          </Reveal>
          <Reveal delay={120} className="flex flex-col items-start gap-3 lg:items-end">
            <BillingToggle value={billing} onChange={setBilling} />
            <p className="text-[13px] text-muted">Prices in USD · taxes may apply</p>
          </Reveal>
        </div>
        <Reveal>
          <PricingTable billing={billing} />
        </Reveal>
        <TrustRow />
      </Container>
    </section>
  );
}
