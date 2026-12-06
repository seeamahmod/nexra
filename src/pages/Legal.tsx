import { Link, useParams } from "react-router-dom";
import PageHero from "../components/PageHero";
import Cta from "../sections/Cta";
import { BenefitGrid } from "../sections/Benefits";
import { Reveal } from "../lib/motion";
import { usePageMeta } from "../lib/meta";
import { EyeOutline18, LayersOutline18, ShieldCheckOutline18, UserOutline18, CheckOutline18, GlobeOutline18 } from "../components/icons";
import { ButtonLink, Container, cx, IconTile, SectionHeader, type IconType } from "../components/ui";
import NotFoundView from "./NotFoundView";

export const NotFound = NotFoundView;

/* ------------------------------------------------------------------ */
/* Security                                                            */
/* ------------------------------------------------------------------ */

const controls: Array<{ title: string; body: string; icon: IconType }> = [
  { title: "Encryption everywhere", body: "TLS 1.3 in transit and AES-256 at rest, with per-workspace keys and optional customer-managed keys.", icon: ShieldCheckOutline18 },
  { title: "Least-privilege agents", body: "Agents only get the scopes and actions you grant — per tool, per action, per customer.", icon: UserOutline18 },
  { title: "Immutable audit log", body: "Every input, output, tool call, approval and cost is recorded and exportable for auditors.", icon: EyeOutline18 },
  { title: "Isolation by design", body: "Workspace data is logically isolated, and Enterprise can run in a private VPC with data residency.", icon: LayersOutline18 },
  { title: "Never used for training", body: "Your data is never used to train our models or any third-party model. Zero-retention with model providers.", icon: CheckOutline18 },
  { title: "Global compliance", body: "SOC 2 Type II, GDPR, CCPA and HIPAA-ready, with a signed DPA and BAA on request.", icon: GlobeOutline18 },
];

