import { Reveal } from "../lib/motion";
import { BoltOutline18, EyeOutline18, GlobeOutline18, LayersOutline18, Refresh2Outline18, ShieldCheckOutline18 } from "../components/icons";
import { Container, IconTile, SectionHeader, type IconType } from "../components/ui";

export const benefits: Array<{ title: string; body: string; icon: IconType }> = [
  { title: "Live in an afternoon", body: "Templates for support, finance, sales and IT. Connect, test in shadow mode, go live.", icon: BoltOutline18 },
  { title: "Enterprise-grade security", body: "SOC 2 Type II, GDPR and HIPAA-ready. Your data never trains our models.", icon: ShieldCheckOutline18 },
  { title: "Works with your stack", body: "120+ native integrations plus a REST API and webhooks for everything else.", icon: LayersOutline18 },
  { title: "Total transparency", body: "Every action is logged with inputs, outputs, reasoning and cost.", icon: EyeOutline18 },
  { title: "Speaks 40+ languages", body: "Agents reply in your customer’s language, in your brand voice.", icon: GlobeOutline18 },
  { title: "Gets better every week", body: "Agents learn from your edits and approvals — no retraining required.", icon: Refresh2Outline18 },
];

export function BenefitGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {benefits.map((b, i) => (
        <Reveal
          key={b.title}
          delay={(i % 3) * 90}
          className="group flex flex-col gap-3.5 rounded-[20px] border border-line bg-white p-7 transition-[transform,box-shadow,border-color] duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1 hover:border-brand/30 hover:shadow-[0_20px_40px_rgba(15,23,51,0.07)]"
        >
          <span className="transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:scale-110 group-hover:-rotate-6">
            <IconTile icon={b.icon} size={48} />
          </span>
          <h3 className="text-[19px] font-semibold tracking-[-0.01em]">{b.title}</h3>
          <p className="text-[15px] leading-[1.6] text-body">{b.body}</p>
        </Reveal>
      ))}
    </div>
  );
}

export default function Benefits() {
  return (
    <section id="why" className="section-y bg-[#f8f8ff]">
      <Container className="flex flex-col gap-14">
        <SectionHeader eyebrow="Why Nexra" title="Built for teams who can’t afford mistakes" />
        <BenefitGrid />
      </Container>
    </section>
  );
}
