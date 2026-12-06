import { useState } from "react";
import a1 from "../assets/img/avatar-appr-1.webp";
import a2 from "../assets/img/avatar-appr-2.webp";
import a3 from "../assets/img/avatar-appr-3.webp";
import { Parallax, Reveal } from "../lib/motion";
import { BoltOutline18, CheckOutline18, EyeOutline18, ShieldCheckOutline18 } from "../components/icons";
import { ButtonLink, Container, cx, Eyebrow, IconTile, StatusPill, type IconType } from "../components/ui";

const items = [
  { id: "credit", title: "Vendor credit", meta: "Ledger · Wren & Co.", amount: "$1,240.00", src: a1 },
  { id: "refund", title: "Downgrade refund", meta: "Atlas · Northfold Ltd", amount: "$860.00", src: a2 },
  { id: "renewal", title: "Contract renewal", meta: "Keeper · Halcyon", amount: "$24,000/yr", src: a3 },
];

export const featurePoints: Array<{ title: string; body: string; icon: IconType }> = [
  { title: "Spend & risk limits", body: "Set caps per agent, per action, per customer.", icon: ShieldCheckOutline18 },
  { title: "Full reasoning trace", body: "See every tool call and why it was made.", icon: EyeOutline18 },
  { title: "One-click approve", body: "Approve from Nexra, Slack or email.", icon: BoltOutline18 },
];

export function FeaturePoint({ title, body, icon }: { title: string; body: string; icon: IconType }) {
  return (
    <li className="flex items-start gap-4">
      <IconTile icon={icon} size={44} />
      <div className="flex flex-col gap-1">
        <p className="text-[17px] font-semibold">{title}</p>
        <p className="text-[15px] text-body">{body}</p>
      </div>
    </li>
  );
}

export function ApprovalsPanel() {
  const [approved, setApproved] = useState<string[]>([]);
  const pending = items.length - approved.length;
  return (
    <div className="flex w-full flex-col gap-3 rounded-[18px] bg-white p-4 shadow-[0_20px_50px_rgba(15,23,51,0.12)] sm:p-5">
      <div className="flex items-center justify-between">
        <p className="text-[16px] font-semibold">Approvals</p>
        <StatusPill tone={pending ? "amber" : "green"}>{pending ? `${pending} pending` : "All clear"}</StatusPill>
      </div>
      {items.map((it) => {
        const done = approved.includes(it.id);
        return (
          <div key={it.id} className="flex items-center gap-3 rounded-[14px] border border-line p-3 sm:p-3.5">
            <img src={it.src} alt="" width={36} height={36} loading="lazy" className="size-9 shrink-0 rounded-full" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-semibold">{it.title}</p>
              <p className="truncate text-[12px] text-muted">{it.meta}</p>
            </div>
            <p className="hidden text-[14px] font-semibold whitespace-nowrap sm:block">{it.amount}</p>
            <button
              type="button"
              onClick={() => setApproved((a) => (done ? a.filter((x) => x !== it.id) : [...a, it.id]))}
              aria-pressed={done}
              aria-label={`${done ? "Undo approval of" : "Approve"} ${it.title} ${it.amount}`}
              className={cx(
                "flex h-[30px] min-w-[76px] items-center justify-center gap-1 rounded-lg px-3 text-[12px] font-semibold transition-colors duration-300",
                done ? "bg-green-soft text-green" : "bg-brand text-white hover:bg-[#2f4bf0]",
              )}
            >
              {done && <CheckOutline18 width={12} height={12} strokeWidth={2.4} aria-hidden="true" />}
              {done ? "Done" : "Approve"}
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default function Approvals() {
  return (
    <section id="approvals" className="section-y bg-white">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_500px] lg:gap-20">
        <Reveal className="relative flex min-h-[460px] items-center justify-center rounded-[28px] bg-[linear-gradient(139deg,#eef1ff_0%,#f4eeff_71%)] px-4 py-10 sm:p-10 lg:h-[540px]">
          <div className="w-full max-w-[540px]">
            <ApprovalsPanel />
          </div>
          <Parallax speed={0.4} max={70} className="absolute right-4 bottom-6 sm:right-[66px] sm:bottom-[29px]">
            <div className="flex items-center gap-2.5 rounded-[14px] border border-line bg-white p-3.5 shadow-[0_16px_34px_rgba(15,23,51,0.14)]">
              <span aria-hidden="true" className="flex size-[30px] items-center justify-center rounded-lg bg-[#4a154b] text-[15px] font-semibold text-white">
                #
              </span>
              <div className="text-[12px]">
                <p className="font-semibold">#finance-approvals</p>
                <p className="text-body">Ayesha approved $1,240.00 ✓</p>
              </div>
            </div>
          </Parallax>
        </Reveal>
        <Reveal delay={120} className="flex flex-col items-start gap-7">
          <div className="flex flex-col items-start gap-4">
            <Eyebrow>Human in the loop</Eyebrow>
            <h2 className="h-section">Stay in control without staying in the queue</h2>
            <p className="lead">
              Agents handle the routine. Anything risky, unusual or expensive lands in one approvals inbox — with the full context attached.
            </p>
          </div>
          <ul className="flex flex-col gap-[18px]">
            {featurePoints.map((p) => (
              <FeaturePoint key={p.title} {...p} />
            ))}
          </ul>
          <ButtonLink to="/why-nexra#approvals" arrow>
            Explore approvals
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
