import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { createSubmitThrottle, isValidEmail, sanitizeText } from "../lib/security";
import { CheckOutline18, GithubGlyph32, LinkedinGlyph32, XTwitterGlyph32, YoutubeGlyph32 } from "./icons";
import { Container, cx, Logo, type IconType } from "./ui";
import { Honeypot } from "./Field";

export const footerColumns: Array<{ title: string; links: Array<[string, string]> }> = [
  { title: "Product", links: [["Agents", "/agents"], ["Builder", "/builder"], ["Integrations", "/integrations"], ["Pricing", "/pricing"], ["Changelog", "/changelog"]] },
  { title: "Company", links: [["About", "/about"], ["Customers", "/customers"], ["Careers", "/careers"], ["Press", "/press"]] },
  { title: "Resources", links: [["Docs", "/docs"], ["Templates", "/templates"], ["Blog", "/blog"], ["Status", "/status"]] },
  { title: "Legal", links: [["Privacy", "/legal/privacy"], ["Terms", "/legal/terms"], ["Security", "/security"], ["DPA", "/legal/dpa"]] },
];

const socials: Array<{ label: string; href: string; icon: IconType }> = [
  { label: "Nexra on X", href: "https://x.com/", icon: XTwitterGlyph32 },
  { label: "Nexra on LinkedIn", href: "https://www.linkedin.com/", icon: LinkedinGlyph32 },
  { label: "Nexra on YouTube", href: "https://www.youtube.com/", icon: YoutubeGlyph32 },
  { label: "Nexra on GitHub", href: "https://github.com/", icon: GithubGlyph32 },
];

const throttle = createSubmitThrottle(3, 60_000);

function Subscribe() {
  const [email, setEmail] = useState("");
  const [trap, setTrap] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");
  const [msg, setMsg] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (trap) return setState("done"); // bot: pretend success
    const clean = sanitizeText(email, 254).toLowerCase();
    if (!isValidEmail(clean)) {
      setState("error");
      return setMsg("Enter a valid email address.");
    }
    if (!throttle()) {
      setState("error");
      return setMsg("Too many attempts — try again in a minute.");
    }
    // Hook up to your email provider's API here (server-side). Nothing leaves the browser yet.
    setState("done");
    setMsg("Thanks — you’re on the list.");
    setEmail("");
  };

  return (
    <form onSubmit={onSubmit} noValidate className="relative flex flex-col gap-2.5">
      <label htmlFor="footer-email" className="text-[14px] font-semibold">
        Get product updates
      </label>
      <div className={cx("flex w-full max-w-[400px] items-center gap-1.5 rounded-full border bg-white py-[5px] pr-[5px] pl-4", state === "error" ? "border-red" : "border-line")}>
        <input
          id="footer-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (state !== "idle") setState("idle");
          }}
          placeholder="you@company.com"
          aria-invalid={state === "error"}
          aria-describedby="footer-email-msg"
          className="min-w-0 flex-1 bg-transparent px-2.5 text-[14px] outline-none placeholder:text-muted"
        />
        <button type="submit" className="h-[46px] shrink-0 rounded-full bg-brand px-6 text-[15px] font-semibold text-white shadow-brand transition-colors hover:bg-[#2f4bf0] sm:h-[52px] sm:px-[26px]">
          Subscribe
        </button>
      </div>
      <Honeypot value={trap} onChange={setTrap} />
      <p id="footer-email-msg" role="status" className={cx("flex min-h-[20px] items-center gap-1.5 text-[13px] font-medium", state === "error" ? "text-red" : "text-green")}>
        {state === "done" && <CheckOutline18 width={14} height={14} aria-hidden="true" />}
        {state !== "idle" && msg}
      </p>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white pt-[72px] pb-8">
      <Container className="flex flex-col gap-14">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="flex flex-col gap-[18px]">
            <Logo />
            <p className="text-[15px] leading-[1.6] text-body">
              AI agents for operations teams.
              <br />
              Built in Dhaka, Lisbon &amp; Austin.
            </p>
            <Subscribe />
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:gap-[72px]">
            {footerColumns.map((col) => (
              <div key={col.title} className="flex flex-col gap-3.5">
                <p className="text-[14px] font-semibold">{col.title}</p>
                <ul className="flex flex-col gap-3.5">
                  {col.links.map(([label, to]) => (
                    <li key={label}>
                      <Link to={to} className="text-[15px] whitespace-nowrap text-body transition-colors duration-200 hover:text-brand">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-col-reverse gap-5 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[14px] text-muted">© {new Date().getFullYear()} Nexra Labs, Inc. All rights reserved.</p>
          <ul className="flex gap-2.5">
            {socials.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-[10px] border border-line text-body transition-colors duration-200 hover:border-brand hover:text-brand"
                >
                  <Icon width={15} height={15} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
