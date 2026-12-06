import { useEffect, useState } from "react";
import heroImg from "../assets/img/hero-mountains.webp";
import ayesha from "../assets/img/avatar-ayesha.webp";
import marcus from "../assets/img/avatar-marcus.webp";
import sofia from "../assets/img/avatar-sofia.webp";
import daniel from "../assets/img/avatar-daniel.webp";
import jamie from "../assets/img/avatar-jamie.webp";
import wren from "../assets/img/avatar-wren.webp";
import northfold from "../assets/img/avatar-northfold.webp";
import sara from "../assets/img/avatar-sara.webp";
import { Parallax, useParallax } from "../lib/motion";
import {
  BellOutline18,
  HeadsetOutline18,
  MagnifierOutline18,
  PlusOutline18,
  ReceiptOutline18,
  ShieldCheckOutline18,
  TargetOutline18,
} from "../components/icons";
import { Avatar, BrandMark, ButtonLink, cx, StatusPill, type IconType } from "../components/ui";

function PersonTag({ src, label }: { src: string; label: string }) {
  return (
    <div className="float-y flex items-center gap-2 rounded-full border border-white bg-white/90 py-1.5 pr-4 pl-1.5 shadow-float backdrop-blur-[6px]">
      <Avatar src={src} size={28} />
      <span className="text-[14px] font-semibold whitespace-nowrap text-ink">{label}</span>
    </div>
  );
}

const agents: Array<{ name: string; team: string; stat: string; score: string; icon: IconType; tone: string; bg: string }> = [
  { name: "Atlas", team: "Support", stat: "1,284 tickets today", score: "98%", icon: HeadsetOutline18, tone: "#3d5afe", bg: "rgba(61,90,254,0.12)" },
  { name: "Ledger", team: "Finance", stat: "214 invoices matched", score: "100%", icon: ReceiptOutline18, tone: "#7c5cff", bg: "rgba(124,92,255,0.12)" },
  { name: "Scout", team: "Sales", stat: "42 leads enriched", score: "96%", icon: TargetOutline18, tone: "#06aed4", bg: "rgba(6,174,212,0.12)" },
  { name: "Sentinel", team: "IT", stat: "38 access requests", score: "99%", icon: ShieldCheckOutline18, tone: "#f79009", bg: "rgba(247,144,9,0.12)" },
];

type Row = { who: string; src: string; task: string; status: string; tone: "green" | "amber"; time: string };
const rows: Row[] = [
  { who: "Jamie Ortiz", src: jamie, task: "Refunded duplicate charge · $49.00", status: "Resolved", tone: "green", time: "2s" },
  { who: "Wren & Co.", src: wren, task: "Matched invoice #2291 to PO", status: "Matched", tone: "green", time: "14s" },
  { who: "Malik Haddad", src: ayesha, task: "Upgraded plan to annual", status: "Resolved", tone: "green", time: "1m" },
  { who: "Northfold Ltd", src: northfold, task: "Vendor credit · $1,240.00", status: "Review", tone: "amber", time: "3m" },
  { who: "Sara Lindqvist", src: sara, task: "Updated shipping address", status: "Resolved", tone: "green", time: "4m" },
];

const filters = ["All", "Needs review", "Done"] as const;

