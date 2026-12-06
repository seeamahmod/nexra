import PageHero from "../components/PageHero";
import Approvals from "../sections/Approvals";
import Analytics from "../sections/Analytics";
import Benefits from "../sections/Benefits";
import Comparison from "../sections/Comparison";
import Hub from "../sections/Hub";
import Results from "../sections/Results";
import Cta from "../sections/Cta";
import { usePageMeta } from "../lib/meta";
import { ButtonLink } from "../components/ui";

export default function WhyNexra() {
  usePageMeta("Why Nexra", "Human-in-the-loop approvals, live ROI analytics and enterprise-grade security — why operations teams choose Nexra.");
  return (
    <>
      <PageHero
        eyebrow="Why Nexra"
        title="Automation you can actually trust with real work"
        lead="Agents do the routine. Your team approves the edge cases. Every action is logged, explained and reversible — so you stay in control without staying in the queue."
      >
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <ButtonLink to="/signup">Start free trial</ButtonLink>
          <ButtonLink to="/demo" variant="light">
            Book a demo
          </ButtonLink>
        </div>
      </PageHero>
      <Approvals />
      <Analytics />
      <Benefits />
      <Hub />
      <Results />
      <Comparison />
      <Cta />
    </>
  );
}
