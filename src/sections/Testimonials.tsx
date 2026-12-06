import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import marcusImg from "../assets/img/testimonial-marcus.webp";
import priyaImg from "../assets/img/testimonial-priya.webp";
import anaImg from "../assets/img/testimonial-ana.webp";
import marcusAv from "../assets/img/avatar-t-marcus.webp";
import priyaAv from "../assets/img/avatar-t-priya.webp";
import anaAv from "../assets/img/avatar-t-ana.webp";
import sofiaAv from "../assets/img/avatar-sofia.webp";
import danielAv from "../assets/img/avatar-daniel.webp";
import ayeshaAv from "../assets/img/avatar-ayesha.webp";
import { prefersReducedMotion } from "../lib/motion";
import { ArrowLeftOutline18, ArrowRightOutline18, QuoteGlyph18, StarGlyph18 } from "../components/icons";
import { Container, cx, SectionHeader } from "../components/ui";

type Testimonial = { quote: string; name: string; role: string; avatar: string; image?: string; stat?: [string, string] };

export const testimonials: Testimonial[] = [
  { quote: "Our support agent took the refund queue off my plate in week one. CSAT actually went up.", name: "Marcus Bell", role: "Head of CX, Northfold", avatar: marcusAv, image: marcusImg },
  { quote: "Finance closes the books four days faster. Nexra matches every invoice before we even log in.", name: "Priya Raman", role: "VP Finance, Lumenfield", avatar: priyaAv, image: priyaImg },
  { quote: "The approval flow sold our security team. Every action is logged, explained and reversible.", name: "Ana Souza", role: "CISO, Strataline", avatar: anaAv, image: anaImg },
  { quote: "Scout enriches every inbound lead before sales sees it. Our CRM finally tells the truth.", name: "Sofia Lind", role: "RevOps Lead, Vertexa", avatar: sofiaAv, stat: ["42k", "CRM records cleaned"] },
  { quote: "Sentinel clears access requests at 3am so my team doesn’t have to. The backlog is just gone.", name: "Daniel Okafor", role: "IT Manager, Halcyon", avatar: danielAv, stat: ["0", "open access requests"] },
  { quote: "We went from sampling 10% of invoices to checking every single one — with fewer people.", name: "Ayesha Khan", role: "Finance Lead, ordo.", avatar: ayeshaAv, stat: ["100%", "of invoices reconciled"] },
];

function usePerView() {
  const get = () => (typeof window === "undefined" ? 3 : window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1);
  const [n, setN] = useState(get);
  useEffect(() => {
    const onResize = () => setN(get());
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return n;
}

function Card({ t, highlight }: { t: Testimonial; highlight: boolean }) {
  return (
    <figure
      className={cx(
        "flex h-full flex-col gap-6 rounded-[24px] border bg-white px-3 pt-3 pb-7 transition-[border-color,box-shadow,transform] duration-700 ease-[var(--ease-out-soft)]",
        highlight ? "border-brand/35 shadow-[0_16px_40px_rgba(15,23,51,0.1)] lg:-translate-y-1" : "border-line",
      )}
    >
      {t.image ? (
        <div className="h-[260px] overflow-hidden rounded-2xl">
          <img src={t.image} alt="" width={400} height={260} loading="lazy" decoding="async" draggable={false} className="size-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-soft)] hover:scale-105" />
        </div>
      ) : (
        <div className="bg-brand-gradient relative flex h-[260px] flex-col justify-end overflow-hidden rounded-2xl p-6 text-white">
          <div aria-hidden="true" className="absolute -top-16 -right-16 size-56 rounded-full bg-white/10" />
          <div aria-hidden="true" className="absolute top-10 -right-6 size-28 rounded-full bg-white/10" />
          <p className="relative text-[56px] leading-none font-semibold tracking-[-0.03em]">{t.stat?.[0]}</p>
          <p className="relative mt-2 text-[15px] text-white/80">{t.stat?.[1]}</p>
        </div>
      )}
      <div className="flex items-center justify-between px-5">
        <div className="flex gap-0.5 text-[#f5b301]" role="img" aria-label="Rated 5 out of 5">
          {Array.from({ length: 5 }, (_, i) => (
            <StarGlyph18 key={i} width={14} height={14} aria-hidden="true" />
          ))}
        </div>
        <QuoteGlyph18 width={28} height={28} aria-hidden="true" className="text-[#dfe3f0]" />
      </div>
      <blockquote className="flex-1 px-5 text-[17px] leading-[1.6] font-medium">“{t.quote}”</blockquote>
      <figcaption className="flex items-center gap-3 px-5">
        <img src={t.avatar} alt="" width={44} height={44} loading="lazy" className="size-11 rounded-full object-cover" />
        <div>
          <p className="text-[15px] font-semibold">{t.name}</p>
          <p className="text-[13px] text-muted">{t.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const perView = usePerView();
  const pages = testimonials.length - perView + 1;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const dragX = useRef<number | null>(null);

  const go = useCallback((i: number) => setIndex(((i % pages) + pages) % pages), [pages]);

  useEffect(() => {
    if (index > pages - 1) setIndex(pages - 1);
  }, [pages, index]);

  // Autoplay (pauses on hover/focus, respects reduced motion)
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => go(index + 1), 6000);
    return () => window.clearInterval(id);
  }, [index, paused, go]);

  const highlight = index + Math.floor(perView / 2);

  return (
    <section id="testimonials" className="section-y overflow-hidden bg-[#f8f8ff]">
      <Container className="flex flex-col gap-14">
        <SectionHeader eyebrow="Testimonials" title="Loved by operations teams everywhere" />
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer testimonials"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") go(index + 1);
            if (e.key === "ArrowLeft") go(index - 1);
          }}
          onPointerDown={(e) => {
            dragX.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (dragX.current === null) return;
            const dx = e.clientX - dragX.current;
            dragX.current = null;
            if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
          }}
          className="touch-pan-y select-none [clip-path:inset(-48px_0_-48px_0)]"
        >
          <div
            className="flex gap-6 transition-transform duration-[900ms] ease-[var(--ease-out-soft)]"
            style={
              {
                "--per": perView,
                transform: `translateX(calc(${-index} * ((100% - (var(--per) - 1) * 24px) / var(--per) + 24px)))`,
              } as CSSProperties
            }
          >
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="shrink-0"
                style={{ width: `calc((100% - ${(perView - 1) * 24}px) / ${perView})` }}
                aria-hidden={i < index || i >= index + perView}
                {...(i < index || i >= index + perView ? { inert: true } : {})}
              >
                <Card t={t} highlight={i === highlight} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous testimonials"
            className="flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <ArrowLeftOutline18 width={16} height={16} aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1} of ${pages}`}
                aria-current={i === index}
                className={cx("h-2 rounded-full transition-all duration-500 ease-[var(--ease-out-soft)]", i === index ? "w-6 bg-brand" : "w-2 bg-[#cbd2e1] hover:bg-muted")}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next testimonials"
            className="flex size-10 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand"
          >
            <ArrowRightOutline18 width={16} height={16} aria-hidden="true" />
          </button>
        </div>
      </Container>
    </section>
  );
}
