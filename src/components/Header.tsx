import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { MenuOutline18, XmarkOutline18 } from "./icons";
import { ButtonLink, cx, Logo } from "./ui";
import { onScrollFrame, useLenis } from "../lib/motion";

export const navItems: Array<[string, string]> = [
  ["Home", "/"],
  ["Agents", "/agents"],
  ["Why Nexra", "/why-nexra"],
  ["Customers", "/customers"],
  ["Pricing", "/pricing"],
];

/** Sticky nav: transparent over the hero, then a floating frosted pill once you scroll. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    let lastY = window.scrollY;
    return onScrollFrame(() => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // hide on fast scroll down, reveal on scroll up
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > 480 && y > lastY);
        lastY = y;
      }
    });
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  return (
    <header
      className={cx(
        "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[var(--ease-out-soft)]",
        hidden && !open ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div className="container-x pt-3 sm:pt-5">
        <div
          className={cx(
            "flex h-16 items-center justify-between rounded-full transition-[background-color,box-shadow,padding,border-color] duration-500 ease-[var(--ease-out-soft)] sm:h-[72px]",
            scrolled || open
              ? "border border-white/70 bg-white/80 pr-2 pl-5 shadow-[0_8px_32px_rgba(15,23,51,0.08)] backdrop-blur-xl sm:pr-3 sm:pl-6"
              : "border border-transparent px-2 sm:px-3 lg:px-[34px]",
          )}
        >
          <Logo />
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navItems.map(([label, to]) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === "/"}
                    className={({ isActive }) =>
                      cx(
                        "relative text-[15px] transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:origin-left after:rounded-full after:bg-brand after:transition-transform after:duration-300",
                        isActive ? "font-semibold text-ink after:scale-x-100" : "font-medium text-body after:scale-x-0 hover:text-ink",
                      )
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block">
              <ButtonLink to="/demo" variant="dark" className="h-12 w-[150px] px-6">
                Book a demo
              </ButtonLink>
            </span>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="flex size-12 items-center justify-center rounded-full bg-ink text-white lg:hidden"
            >
              {open ? <XmarkOutline18 width={20} height={20} aria-hidden="true" /> : <MenuOutline18 width={20} height={20} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={cx(
            "mt-2 origin-top overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_24px_60px_rgba(15,23,51,0.14)] transition-[opacity,transform] duration-400 ease-[var(--ease-out-soft)] lg:hidden",
            open ? "pointer-events-auto scale-100 opacity-100" : "pointer-events-none scale-95 opacity-0",
          )}
          {...(!open ? { inert: true } : {})}
        >
          <nav aria-label="Mobile" className="flex flex-col p-3">
            {navItems.map(([label, to]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  cx("rounded-2xl px-4 py-3.5 text-[17px] font-semibold transition-colors", isActive ? "bg-[#eef1ff] text-brand" : "text-ink hover:bg-soft")
                }
              >
                {label}
              </NavLink>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line p-1 pt-3">
              <ButtonLink to="/login" variant="light">
                Log in
              </ButtonLink>
              <ButtonLink to="/demo" variant="dark">
                Book a demo
              </ButtonLink>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