export function SecurityPage() {
  usePageMeta("Security", "How Nexra protects your data: encryption, least-privilege agents, immutable audit logs, SOC 2 Type II and HIPAA readiness.");
  return (
    <>
      <PageHero eyebrow="Security" title="Built for teams who can’t afford mistakes" lead="Security isn’t a feature we added — it’s why approvals, limits and audit logs exist in the first place.">
        <div className="flex flex-wrap justify-center gap-2 pt-2">
          {["SOC 2 Type II", "GDPR", "HIPAA-ready", "CCPA", "ISO 27001 (in progress)"].map((b) => (
            <span key={b} className="rounded-full border border-line bg-white px-4 py-2 text-[14px] font-semibold">
              {b}
            </span>
          ))}
        </div>
      </PageHero>
      <section className="section-y bg-white">
        <Container className="flex flex-col gap-14">
          <SectionHeader eyebrow="Controls" title="How we keep your data safe" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {controls.map((c, i) => (
              <Reveal key={c.title} delay={(i % 3) * 80} className="flex flex-col gap-3.5 rounded-[20px] border border-line bg-white p-7">
                <IconTile icon={c.icon} size={48} />
                <h2 className="text-[19px] font-semibold">{c.title}</h2>
                <p className="text-[15px] leading-[1.6] text-body">{c.body}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
      <section className="section-y bg-[#f8f8ff]">
        <Container className="flex flex-col gap-14">
          <SectionHeader eyebrow="Why Nexra" title="Trust, built into every agent" />
          <BenefitGrid />
          <div className="flex flex-wrap justify-center gap-3">
            <ButtonLink to="/legal/dpa" variant="light">
              Read our DPA
            </ButtonLink>
            <ButtonLink to="/contact">Request the security pack</ButtonLink>
          </div>
        </Container>
      </section>
      <Cta />
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Legal documents                                                     */
/* ------------------------------------------------------------------ */

const docs: Record<string, { title: string; updated: string; sections: Array<[string, string]> }> = {
  privacy: {
    title: "Privacy Policy",
    updated: "December 1, 2026",
    sections: [
      ["Who we are", "Nexra Labs, Inc. (“Nexra”) provides AI agents for operations teams. This policy explains how we collect, use and protect personal data when you use our website and services."],
      ["What we collect", "Account details you give us (name, work email, company), usage data about how you use the product, and the customer data your agents process on your behalf. We do not sell personal data."],
      ["How we use it", "To provide and secure the service, to support you, to improve the product in aggregate, and to send product updates you’ve opted into. Customer data processed by agents is used only to perform the tasks you configure."],
      ["Model training", "We never use your data or your customers’ data to train our models or any third-party models. Our model providers operate under zero-retention agreements."],
      ["Sharing", "We share data only with sub-processors that help us run the service (listed in our DPA), when required by law, or with your explicit consent."],
      ["Retention", "We keep account data while your account is active and delete it within 30 days of closure, except where we are legally required to retain it. Audit logs follow your workspace retention settings."],
      ["Your rights", "Depending on where you live, you can access, correct, export or delete your personal data, and object to certain processing. Contact us through the contact page to exercise these rights."],
      ["Cookies", "We use strictly necessary cookies to run the site and, only with your consent, analytics cookies to understand usage. You can change your choice at any time."],
    ],
  },
  terms: {
    title: "Terms of Service",
    updated: "December 1, 2026",
    sections: [
      ["Agreement", "By creating an account or using Nexra you agree to these terms on behalf of yourself and the organisation you represent."],
      ["Your account", "You’re responsible for your workspace, the users you invite and keeping credentials secure. Tell us promptly about any unauthorised use."],
      ["Acceptable use", "Don’t use Nexra to break the law, infringe others’ rights, send spam, or attempt to access systems or data you aren’t authorised to access."],
      ["Agents and approvals", "You configure what agents may do. Actions taken by agents within the permissions and limits you set are your responsibility; actions requiring approval are executed only after approval."],
      ["Fees", "Paid plans are billed in advance per active agent. Fees are non-refundable except where required by law or stated in your order form."],
      ["Availability", "We aim for high availability and publish live status. Enterprise SLAs are defined in your order form."],
      ["Termination", "You can cancel at any time. We may suspend accounts that breach these terms after notice where reasonably possible."],
      ["Liability", "To the extent permitted by law, our aggregate liability is limited to the fees you paid in the 12 months before the claim."],
    ],
  },
  dpa: {
    title: "Data Processing Addendum",
    updated: "November 15, 2026",
    sections: [
      ["Scope", "This DPA applies where Nexra processes personal data on behalf of a customer as a processor under GDPR, UK GDPR, CCPA and similar laws."],
      ["Instructions", "We process customer personal data only on your documented instructions, which include your agent configurations and policies."],
      ["Security measures", "We maintain technical and organisational measures including encryption, access controls, logging, vulnerability management and staff training."],
      ["Sub-processors", "We use a limited set of sub-processors for hosting, model inference and support. We give 30 days’ notice before adding new ones."],
      ["International transfers", "Transfers outside the EEA/UK are covered by Standard Contractual Clauses and supplementary measures. Enterprise customers can choose EU data residency."],
      ["Breach notification", "We notify affected customers without undue delay, and within 48 hours, of becoming aware of a personal data breach."],
      ["Audits", "We provide our SOC 2 Type II report and security documentation on request, and support reasonable customer audits."],
    ],
  },
};

export function Legal() {
  const { doc = "" } = useParams();
  const d = Object.prototype.hasOwnProperty.call(docs, doc) ? docs[doc] : undefined;
  usePageMeta(d ? d.title : "Page not found");
  if (!d) return <NotFoundView />;
  return (
    <>
      <PageHero eyebrow="Legal" title={d.title} lead={`Last updated ${d.updated}`} />
      <section className="section-y bg-white">
        <Container className="grid gap-12 lg:grid-cols-[240px_1fr] lg:gap-20">
          <nav aria-label="Legal documents" className="flex h-fit flex-row flex-wrap gap-2 lg:sticky lg:top-28 lg:flex-col">
            {Object.entries(docs).map(([key, v]) => (
              <Link
                key={key}
                to={`/legal/${key}`}
                aria-current={key === doc ? "page" : undefined}
                className={cx("rounded-xl px-4 py-2.5 text-[15px] font-medium transition-colors", key === doc ? "bg-[#eef1ff] text-brand" : "text-body hover:bg-soft")}
              >
                {v.title}
              </Link>
            ))}
            <Link to="/security" className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-body transition-colors hover:bg-soft">
              Security
            </Link>
          </nav>
          <div className="flex max-w-[760px] flex-col gap-10">
            {d.sections.map(([h, p], i) => (
              <Reveal key={h} delay={Math.min(i, 3) * 40} className="flex flex-col gap-3">
                <h2 className="text-[22px] font-semibold tracking-[-0.01em]">
                  {i + 1}. {h}
                </h2>
                <p className="text-[16px] leading-[1.75] text-body">{p}</p>
              </Reveal>
            ))}
            <p className="rounded-2xl bg-[#f8f8ff] p-5 text-[14px] leading-[1.6] text-body">
              Questions about this document? <Link to="/contact" className="font-semibold text-brand">Contact our legal team</Link>.
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
