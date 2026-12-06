import { useState, type FormEvent, type ReactNode } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import heroImg from "../assets/img/hero-mountains.webp";
import { Field, Honeypot } from "../components/Field";
import { Reveal } from "../lib/motion";
import { usePageMeta } from "../lib/meta";
import { checkPassword, createSubmitThrottle, isValidEmail, sanitizeText } from "../lib/security";
import { CheckOutline18, EyeOutline18, StarGlyph18 } from "../components/icons";
import { Button, CheckItem, cx } from "../components/ui";

function stateString(state: unknown, key: string, max = 254): string {
  if (state && typeof state === "object" && key in state) {
    const v = (state as Record<string, unknown>)[key];
    if (typeof v === "string") return sanitizeText(v, max);
  }
  return "";
}

function AuthShell({ title, lead, children, aside }: { title: string; lead: string; children: ReactNode; aside: ReactNode }) {
  return (
    <section className="bg-white p-2 sm:p-3">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#f1f3ff_0%,#f8f8ff_45%,#ffffff_100%)] sm:rounded-[40px]">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-60"
          style={{ maskImage: "linear-gradient(to bottom, transparent 20%, #000 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 20%, #000 100%)" }}
        >
          <img src={heroImg} alt="" className="size-full object-cover" draggable={false} />
        </div>
        <div className="h-[88px] sm:h-[96px]" />
        <div className="container-x grid items-center gap-12 pt-10 pb-16 lg:grid-cols-[1fr_520px] lg:gap-20 lg:pt-16 lg:pb-[120px]">
          <div className="animate-fade-up hidden flex-col gap-6 lg:flex">{aside}</div>
          <Reveal className="w-full">
            <div className="rounded-[28px] border border-line bg-white p-6 shadow-panel sm:p-10">
              <h1 className="text-[30px] leading-[1.15] font-semibold tracking-[-0.025em]">{title}</h1>
              <p className="mt-2 text-[15px] leading-[1.6] text-body">{lead}</p>
              <div className="mt-8">{children}</div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PasswordField({ value, onChange, error, autoComplete, label = "Password" }: { value: string; onChange: (v: string) => void; error?: string; autoComplete: string; label?: string }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <Field
        label={label}
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        maxLength={128}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        error={error}
        spellCheck={false}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? "Hide password" : "Show password"}
        aria-pressed={show}
        className={cx("absolute top-[38px] right-3 flex size-9 items-center justify-center rounded-full transition-colors hover:bg-soft", show ? "text-brand" : "text-muted")}
      >
        <EyeOutline18 width={18} height={18} aria-hidden="true" />
      </button>
    </div>
  );
}

const signupThrottle = createSubmitThrottle(5, 60_000);

