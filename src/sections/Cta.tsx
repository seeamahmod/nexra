import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import grid from "../assets/img/cta-grid.svg";
import { Parallax, Reveal } from "../lib/motion";
import { createSubmitThrottle, isValidEmail, sanitizeText } from "../lib/security";
import { CheckOutline18, EnvelopeOutline18, SparkleGlyph18, StarGlyph18 } from "../components/icons";
import { Container, cx } from "../components/ui";

const throttle = createSubmitThrottle(5, 60_000);

/** Email capture → hands the address to /signup through router state (never the URL). */
export function EmailCapture({ tone = "onBrand" }: { tone?: "onBrand" | "onLight" }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = sanitizeText(email, 254).toLowerCase();
    if (!isValidEmail(clean)) return setError("Enter a valid work email.");
    if (!throttle()) return setError("Too many attempts — please wait a minute.");
    setError("");
    navigate("/signup", { state: { email: clean } });
  };

  return (
    <form onSubmit={onSubmit} noValidate className="w-full">
      <div
        className={cx(
          "flex w-full flex-col gap-2 rounded-[28px] bg-white p-1.5 sm:flex-row sm:items-center sm:rounded-full sm:pl-4",
          tone === "onLight" && "border border-line",
          error && "ring-2 ring-red/60",
        )}
      >
        <label className="flex min-w-0 flex-1 items-center gap-2 px-3 py-2.5 sm:py-0">
          <EnvelopeOutline18 width={18} height={18} aria-hidden="true" className="shrink-0 text-muted" />
          <span className="sr-only">Work email</span>
          <input
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={254}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your work email"
            aria-invalid={!!error}
            className="w-full min-w-0 bg-transparent text-[15px] text-ink outline-none placeholder:text-muted"
          />
        </label>
        <button
          type="submit"
          className="h-[52px] shrink-0 rounded-full bg-brand px-[26px] text-[15px] font-semibold text-white shadow-brand transition-[background-color,transform] duration-300 hover:bg-[#2f4bf0] active:scale-[0.98]"
        >
          Get started
        </button>
      </div>
      <p role="alert" className={cx("mt-2 min-h-[20px] text-[13px] font-medium", tone === "onBrand" ? "text-white" : "text-red")}>
        {error}
      </p>
    </form>
  );
}

const steps = ["Connect Zendesk", "Write the job in plain English", "Test in shadow mode"];

export default function Cta() {
  const [launched, setLaunched] = useState(false);
  return (
    <section className="bg-white py-[72px] md:py-[96px] lg:py-[100px]">
      <Container>
        <Reveal className="relative isolate flex flex-col gap-10 overflow-hidden rounded-[32px] bg-brand px-6 pt-12 sm:px-10 lg:flex-row lg:items-end lg:px-16 lg:pt-16">
          <Parallax speed={0.1} max={40} className="pointer-events-none absolute inset-x-0 -top-10 -z-10 h-[calc(100%+80px)]">
            <img src={grid} alt="" aria-hidden="true" className="size-full" draggable={false} />
          </Parallax>
          <div className="flex flex-col gap-6 pb-0 lg:w-[520px] lg:shrink-0 lg:pb-16">
            <h2 className="text-[34px] leading-[1.12] font-semibold tracking-[-0.025em] text-white sm:text-[42px] lg:text-[48px]">Ready to hand off the busywork?</h2>
            <p className="max-w-[480px] text-[17px] leading-[1.6] text-[#dce1ff] sm:text-[18px]">
              Launch your first agent in 10 minutes. Free for 14 days — no credit card required.
            </p>
            <EmailCapture />
            <div className="-mt-2 flex items-center gap-2.5">
              <div className="flex gap-0.5 text-[#f5b301]" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <StarGlyph18 key={i} width={14} height={14} />
                ))}
              </div>
              <p className="text-[14px] font-medium text-[#dce1ff]">4.9/5 from 12,000+ reviews</p>
            </div>
          </div>
          <Parallax speed={0.2} max={50} className="relative -mb-6 w-full self-center lg:mb-0 lg:ml-auto lg:w-[512px] lg:self-center lg:pb-16">
            <div className="flex flex-col gap-3.5 rounded-[18px] bg-white p-5 shadow-[0_-10px_40px_rgba(15,23,51,0.2)]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="bg-brand-gradient flex size-[26px] items-center justify-center rounded-[7px] text-white">
                    <SparkleGlyph18 width={15} height={15} />
                  </span>
                  <p className="text-[15px] font-semibold">Your first agent</p>
                </div>
                <span className="flex items-center gap-1 rounded-full bg-green-soft px-2.5 py-[3px] text-[11px] font-semibold text-green">
                  <span aria-hidden="true" className="live-dot size-1.5 rounded-full bg-green" /> Live
                </span>
              </div>
              {steps.map((s) => (
                <div key={s} className="flex items-center gap-3 rounded-xl bg-[#f8f8ff] px-3.5 py-3">
                  <span aria-hidden="true" className="flex size-[22px] items-center justify-center rounded-full bg-green text-white">
                    <CheckOutline18 width={12} height={12} strokeWidth={2.4} />
                  </span>
                  <p className="text-[14px] font-semibold text-body">{s}</p>
                </div>
              ))}
              <div className="flex items-center gap-3 rounded-xl border border-brand/35 bg-[#eef1ff] px-3.5 py-3">
                <span
                  aria-hidden="true"
                  className={cx("flex size-[22px] items-center justify-center rounded-full text-[11px] font-semibold text-white transition-colors", launched ? "bg-green" : "bg-brand")}
                >
                  {launched ? <CheckOutline18 width={12} height={12} strokeWidth={2.4} /> : "4"}
                </span>
                <p className="flex-1 text-[14px] font-semibold">{launched ? "Agent is live" : "Go live"}</p>
                <button
                  type="button"
                  onClick={() => setLaunched((l) => !l)}
                  className="rounded-lg bg-brand px-2.5 py-[5px] text-[12px] font-semibold text-white transition-colors hover:bg-[#2f4bf0]"
                >
                  {launched ? "Undo" : "Launch"}
                </button>
              </div>
            </div>
          </Parallax>
        </Reveal>
      </Container>
    </section>
  );
}
