import { usePageMeta } from "../lib/meta";
import PageHero from "../components/PageHero";
import { ButtonLink } from "../components/ui";

export default function NotFoundView() {
  usePageMeta("Page not found");
  return (
    <PageHero eyebrow="404" title="This page took the evening off" lead="The page you’re looking for doesn’t exist or has moved.">
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <ButtonLink to="/">Back to home</ButtonLink>
        <ButtonLink to="/contact" variant="light">
          Contact us
        </ButtonLink>
      </div>
    </PageHero>
  );
}
