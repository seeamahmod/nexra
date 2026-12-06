import { Reveal } from "../lib/motion";
import { CheckOutline18, SparkleGlyph18, XmarkOutline18 } from "../components/icons";
import { Container, SectionHeader } from "../components/ui";

const without = [
  "Hours a day copy-pasting between tools",
  "Tickets wait overnight for a reply",
  "Month-end close takes a full week",
  "Duplicate, outdated CRM records",
  "No idea what automation actually saves",
];
const withNexra = [
  "Agents move data between tools for you",
  "Replies in under a minute, 24/7",
  "Books close 4 days faster",
  "A clean CRM that updates itself",
  "Live ROI for every single agent",
];

export default function Comparison() {
  return (
    <section id="compare" className="section-y bg-white">
      <Container className="flex flex-col gap-14">
        <SectionHeader eyebrow="Before & after" title="Your ops team, before and after Nexra" />
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="flex flex-col gap-[22px] rounded-[24px] border border-line bg-[#f8f8ff] p-7 sm:p-9">
            <h3 className="text-[22px] font-semibold tracking-[-0.01em] text-body">Without Nexra</h3>
            <hr className="border-line" />
            <ul className="flex flex-col gap-[22px]">
              {without.map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span aria-hidden="true" className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#feedec] text-red">
                    <XmarkOutline18 width={13} height={13} strokeWidth={2} />
                  </span>
                  <span className="text-[16px] font-medium text-body">
                    <span className="sr-only">Problem: </span>
                    {t}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal
            delay={120}
            className="flex flex-col gap-[22px] rounded-[24px] border-[1.5px] border-brand/35 bg-[linear-gradient(149deg,#f1f3ff_0%,#f6f0ff_71%)] p-7 shadow-[0_16px_40px_rgba(15,23,51,0.08)] sm:p-9"
          >
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="bg-brand-gradient flex size-7 items-center justify-center rounded-lg text-white">
                <SparkleGlyph18 width={16} height={16} />
              </span>
              <h3 className="text-[22px] font-semibold tracking-[-0.01em]">With Nexra</h3>
            </div>
            <hr className="border-brand/20" />
            <ul className="flex flex-col gap-[22px]">
              {withNexra.map((t, i) => (
                <li key={t} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="flex size-6 shrink-0 items-center justify-center rounded-full bg-green-soft text-green"
                    style={{ animationDelay: `${i * 80}ms` }}
                  >
                    <CheckOutline18 width={13} height={13} strokeWidth={2.2} />
                  </span>
                  <span className="text-[16px] font-semibold">{t}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
