import { useRef, useState } from "react";
import connectors from "../assets/img/hub-connectors.svg";
import { Parallax, Reveal, useScrollProgress } from "../lib/motion";
import {
  BoltOutline18,
  ChartLineOutline18,
  ChatBubbleOutline18,
  CheckOutline18,
  EyeOutline18,
  GlobeOutline18,
  LinkOutline18,
  ShieldCheckOutline18,
  SparkleGlyph18,
  UserOutline18,
} from "../components/icons";
import { Container, cx, IconTile, SectionHeader, type IconType } from "../components/ui";

const steps: Array<{ k: string; v: string; icon: IconType }> = [
  { k: "TRIGGER", v: "New ticket in Zendesk", icon: BoltOutline18 },
  { k: "READ", v: "Order history · Stripe", icon: EyeOutline18 },
  { k: "DECIDE", v: "Policy: refund < $500", icon: ShieldCheckOutline18 },
  { k: "ACT", v: "Refund + reply in brand voice", icon: CheckOutline18 },
  { k: "LOG", v: "Audit trail · $0.004", icon: ChartLineOutline18 },
];

type Callout = { title: string; body: string; icon: IconType; pos: string };
const left: Callout[] = [
  { title: "120+ integrations", body: "Zendesk, Stripe, Slack…", icon: LinkOutline18, pos: "top-[60px] left-0" },
  { title: "Long-term memory", body: "Remembers every customer", icon: ChatBubbleOutline18, pos: "top-[248px] left-0" },
  { title: "40+ languages", body: "Native-level replies", icon: GlobeOutline18, pos: "top-[440px] left-0" },
];
const right: Callout[] = [
  { title: "Guardrails", body: "Limits per agent & action", icon: ShieldCheckOutline18, pos: "top-[60px] right-[14px]" },
  { title: "Approvals", body: "Slack, email or in-app", icon: UserOutline18, pos: "top-[248px] right-[12px]" },
  { title: "Analytics", body: "ROI, accuracy, cost", icon: ChartLineOutline18, pos: "top-[440px] right-[44px]" },
];

function CalloutCard({ title, body, icon }: Omit<Callout, "pos">) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-white py-3.5 pr-[18px] pl-3.5 shadow-[0_10px_24px_rgba(15,23,51,0.08)] transition-transform duration-500 ease-[var(--ease-out-soft)] hover:-translate-y-1">
      <IconTile icon={icon} />
      <div>
        <p className="text-[15px] font-semibold whitespace-nowrap">{title}</p>
        <p className="text-[12px] whitespace-nowrap text-muted">{body}</p>
      </div>
    </div>
  );
}

/** The agent console in the middle of the hub; highlights each pipeline step in turn. */
export function Console() {
  const [active, setActive] = useState(3);
  return (
    <div className="flex w-full max-w-[400px] flex-col gap-3.5 rounded-[22px] bg-white p-5 shadow-[0_24px_60px_rgba(15,23,51,0.14)]">
      <div className="flex items-center gap-2.5">
        <span className="bg-brand-gradient flex size-9 items-center justify-center rounded-[10px] text-white">
          <SparkleGlyph18 width={20} height={20} aria-hidden="true" />
        </span>
        <div className="font-semibold">
          <p className="text-[15px]">Atlas · Support agent</p>
          <p className="text-[12px] text-green">Live · 2,140 tasks this week</p>
        </div>
      </div>
      <ol className="flex flex-col gap-3.5">
        {steps.map((s, i) => {
          const on = i === active;
          return (
            <li key={s.k}>
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className={cx(
                  "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors duration-300",
                  on ? "border-brand/40 bg-[#eef1ff]" : "border-transparent bg-[#f8f8ff]",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    "flex size-[30px] shrink-0 items-center justify-center rounded-lg transition-colors duration-300",
                    on ? "bg-brand text-white" : "bg-white text-brand",
                  )}
                >
                  <s.icon width={14} height={14} />
                </span>
                <span className="font-semibold">
                  <span className="block text-[10px] tracking-[0.06em] text-muted">{s.k}</span>
                  <span className="block text-[13px]">{s.v}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export default function Hub() {
  const stageRef = useRef<HTMLDivElement>(null);
  const linesRef = useRef<HTMLImageElement>(null);
  // [draw-on-scroll] — reveal the connector lines outward from the console as the stage scrolls in
  useScrollProgress(stageRef, (p) => {
    const el = linesRef.current;
    if (!el) return;
    const hidden = (1 - Math.min(1, p * 1.5)) * 50;
    el.style.clipPath = `inset(0 ${hidden.toFixed(2)}% 0 ${hidden.toFixed(2)}%)`;
  });

  return (
    <section id="platform" className="section-y bg-[#f8f8ff]">
      <Container className="flex flex-col gap-14">
        <SectionHeader
          eyebrow="All-in-one"
          title="Everything an agent needs, in one console"
          lead="From the first trigger to the final audit log — no glue code, no extra tools."
          className="[&>p]:max-w-none"
        />

        {/* Desktop hub-and-spoke stage */}
        <div ref={stageRef} className="relative hidden h-[560px] lg:block">
          <img
            ref={linesRef}
            src={connectors}
            alt=""
            aria-hidden="true"
            className="absolute top-[90px] h-[381.5px] w-[calc(100%-440px)] left-[220px]"
            style={{ clipPath: "inset(0 50% 0 50%)" }}
            draggable={false}
          />
          <Reveal className="absolute top-[70px] left-1/2 w-[400px] -translate-x-1/2">
            <Console />
          </Reveal>
          {[...left, ...right].map((c) => (
            <Parallax key={c.title} speed={0.25} max={60} className={cx("absolute", c.pos)}>
              <CalloutCard title={c.title} body={c.body} icon={c.icon} />
            </Parallax>
          ))}
        </div>

        {/* Tablet / mobile: console then capability cards */}
        <div className="flex flex-col items-center gap-6 lg:hidden">
          <Reveal className="flex w-full justify-center">
            <Console />
          </Reveal>
          <div className="grid w-full max-w-[720px] gap-3 sm:grid-cols-2">
            {[...left, ...right].map((c, i) => (
              <Reveal key={c.title} delay={(i % 2) * 80}>
                <CalloutCard title={c.title} body={c.body} icon={c.icon} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