export function Signup() {
  usePageMeta("Start your free trial", "Create your Nexra workspace — 14 days of Growth free, no credit card required.");
  const { state } = useLocation();
  const [params] = useSearchParams();
  const plan = params.get("plan") === "starter" ? "Starter" : "Growth";
  const template = stateString(state, "template", 80);
  const [name, setName] = useState("");
  const [email, setEmail] = useState(() => stateString(state, "email"));
  const [company, setCompany] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const pw = checkPassword(password);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (trap) return setDone(true);
    const clean = { name: sanitizeText(name, 80), email: sanitizeText(email, 254).toLowerCase(), company: sanitizeText(company, 120) };
    const next: Record<string, string> = {};
    if (!clean.name) next.name = "Enter your full name.";
    if (!isValidEmail(clean.email)) next.email = "Enter a valid work email.";
    if (!clean.company) next.company = "Enter your company name.";
    if (!pw.ok) next.password = "Your password doesn’t meet all the requirements yet.";
    if (!agree) next.agree = "Please accept the terms to continue.";
    if (Object.keys(next).length === 0 && !signupThrottle()) next.form = "Too many attempts — please wait a minute.";
    setErrors(next);
    if (Object.keys(next).length) return;
    // Send to your auth provider over HTTPS. Never store or log the raw password client-side.
    setPassword("");
    setDone(true);
  };

  return (
    <AuthShell
      title={done ? "Check your inbox" : "Start your free trial"}
      lead={done ? "We’ve sent a verification link to your work email. Click it to open your workspace." : `14 days of ${plan}, free. No credit card required.`}
      aside={
        <>
          <h2 className="h-display text-[48px]! leading-[1.1]">Your first agent, live this afternoon</h2>
          <ul className="flex flex-col gap-3">
            <CheckItem>Templates for support, finance, sales and IT</CheckItem>
            <CheckItem>Shadow mode — nothing runs until you say so</CheckItem>
            <CheckItem>Approvals in Slack, Teams or email</CheckItem>
            <CheckItem>SOC 2 Type II · your data never trains models</CheckItem>
          </ul>
          <div className="flex items-center gap-2.5">
            <div className="flex gap-0.5 text-[#f5b301]" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <StarGlyph18 key={i} width={16} height={16} />
              ))}
            </div>
            <p className="text-[14px] font-medium text-body">4.9/5 from 12,000+ reviews</p>
          </div>
        </>
      }
    >
      {done ? (
        <div role="status" className="flex flex-col items-center gap-4 py-6 text-center">
          <span className="flex size-14 items-center justify-center rounded-full bg-green-soft text-green">
            <CheckOutline18 width={26} height={26} strokeWidth={2.2} aria-hidden="true" />
          </span>
          <p className="text-[15px] text-body">Didn’t get it? Check spam, or contact support.</p>
          <Link to="/" className="text-[15px] font-semibold text-brand">
            Back to home
          </Link>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-5">
          {template && (
            <p className="rounded-xl bg-[#eef1ff] px-4 py-3 text-[14px] font-medium text-brand">
              Template: <span className="font-semibold">{template}</span>
            </p>
          )}
          <Field label="Full name" autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
          <Field label="Work email" type="email" inputMode="email" autoComplete="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
          <Field label="Company" autoComplete="organization" maxLength={120} value={company} onChange={(e) => setCompany(e.target.value)} error={errors.company} />
          <PasswordField value={password} onChange={setPassword} error={errors.password} autoComplete="new-password" />
          <ul className="-mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-2" aria-label="Password requirements">
            {pw.rules.map((r) => (
              <li key={r.label} className={cx("flex items-center gap-1.5 text-[13px] transition-colors", r.pass ? "text-green" : "text-muted")}>
                <CheckOutline18 width={13} height={13} strokeWidth={2.2} aria-hidden="true" />
                {r.label}
                <span className="sr-only">{r.pass ? "(met)" : "(not met)"}</span>
              </li>
            ))}
          </ul>
          <label className="flex items-start gap-3 text-[14px] text-body">
            <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-0.5 size-[18px] accent-[#3d5afe]" aria-invalid={!!errors.agree} />
            <span>
              I agree to the{" "}
              <Link to="/legal/terms" className="font-semibold text-brand">
                Terms
              </Link>{" "}
              and{" "}
              <Link to="/legal/privacy" className="font-semibold text-brand">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.agree && <p className="-mt-3 text-[13px] text-red">{errors.agree}</p>}
          <Honeypot value={trap} onChange={setTrap} />
          {errors.form && (
            <p role="alert" className="text-[14px] font-medium text-red">
              {errors.form}
            </p>
          )}
          <Button type="submit" arrow className="w-full">
            Create workspace
          </Button>
          <p className="text-center text-[14px] text-body">
            Already have an account?{" "}
            <Link to="/login" className="font-semibold text-brand">
              Log in
            </Link>
          </p>
        </form>
      )}
    </AuthShell>
  );
}

const loginThrottle = createSubmitThrottle(5, 5 * 60_000);

export function Login() {
  usePageMeta("Log in", "Log in to your Nexra workspace.");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const clean = sanitizeText(email, 254).toLowerCase();
    if (!isValidEmail(clean) || password.length < 1) return setError("Enter your email and password.");
    if (!loginThrottle()) return setError("Too many attempts. Please wait a few minutes and try again.");
    // Authenticate against your identity provider here. Generic message avoids account enumeration.
    setPassword("");
    setError("We couldn’t sign you in with those details. Check them and try again, or reset your password.");
  };

  return (
    <AuthShell
      title="Welcome back"
      lead="Log in to your Nexra workspace."
      aside={
        <>
          <h2 className="h-display text-[48px]! leading-[1.1]">Your agents worked while you were away</h2>
          <p className="lead">Catch up on approvals, check today’s ROI and see what your agents handled overnight.</p>
        </>
      }
    >
      <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
        <Field label="Work email" type="email" inputMode="email" autoComplete="username" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} />
        <PasswordField value={password} onChange={setPassword} autoComplete="current-password" />
        <div className="-mt-2 flex justify-end">
          <Link to="/contact" className="text-[14px] font-semibold text-brand">
            Forgot password?
          </Link>
        </div>
        {error && (
          <p role="alert" className="rounded-xl bg-[#fdecea] px-4 py-3 text-[14px] font-medium text-red">
            {error}
          </p>
        )}
        <Button type="submit" className="w-full">
          Log in
        </Button>
        <Button type="button" variant="light" className="w-full" onClick={() => setError("Single sign-on is available on Enterprise plans. Ask your admin for your SSO link.")}>
          Continue with SSO
        </Button>
        <p className="text-center text-[14px] text-body">
          New to Nexra?{" "}
          <Link to="/signup" className="font-semibold text-brand">
            Start free trial
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
