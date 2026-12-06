import { CountUp, Reveal } from "../lib/motion";
import { BoltOutline18, ClockOutline18, CurrencyDollarOutline18, StarGlyph18, UserOutline18 } from "../components/icons";
import { Container, Eyebrow, type IconType } from "../components/ui";

export const stats: Array<{ value: string; label: string; icon: IconType }> = [
  { value: "2.1M", label: "hours handed back to teams", icon: ClockOutline18 },
  { value: "63%", label: "faster time to resolution", icon: BoltOutline18 },
  { value: "4,000+", label: "companies run on Nexra", icon: UserOutline18 },
  { value: "$0.004", label: "average cost per task", icon: CurrencyDollarOutline18 },
];

export function RatingBadge() {
  return (
    <div className="inline-flex items-center gap-3.5 rounded-2xl border border-line bg-white px-5 py-3.5 shadow-[0_8px_24px_rgba(15,23,51,0.06)]">
      <CountUp value="4.9" className="text-[36px] leading-none font-semibold tracking-[-0.03em]" />
      <div className="flex flex-col gap-1">
        <div className="flex gap-0.5 text-[#f5b301]" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }, (_, i) => (
            <StarGlyph18 key={i} width={14} height={14} aria-hidden="true" />
          ))}
        </div>
        <p className="text-[13px] text-muted">Average from 12,000+ reviews</p>
      </div>
    </div>
  );
}

export function StatTiles() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 90} className="group flex flex-col gap-10 rounded-[20px] bg-[#f8f8ff] p-7 lg:gap-[66px]">
          <span className="flex size-11 items-center justify-center rounded-xl bg-brand text-white transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:-translate-y-1">
            <s.icon width={20} height={20} aria-hidden="true" />
          </span>
          <div className="flex flex-col gap-0.5">
            <CountUp value={s.value} className="text-[40px] leading-tight font-semibold tracking-[-0.03em] lg:text-[44px]" />
            <p className="text-[15px] text-body">{s.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function Results() {
  return (
    <section id="results" className="section-y bg-white">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="flex flex-col items-start gap-4">
            <Eyebrow>Proven results</Eyebrow>
            <h2 className="h-section max-w-[520px]">Real outcomes from real ops teams</h2>
          </Reveal>
          <Reveal delay={120}>
            <RatingBadge />
          </Reveal>
        </div>
        <StatTiles />
      </Container>
    </section>
  );
}
