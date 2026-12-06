import Hero from "../sections/Hero";
import LogoStrip from "../sections/LogoStrip";
import Features from "../sections/Features";
import Approvals from "../sections/Approvals";
import Analytics from "../sections/Analytics";
import Benefits from "../sections/Benefits";
import Results from "../sections/Results";
import Hub from "../sections/Hub";
import Comparison from "../sections/Comparison";
import Testimonials from "../sections/Testimonials";
import Pricing from "../sections/Pricing";
import Faq from "../sections/Faq";
import Cta from "../sections/Cta";
import { usePageMeta } from "../lib/meta";

export default function Home() {
  usePageMeta(
    "Nexra — AI agents for operations teams",
    "Nexra AI agents resolve tickets, match invoices and clean your CRM around the clock — you just approve the edge cases.",
  );
  return (
    <>
      <Hero />
      <LogoStrip />
      <Features />
      <Approvals />
      <Analytics />
      <Benefits />
      <Results />
      <Hub />
      <Comparison />
      <Testimonials />
      <Pricing />
      <Faq />
      <Cta />
    </>
  );
}
