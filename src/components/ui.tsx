import type { ComponentPropsWithoutRef, ComponentType, ReactNode, SVGProps } from "react";
import { Link } from "react-router-dom";
import { ArrowRightOutline18, CheckOutline18, SparkleGlyph18 } from "./icons";
import { Reveal } from "../lib/motion";

export type IconType = ComponentType<SVGProps<SVGSVGElement>>;

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx("container-x", className)}>{children}</div>;
}

export function BrandMark({ size = 32 }: { size?: 24 | 32 }) {
  return (
    <span
      aria-hidden="true"
      className="bg-brand-gradient flex shrink-0 items-center justify-center text-white"
      style={{ width: size, height: size, borderRadius: size * 0.28 }}
    >
      <SparkleGlyph18 width={size * 0.56} height={size * 0.56} />
    </span>
  );
}

export function Logo({ tone = "ink", className }: { tone?: "ink" | "white"; className?: string }) {
  return (
    <Link to="/" aria-label="Nexra home" className={cx("group inline-flex items-center gap-2.5", className)}>
      <span className="transition-transform duration-500 ease-[var(--ease-out-soft)] group-hover:rotate-[-8deg]">
        <BrandMark />
      </span>
      <span className={cx("text-[22px] leading-none font-semibold tracking-[-0.03em]", tone === "white" ? "text-white" : "text-ink")}>
        Nexra
      </span>
    </Link>
  );
}

/** Small pill above section headings (sparkle + label). */
export function Eyebrow({ children, icon: Icon = SparkleGlyph18, className }: { children: ReactNode; icon?: IconType; className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full bg-[#eef1ff] px-3.5 py-1.5 text-[13px] font-semibold text-brand", className)}>
      <Icon width={12} height={12} aria-hidden="true" />
      {children}
    </span>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  align = "center",
  className,
  titleClass,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "center" | "left";
  className?: string;
  titleClass?: string;
}) {
  return (
    <Reveal
      className={cx(
        "flex flex-col gap-4",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={cx("h-section text-ink", align === "center" && "max-w-[960px]", titleClass)}>{title}</h2>
      {lead && <p className={cx("lead", align === "center" && "max-w-[600px]")}>{lead}</p>}
    </Reveal>
  );
}

type Variant = "primary" | "dark" | "light";
const variants: Record<Variant, string> = {
  primary: "bg-brand text-white shadow-brand hover:bg-[#2f4bf0] hover:shadow-[0_12px_28px_0_rgba(61,90,254,0.38)]",
  dark: "bg-ink text-white hover:bg-[#18244a]",
  light: "bg-white text-ink border border-line shadow-card hover:border-ink/20",
};

type ButtonBase = { variant?: Variant; arrow?: boolean; icon?: ReactNode; className?: string; children: ReactNode };

function ButtonInner({ arrow, icon, children }: { arrow?: boolean; icon?: ReactNode; children: ReactNode }) {
  return (
    <>
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowRightOutline18
          width={16}
          height={16}
          aria-hidden="true"
          className="transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-0.5"
        />
      )}
    </>
  );
}

export const buttonClass = (variant: Variant, className?: string) =>
  cx(
    "group inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-full px-[26px] text-[15px] font-semibold whitespace-nowrap",
    "transition-[background-color,border-color,transform,box-shadow] duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-px active:translate-y-0 active:scale-[0.98]",
    variants[variant],
    className,
  );

export function ButtonLink({ to, variant = "primary", arrow, icon, className, children }: ButtonBase & { to: string }) {
  return (
    <Link to={to} className={buttonClass(variant, className)}>
      <ButtonInner arrow={arrow} icon={icon}>
        {children}
      </ButtonInner>
    </Link>
  );
}

export function Button({
  variant = "primary",
  arrow,
  icon,
  className,
  children,
  ...rest
}: ButtonBase & Omit<ComponentPropsWithoutRef<"button">, "children" | "className">) {
  return (
    <button {...rest} className={cx(buttonClass(variant, className), "disabled:cursor-not-allowed disabled:opacity-60")}>
      <ButtonInner arrow={arrow} icon={icon}>
        {children}
      </ButtonInner>
    </button>
  );
}

export function TextLink({ to, children, className }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link to={to} className={cx("group inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand", className)}>
      <span>{children}</span>
      <ArrowRightOutline18
        width={14}
        height={14}
        aria-hidden="true"
        className="transition-transform duration-300 ease-[var(--ease-out-soft)] group-hover:translate-x-1"
      />
    </Link>
  );
}

export function CheckItem({ children, tone = "ink" }: { children: ReactNode; tone?: "ink" | "white" }) {
  return (
    <li className="flex items-start gap-2.5">
      <span
        aria-hidden="true"
        className={cx(
          "mt-[2px] flex size-5 shrink-0 items-center justify-center rounded-full",
          tone === "white" ? "bg-white/15 text-white" : "bg-[#eef1ff] text-brand",
        )}
      >
        <CheckOutline18 width={12} height={12} strokeWidth={2.2} />
      </span>
      <span className={cx("text-[15px] leading-[1.5]", tone === "white" ? "text-white/85" : "text-body")}>{children}</span>
    </li>
  );
}

type StatusTone = "green" | "amber" | "red" | "brand";
const statusTones: Record<StatusTone, string> = {
  green: "bg-green-soft text-green",
  amber: "bg-amber-soft text-amber",
  red: "bg-[#fdecea] text-red",
  brand: "bg-[#eef1ff] text-brand",
};

export function StatusPill({ tone = "green", children, size = "sm", live }: { tone?: StatusTone; children: ReactNode; size?: "xs" | "sm"; live?: boolean }) {
  return (
    <span
      className={cx(
        "inline-flex shrink-0 items-center gap-[5px] rounded-full font-semibold whitespace-nowrap",
        size === "xs" ? "px-2 py-[3px] text-[10px]" : "px-[9px] py-[3px] text-[11px]",
        statusTones[tone],
      )}
    >
      <span aria-hidden="true" className={cx("rounded-full bg-current", size === "xs" ? "size-[5px]" : "size-[6px]", live && "live-dot")} />
      {children}
    </span>
  );
}

export function Avatar({ src, size = 28, className, alt = "" }: { src: string; size?: number; className?: string; alt?: string }) {
  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cx("shrink-0 rounded-full border-2 border-white object-cover", className)}
      style={{ width: size, height: size }}
    />
  );
}

export function IconTile({ icon: Icon, tone = "#3d5afe", bg, size = 40 }: { icon: IconType; tone?: string; bg?: string; size?: number }) {
  return (
    <span
      aria-hidden="true"
      className="flex shrink-0 items-center justify-center"
      style={{ width: size, height: size, borderRadius: size * 0.28, color: tone, background: bg ?? "#eef1ff" }}
    >
      <Icon width={size * 0.46} height={size * 0.46} />
    </span>
  );
}