function Dashboard() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  // Small "live" tick so the activity table feels alive without real data.
  const [pulse, setPulse] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => setPulse((p) => (p + 1) % rows.length), 2600);
    return () => window.clearInterval(id);
  }, []);
  const visible = rows.filter((r) => (filter === "All" ? true : filter === "Done" ? r.tone === "green" : r.tone === "amber"));

  return (
    <div className="rounded-[20px] border border-line bg-white text-left">
      {/* App bar */}
      <div className="flex items-center justify-between border-b border-line px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-7">
          <div className="flex items-center gap-2">
            <BrandMark size={24} />
            <span className="text-[15px] font-semibold">Nexra</span>
          </div>
          <nav aria-label="Product preview" className="hidden items-center gap-7 text-[12px] font-medium text-muted md:flex">
            <span>Overview</span>
            <span className="font-semibold text-brand">Agents</span>
            <span>Approvals</span>
            <span>Reports</span>
            <span>Settings</span>
          </nav>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="hidden items-center gap-1.5 rounded-full bg-soft px-3 py-[7px] text-[11px] text-muted sm:flex">
            <MagnifierOutline18 width={13} height={13} aria-hidden="true" />
            Search agents, tasks…
          </span>
          <BellOutline18 width={16} height={16} aria-hidden="true" className="text-body" />
          <div className="flex">
            {[ayesha, marcus, sofia].map((s, i) => (
              <Avatar key={s} src={s} size={26} className={i < 2 ? "-mr-2" : ""} />
            ))}
          </div>
        </div>
      </div>
      {/* Body */}
      <div className="flex flex-col gap-4 rounded-b-[20px] bg-soft p-4 sm:p-5 md:flex-row">
        <div className="flex w-full shrink-0 flex-col gap-2.5 md:w-[300px]">
          <div className="flex items-center justify-between">
            <p className="text-[14px] font-semibold">Agents on shift</p>
            <span className="flex items-center gap-1 rounded-full bg-brand px-2.5 py-1 text-[11px] font-semibold text-white">
              <PlusOutline18 width={11} height={11} strokeWidth={2.2} aria-hidden="true" />
              New
            </span>
          </div>
          {agents.map((a) => (
            <div key={a.name} className="flex items-center gap-2.5 rounded-[14px] border border-line bg-white p-3 transition-transform duration-300 hover:-translate-y-0.5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px]" style={{ background: a.bg, color: a.tone }}>
                <a.icon width={18} height={18} aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <p className="text-[13px] font-semibold">{a.name}</p>
                  <span className="rounded-full bg-soft px-1.5 py-px text-[10px] font-semibold text-body">{a.team}</span>
                </div>
                <p className="text-[11px] text-muted">{a.stat}</p>
              </div>
              <span className="rounded-full bg-green-soft px-2 py-[3px] text-[10px] font-semibold text-green">{a.score}</span>
            </div>
          ))}
        </div>
        <div className="min-w-0 flex-1 overflow-hidden rounded-[14px] border border-line bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5">
            <div className="flex items-center gap-2">
              <p className="text-[14px] font-semibold">Live activity</p>
              <StatusPill size="xs" live>
                Live
              </StatusPill>
            </div>
            <div role="tablist" aria-label="Filter activity" className="flex rounded-full bg-soft p-[3px]">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={cx(
                    "rounded-full px-2.5 py-[5px] text-[10px] font-semibold transition-colors duration-300",
                    filter === f ? "bg-white text-ink shadow-[0_1px_1.5px_rgba(15,23,51,0.08)]" : "text-muted hover:text-ink",
                  )}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center border-t border-line bg-soft px-4 py-2.5 text-[10px] font-semibold text-muted">
            <span className="w-[130px] shrink-0 sm:w-[150px]">CUSTOMER</span>
            <span className="hidden flex-1 sm:block">TASK</span>
            <span className="ml-auto w-[96px] shrink-0 sm:ml-0">STATUS</span>
            <span className="w-[40px] shrink-0">TIME</span>
          </div>
          {visible.map((r, i) => (
            <div
              key={r.who}
              className={cx(
                "flex items-center border-t border-line px-4 py-2.5 text-[12px] transition-colors duration-700",
                rows.indexOf(r) === pulse && "bg-[#f5f7ff]",
              )}
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <span className="flex w-[130px] shrink-0 items-center gap-1.5 sm:w-[150px]">
                <Avatar src={r.src} size={22} />
                <span className="truncate font-semibold">{r.who}</span>
              </span>
              <span className="hidden min-w-0 flex-1 truncate text-body sm:block">{r.task}</span>
              <span className="ml-auto w-[96px] shrink-0 sm:ml-0">
                <StatusPill size="xs" tone={r.tone}>
                  {r.status}
                </StatusPill>
              </span>
              <span className="w-[40px] shrink-0 text-body">{r.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const bgRef = useParallax<HTMLImageElement>(-0.25, { scale: 1.12, fromTop: true, max: 240 });
  return (
    <section className="bg-white p-2 sm:p-3">
      <div className="relative isolate overflow-hidden rounded-[28px] sm:rounded-[40px]">
        {/* Mountain backdrop, faded in from the top (matches the Figma alpha mask) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 overflow-hidden"
          style={{ maskImage: "linear-gradient(to bottom, transparent 0%, #000 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 100%)" }}
        >
          <img
            ref={bgRef}
            src={heroImg}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-[50%_35%]"
            style={{ transform: "scale(1.12)" }}
            draggable={false}
          />
        </div>

        {/* Spacer for the fixed header */}
        <div className="h-[88px] sm:h-[96px]" />

        <div className="container-x relative pt-14 sm:pt-[72px] lg:pt-[136px]">
          {/* Floating people tags — desktop only */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
            <div className="container-x relative h-full !px-0">
              <Parallax fromTop speed={0.3} max={260} className="absolute top-[94px] right-0">
                <PersonTag src={marcus} label="Marcus · Head of CX" />
              </Parallax>
              <Parallax fromTop speed={0.35} max={300} className="absolute top-[296px] left-0">
                <PersonTag src={ayesha} label="Ayesha · Finance Lead" />
              </Parallax>
              <Parallax fromTop speed={0.5} max={420} className="absolute top-[604px] left-[62px] z-10">
                <PersonTag src={sofia} label="Sofia · RevOps" />
              </Parallax>
              <Parallax fromTop speed={0.45} max={380} className="absolute top-[594px] right-[63px] z-10">
                <PersonTag src={daniel} label="Daniel · IT Manager" />
              </Parallax>
            </div>
          </div>

          <div className="relative mx-auto flex max-w-[944px] flex-col items-center gap-5 text-center">
            <h1 className="h-display animate-fade-up text-balance text-ink">
              Hand the busywork to AI agents
              <br className="hidden md:block" /> Give your team its evenings back
            </h1>
            <p className="lead animate-fade-up max-w-[620px] [animation-delay:120ms]">
              Nexra agents resolve tickets, match invoices and clean your CRM around the clock — you just approve the edge cases.
            </p>
            <div className="animate-fade-up flex flex-wrap justify-center gap-3 pt-3 [animation-delay:220ms]">
              <ButtonLink to="/signup">Start free trial</ButtonLink>
              <ButtonLink to="/demo" variant="light">
                Watch 2-min demo
              </ButtonLink>
            </div>
          </div>

          {/* Product preview: overflows the bottom of the card like the design */}
          <div className="animate-fade-up relative mx-auto mt-12 -mb-24 max-w-[1040px] [animation-delay:340ms] sm:-mb-20 lg:mt-[43px] lg:-mb-[72px]">
            <div className="rounded-[22px] border-[1.5px] border-white/90 bg-white/55 p-2 shadow-panel backdrop-blur-[10px] sm:rounded-[28px] sm:p-2.5">
              <Dashboard />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
