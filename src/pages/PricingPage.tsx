import { Fragment } from "react";
import Pricing from "../sections/Pricing";
import { Accordion } from "../sections/Faq";
import Cta from "../sections/Cta";
import { Reveal } from "../lib/motion";
import { usePageMeta } from "../lib/meta";
import { CheckOutline18, MinusOutline18 } from "../components/icons";
import { Container, SectionHeader } from "../components/ui";

type Cell = boolean | string;
const matrix: Array<{ group: string; rows: Array<[string, Cell, Cell, Cell]> }> = [
  {
    group: "Agents & usage",
    rows: [
      ["Active agents", "1", "Per agent", "Unlimited"],
      ["Tasks per month", "500", "Unlimited", "Unlimited"],
      ["Integrations", "10", "120+", "120+ & custom"],
      ["Shadow mode", true, true, true],
    ],
  },
  {
    group: "Control & visibility",
    rows: [
      ["Approvals in Slack, Teams & email", true, true, true],
      ["Custom guardrails & spend limits", false, true, true],
      ["Audit log & task replay", "7 days", "1 year", "Unlimited"],
      ["ROI reports", false, true, true],
    ],
  },
  {
    group: "Security & support",
    rows: [
      ["SSO (SAML) & SCIM", false, false, true],
      ["Private VPC & data residency", false, false, true],
      ["HIPAA, BAA & custom DPA", false, false, true],
      ["Uptime SLA", false, "99.9%", "99.99%"],
      ["Support", "Community", "Priority · 2h", "Named engineer"],
    ],
  },
];

function CellView({ v }: { v: Cell }) {
  if (v === true)
    return (
      <span className="inline-flex size-6 items-center justify-center rounded-full bg-[#eef1ff] text-brand">
        <CheckOutline18 width={13} height={13} strokeWidth={2.2} aria-label="Included" />
      </span>
    );
  if (v === false) return <MinusOutline18 width={16} height={16} className="text-[#cbd2e1]" aria-label="Not included" />;
  return <span className="text-[14px] font-medium">{v}</span>;
}

const pricingFaqs = [
  { q: "What counts as an active agent?", a: "Any agent that ran at least one live (non-shadow) task in the billing month. Agents in shadow mode or paused all month are free." },
  { q: "Can I switch between monthly and annual?", a: "Yes. Upgrade to annual any time and we’ll prorate the remainder of your month. Annual plans include two months free." },
  { q: "Is there a free trial of Growth?", a: "Every new workspace gets 14 days of Growth with no credit card. At the end you can pick a plan or drop back to Starter." },
  { q: "Do you offer discounts for non-profits or startups?", a: "Yes — registered non-profits get 50% off and early-stage startups can apply for a year of Growth credits. Contact sales." },
];

export default function PricingPage() {
  usePageMeta("Pricing", "Pay per agent — not per seat. Start free, try Growth for 14 days, or talk to us about Enterprise.");
  return (
    <>
      <div className="h-[88px] sm:h-[96px]" />
      <Pricing headingLevel={1} />

      <section className="section-y bg-[#f8f8ff]">
        <Container className="flex flex-col gap-12">
          <SectionHeader eyebrow="Compare plans" title="Everything in each plan" />
          <Reveal className="overflow-x-auto rounded-[24px] border border-line bg-white">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <caption className="sr-only">Feature comparison between Starter, Growth and Enterprise plans</caption>
              <thead>
                <tr className="border-b border-line">
                  <th scope="col" className="w-[40%] px-6 py-5 text-[14px] font-semibold text-muted">
                    Features
                  </th>
                  {["Starter", "Growth", "Enterprise"].map((p) => (
                    <th key={p} scope="col" className="px-6 py-5 text-[16px] font-semibold">
                      {p}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.map((g) => (
                  <Fragment key={g.group}>
                    <tr className="bg-[#f8f8ff]">
                      <th scope="colgroup" colSpan={4} className="px-6 py-3 text-[13px] font-semibold tracking-[0.04em] text-brand uppercase">
                        {g.group}
                      </th>
                    </tr>
                    {g.rows.map(([label, ...cells]) => (
                      <tr key={label} className="border-t border-line">
                        <th scope="row" className="px-6 py-4 text-[15px] font-medium text-body">
                          {label}
                        </th>
                        {cells.map((c, i) => (
                          <td key={i} className="px-6 py-4">
                            <CellView v={c} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </Reveal>
        </Container>
      </section>

      <section className="section-y bg-white">
        <Container className="grid gap-12 lg:grid-cols-[400px_1fr] lg:gap-20">
          <SectionHeader align="left" eyebrow="Billing FAQ" title="Questions about pricing" lead="Anything else? Our team replies within 2 hours." />
          <Reveal delay={120}>
            <Accordion items={pricingFaqs} />
          </Reveal>
        </Container>
      </section>
      <Cta />
    </>
  );
}
