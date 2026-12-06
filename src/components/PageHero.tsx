import type { ReactNode } from "react";
import heroImg from "../assets/img/hero-mountains.webp";
import { useParallax } from "../lib/motion";
import { cx, Eyebrow } from "./ui";

/** Inner-page hero: same rounded card + faded mountain backdrop as the home hero, shorter. */
export default function PageHero({
  eyebrow,
  title,
  lead,
  children,
  align = "center",
  className,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  const bgRef = useParallax<HTMLImageElement>(-0.25, { scale: 1.15, fromTop: true, max: 200 });
  return (
    <section className="bg-white p-2 sm:p-3">
      <div className={cx("relative isolate overflow-hidden rounded-[28px] bg-[linear-gradient(160deg,#f1f3ff_0%,#f8f8ff_45%,#ffffff_100%)] sm:rounded-[40px]", className)}>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 overflow-hidden opacity-70"
          style={{ maskImage: "linear-gradient(to bottom, transparent 10%, #000 100%)", WebkitMaskImage: "linear-gradient(to bottom, transparent 10%, #000 100%)" }}
        >
          <img ref={bgRef} src={heroImg} alt="" decoding="async" className="absolute inset-0 size-full object-cover object-[50%_40%]" style={{ transform: "scale(1.15)" }} draggable={false} />
        </div>
        <div className="h-[88px] sm:h-[96px]" />
        <div
          className={cx(
            "container-x flex flex-col gap-5 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-[120px]",
            align === "center" ? "items-center text-center" : "items-start text-left",
          )}
        >
          <div className="animate-fade-up">
            <Eyebrow className="bg-white/80 backdrop-blur">{eyebrow}</Eyebrow>
          </div>
          <h1 className={cx("h-display animate-fade-up text-balance [animation-delay:80ms]", align === "center" && "max-w-[960px]")}>{title}</h1>
          {lead && <p className={cx("lead animate-fade-up [animation-delay:160ms]", align === "center" ? "max-w-[640px]" : "max-w-[620px]")}>{lead}</p>}
          {children && <div className="animate-fade-up w-full [animation-delay:240ms]">{children}</div>}
        </div>
      </div>
    </section>
  );
}
