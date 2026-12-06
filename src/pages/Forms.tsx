import { useState, type FormEvent, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import PageHero from "../components/PageHero";
import { Field, Honeypot, Select, TextArea } from "../components/Field";
import { RatingBadge } from "../sections/Results";
import { SupportCard } from "../sections/Faq";
import { Reveal } from "../lib/motion";
import { usePageMeta } from "../lib/meta";
import { createSubmitThrottle, isValidEmail, sanitizeMultiline, sanitizeText } from "../lib/security";
import { CheckOutline18, ClockOutline18, EnvelopeOutline18, HeadsetOutline18, ShieldCheckOutline18 } from "../components/icons";
import { Button, ButtonLink, CheckItem, Container, IconTile, type IconType } from "../components/ui";

const FREE_MAIL = /@(gmail|yahoo|hotmail|outlook|icloud|aol|proton(mail)?|gmx|mail)\./i;

/** Router state is user-controllable — only accept a short plain string. */
function stateString(state: unknown, key: string, max = 120): string {
  if (state && typeof state === "object" && key in state) {
    const v = (state as Record<string, unknown>)[key];
    if (typeof v === "string") return sanitizeText(v, max);
  }
  return "";
}

function FormCard({ children }: { children: ReactNode }) {
  return <div className="rounded-[28px] border border-line bg-white p-6 shadow-[0_20px_50px_rgba(15,23,51,0.06)] sm:p-10">{children}</div>;
}

function Success({ title, body, reset }: { title: string; body: string; reset: () => void }) {
  return (
    <div role="status" className="animate-fade-up flex flex-col items-center gap-4 py-10 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-green-soft text-green">
        <CheckOutline18 width={26} height={26} strokeWidth={2.2} aria-hidden="true" />
      </span>
      <h2 className="text-[26px] font-semibold tracking-[-0.02em]">{title}</h2>
      <p className="max-w-[420px] text-[16px] leading-[1.6] text-body">{body}</p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <ButtonLink to="/" variant="light">
          Back to home
        </ButtonLink>
        <Button type="button" variant="dark" onClick={reset}>
          Send another
        </Button>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Book a demo                                                         */
/* ------------------------------------------------------------------ */

const demoThrottle = createSubmitThrottle(3, 60_000);
type DemoForm = { first: string; last: string; email: string; company: string; size: string; useCase: string; message: string };
const emptyDemo: DemoForm = { first: "", last: "", email: "", company: "", size: "", useCase: "", message: "" };

export function Demo() {
  usePageMeta("Book a demo", "See Nexra agents working on your own workflows in a 30-minute personalised demo.");
  const [form, setForm] = useState<DemoForm>(emptyDemo);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoForm | "form", string>>>({});
  const [trap, setTrap] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k: keyof DemoForm) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (trap) return setDone(true);
    const clean = {
      first: sanitizeText(form.first, 60),
      last: sanitizeText(form.last, 60),
      email: sanitizeText(form.email, 254).toLowerCase(),
      company: sanitizeText(form.company, 120),
      size: sanitizeText(form.size, 30),
      useCase: sanitizeText(form.useCase, 60),
      message: sanitizeMultiline(form.message, 1500),
    };
    const next: typeof errors = {};
    if (!clean.first) next.first = "Enter your first name.";
    if (!clean.last) next.last = "Enter your last name.";
    if (!isValidEmail(clean.email)) next.email = "Enter a valid work email.";
    else if (FREE_MAIL.test(clean.email)) next.email = "Please use your work email.";
    if (!clean.company) next.company = "Enter your company name.";
    if (!clean.size) next.size = "Choose your team size.";
    if (!clean.useCase) next.useCase = "Choose a use case.";
    if (Object.keys(next).length === 0 && !demoThrottle()) next.form = "Too many attempts — please wait a minute.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true);
    // Send `clean` to your CRM/scheduling backend here (server-side validation required).
    await new Promise((r) => setTimeout(r, 700));
    setSending(false);
    setDone(true);
  };

  return (
    <>
      <PageHero
        eyebrow="Book a demo"
        title="See your first agent working on your own data"
        lead="30 minutes with a product specialist. We’ll map one workflow, build the agent live and show you the ROI you can expect."
      />
      <section className="section-y bg-white">
        <Container className="grid items-start gap-12 lg:grid-cols-[1fr_520px] lg:gap-20">
          <Reveal className="order-2 flex flex-col gap-8 lg:order-1">
            <div className="flex flex-col gap-4">
              <h2 className="h-section">What to expect</h2>
              <ul className="flex flex-col gap-3">
                <CheckItem>A walkthrough tailored to your team — support, finance, sales or IT</CheckItem>
                <CheckItem>A live agent built on one of your real workflows</CheckItem>
                <CheckItem>An ROI estimate you can take to finance</CheckItem>
                <CheckItem>Answers on security, SSO and data residency</CheckItem>
              </ul>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {([
                [ClockOutline18, "30 minutes", "No prep needed"],
                [HeadsetOutline18, "Live specialist", "Not a sales script"],
                [ShieldCheckOutline18, "NDA on request", "Your data stays yours"],
              ] as Array<[IconType, string, string]>).map(([Icon, t, s]) => (
                <div key={t} className="flex flex-col gap-3 rounded-[20px] bg-[#f8f8ff] p-5">
                  <IconTile icon={Icon} />
                  <p className="text-[15px] font-semibold">{t}</p>
                  <p className="text-[13px] text-muted">{s}</p>
                </div>
              ))}
            </div>
            <RatingBadge />
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2">
            <FormCard>
              {done ? (
                <Success
                  title="You’re booked in"
                  body="Thanks! A product specialist will email you within one business day to pick a time that works."
                  reset={() => {
                    setForm(emptyDemo);
                    setDone(false);
                  }}
                />
              ) : (
                <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-5">
                  <h2 className="text-[24px] font-semibold tracking-[-0.02em]">Book your demo</h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="First name" autoComplete="given-name" maxLength={60} value={form.first} onChange={set("first")} error={errors.first} />
                    <Field label="Last name" autoComplete="family-name" maxLength={60} value={form.last} onChange={set("last")} error={errors.last} />
                  </div>
                  <Field label="Work email" type="email" inputMode="email" autoComplete="email" maxLength={254} value={form.email} onChange={set("email")} error={errors.email} />
                  <Field label="Company" autoComplete="organization" maxLength={120} value={form.company} onChange={set("company")} error={errors.company} />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Select label="Team size" options={["1–10", "11–50", "51–200", "201–1,000", "1,000+"]} value={form.size} onChange={set("size")} error={errors.size} />
                    <Select label="Main use case" options={["Customer support", "Finance & accounting", "Sales & RevOps", "IT & security", "Something else"]} value={form.useCase} onChange={set("useCase")} error={errors.useCase} />
                  </div>
                  <TextArea label="Anything we should know? (optional)" maxLength={1500} value={form.message} onChange={set("message")} />
                  <Honeypot value={trap} onChange={setTrap} />
                  {errors.form && (
                    <p role="alert" className="text-[14px] font-medium text-red">
                      {errors.form}
                    </p>
                  )}
                  <Button type="submit" disabled={sending} arrow={!sending} className="w-full">
                    {sending ? "Sending…" : "Book my demo"}
                  </Button>
                  <p className="text-center text-[13px] text-muted">By submitting you agree to our privacy policy. We never share your details.</p>
                </form>
              )}
            </FormCard>
          </Reveal>
        </Container>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

const contactThrottle = createSubmitThrottle(3, 60_000);
const topics = ["Sales", "Support", "Billing", "Security & compliance", "Press", "Careers", "Something else"];

export function Contact() {
  usePageMeta("Contact", "Talk to Nexra sales, support, security or press. We reply within 2 hours.");
  const { state } = useLocation();
  const presetTopic = stateString(state, "topic");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(presetTopic.startsWith("Careers") ? "Careers" : "");
  const [message, setMessage] = useState(presetTopic ? `Re: ${presetTopic}\n\n` : "");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (trap) return setDone(true);
    const clean = { name: sanitizeText(name, 80), email: sanitizeText(email, 254).toLowerCase(), topic: sanitizeText(topic, 40), message: sanitizeMultiline(message, 2000) };
    const next: Record<string, string> = {};
    if (!clean.name) next.name = "Enter your name.";
    if (!isValidEmail(clean.email)) next.email = "Enter a valid email address.";
    if (!topics.includes(clean.topic)) next.topic = "Choose a topic.";
    if (clean.message.length < 10) next.message = "Tell us a little more (at least 10 characters).";
    if (Object.keys(next).length === 0 && !contactThrottle()) next.form = "Too many attempts — please wait a minute.";
    setErrors(next);
    if (Object.keys(next).length) return;
    // POST `clean` to your support/CRM backend here.
    setDone(true);
  };

  return (
    <>
      <PageHero eyebrow="Contact" title="We’re here to help" lead="Questions about agents, pricing or security? Our team replies within 2 hours on business days." />
      <section className="section-y bg-white">
        <Container className="grid items-start gap-12 lg:grid-cols-[400px_1fr] lg:gap-20">
          <Reveal className="flex flex-col gap-4">
            <SupportCard />
            {([
              [EnvelopeOutline18, "Sales", "Plans, pilots and enterprise pricing"],
              [HeadsetOutline18, "Support", "Help with agents, integrations or billing"],
              [ShieldCheckOutline18, "Security", "Security pack, DPA and questionnaires"],
            ] as Array<[IconType, string, string]>).map(([Icon, t, s]) => (
              <div key={t} className="flex items-center gap-4 rounded-2xl border border-line p-5">
                <IconTile icon={Icon} size={44} />
                <div>
                  <p className="text-[15px] font-semibold">{t}</p>
                  <p className="text-[14px] text-body">{s}</p>
                </div>
              </div>
            ))}
          </Reveal>
          <Reveal delay={120}>
            <FormCard>
              {done ? (
                <Success
                  title="Message received"
                  body="Thanks for reaching out — someone from the right team will reply within 2 business hours."
                  reset={() => {
                    setMessage("");
                    setDone(false);
                  }}
                />
              ) : (
                <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Name" autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} error={errors.name} />
                    <Field label="Email" type="email" inputMode="email" autoComplete="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} error={errors.email} />
                  </div>
                  <Select label="Topic" options={topics} value={topic} onChange={(e) => setTopic(e.target.value)} error={errors.topic} />
                  <TextArea label="Message" maxLength={2000} value={message} onChange={(e) => setMessage(e.target.value)} error={errors.message} />
                  <Honeypot value={trap} onChange={setTrap} />
                  {errors.form && (
                    <p role="alert" className="text-[14px] font-medium text-red">
                      {errors.form}
                    </p>
                  )}
                  <Button type="submit" arrow className="w-full sm:w-auto sm:self-start">
                    Send message
                  </Button>
                </form>
              )}
            </FormCard>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
