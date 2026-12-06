import { useState } from "react";
import { Parallax, Reveal, useInView } from "../lib/motion";
import { ChartLineOutline18, ClockOutline18, CreditCardOutline18, EyeOutline18, FileContentOutline18 } from "../components/icons";
import { ButtonLink, Container, cx, Eyebrow, StatusPill } from "../components/ui";

// [finance, support] bar heights (px at 180px chart height) per period
const data: Record<"7D" | "30D" | "90D", { total: string; delta: string; bars: Array<[number, number]> }> = {
  "7D": { total: "462 h", delta: "+9% WoW", bars: [[20, 34], [28, 40], [34, 30], [22, 48], [40, 44], [30, 58], [44, 52], [38, 62], [52, 60], [62, 78]] },
  "30D": { total: "1,926 h", delta: "+24% MoM", bars: [[30, 30], [40, 40], [24, 46], [58, 52], [36, 60], [60, 70], [70, 80], [54, 66], [70, 90], [80, 96]] },
  "90D": { total: "5,410 h", delta: "+61% QoQ", bars: [[18, 22], [26, 30], [30, 36], [36, 40], [40, 52], [48, 58], [56, 64], [62, 72], [72, 84], [84, 92]] },
};
const periods = Object.keys(data) as Array<keyof typeof data>;

const chips = [
  { label: "24/7 coverage", icon: ClockOutline18 },
  { label: "Live accuracy", icon: EyeOutline18 },
  { label: "Cost per task", icon: CreditCardOutline18 },
  { label: "Weekly ROI report", icon: ChartLineOutline18 },
];

export function AnalyticsPanel() {
  const [period, setPeriod] = useState<keyof typeof data>("30D");
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.3 });
  const d = data[period];
  return (
    <div className="flex w-full flex-col gap-4 rounded-[18px] bg-white p-4 shadow-[0_20px_50px_rgba(15,23,51,0.12)] sm:p-[22px]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <p className="text-[13px] font-semibold text-muted">Hours saved</p>
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[24px] font-semibold tracking-[-0.02em] sm:text-[28px]">{d.total}</p>
            <StatusPill>{d.delta}</StatusPill>
          </div>
        </div>
        <div role="tablist" aria-label="Time range" className="flex rounded-[10px] bg-[#f8f8ff] p-[3px]">
          {periods.map((p) => (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={period === p}
              onClick={() => setPeriod(p)}
              className={cx(
                "rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors duration-300",
                period === p ? "bg-white text-ink shadow-[0_1px_1.5px_rgba(15,23,51,0.08)]" : "text-muted hover:text-ink",
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      {/* Bars grow in on scroll and re-animate when the range changes */}
      <div ref={ref} className="flex h-[180px] items-end gap-2 sm:gap-3" role="img" aria-label={`Hours saved by finance and support agents, ${period}`}>
        {d.bars.map(([fin, sup], i) => {
          const last = i === d.bars.length - 1;
          return (
            <div
              key={i}
              className="flex flex-1 origin-bottom flex-col items-center transition-transform duration-[900ms] ease-[var(--ease-out-soft)]"
              style={{ transform: inView ? "scaleY(1)" : "scaleY(0)", transitionDelay: `${i * 55}ms` }}
            >
              <div
                className={cx("w-full max-w-[26px] rounded-t-md transition-[height] duration-700 ease-[var(--ease-out-soft)]", last ? "bg-violet" : "bg-violet/35")}
                style={{ height: fin }}
              />
              <div
                className={cx("w-full max-w-[26px] transition-[height] duration-700 ease-[var(--ease-out-soft)]", last ? "bg-brand" : "bg-brand/55")}
                style={{ height: sup }}
              />
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-3 gap-2 font-semibold sm:gap-3">
        {[
          ["Accuracy", "98.4%"],
          ["Cost / task", "$0.004"],
          ["ROI", "31×"],
        ].map(([k, v]) => (
          <div key={k} className="flex flex-col gap-[3px] rounded-xl bg-[#f8f8ff] p-3">
            <p className="text-[11px] text-muted">{k}</p>
            <p className="text-[16px] tracking-[-0.01em] sm:text-[18px]">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Analytics() {
  return (
    <section id="analytics" className="section-y bg-white">
      <Container className="grid items-center gap-12 lg:grid-cols-[500px_1fr] lg:gap-20">
        <Reveal className="order-2 flex flex-col items-start gap-7 lg:order-1">
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>Analytics</Eyebrow>
            <h2 className="h-section">Know exactly what every agent is worth</h2>
            <p className="lead">Track hours saved, accuracy and cost per task in real time — and prove ROI to finance in one click.</p>
          </div>
          <ul className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {chips.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-2.5 rounded-[14px] border border-line bg-white px-4 py-3.5 transition-colors duration-300 hover:border-brand/40">
                <Icon width={18} height={18} aria-hidden="true" className="text-brand" />
                <span className="text-[15px] font-semibold">{label}</span>
              </li>
            ))}
          </ul>
          <ButtonLink to="/why-nexra#analytics" arrow>
            See analytics
          </ButtonLink>
        </Reveal>
        <Reveal delay={120} className="relative order-1 flex min-h-[460px] items-center justify-center rounded-[28px] bg-[linear-gradient(139deg,#eef1ff_0%,#f4eeff_71%)] px-4 pt-20 pb-10 sm:p-10 lg:order-2 lg:h-[540px]">
          <div className="w-full max-w-[540px]">
            <AnalyticsPanel />
          </div>
          <Parallax speed={0.45} max={36} className="absolute top-4 left-4 sm:top-6 lg:-left-6">
            <div className="flex items-center gap-2.5 rounded-[14px] bg-ink p-3.5 shadow-[0_16px_34px_rgba(15,23,51,0.22)]">
              <FileContentOutline18 width={18} height={18} aria-hidden="true" className="text-white" />
              <div>
                <p className="text-[12px] font-semibold text-white">Weekly ROI report</p>
                <p className="text-[11px] text-[#a9b1c7]">Sent to finance@ · Mon 9:00</p>
              </div>
            </div>
          </Parallax>
        </Reveal>
      </Container>
    </section>
  );
}
