import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { ChevronDownOutline18 } from "./icons";
import { cx } from "./ui";

const base =
  "w-full rounded-2xl border bg-white px-[18px] text-[16px] text-ink placeholder:text-muted outline-none transition-[border-color,box-shadow] duration-300 focus:border-brand focus:shadow-[0_0_0_4px_rgba(61,90,254,0.15)]";

export function Field({
  label,
  error,
  hint,
  ...input
}: { label: string; error?: string; hint?: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  const msgId = `${id}-msg`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-medium">
        {label}
      </label>
      <input
        id={id}
        {...input}
        aria-invalid={!!error}
        aria-describedby={error || hint ? msgId : undefined}
        className={cx(base, "h-[52px]", error ? "border-red" : "border-line")}
      />
      {(error || hint) && (
        <p id={msgId} className={cx("text-[13px]", error ? "text-red" : "text-muted")}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

export function TextArea({ label, error, ...input }: { label: string; error?: string } & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-medium">
        {label}
      </label>
      <textarea
        id={id}
        {...input}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-msg` : undefined}
        className={cx(base, "min-h-[150px] resize-y py-3.5", error ? "border-red" : "border-line")}
      />
      {error && (
        <p id={`${id}-msg`} className="text-[13px] text-red">
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden honeypot input — real users never see or fill it. */
export function Honeypot({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
      <label>
        Leave this empty
        <input type="text" tabIndex={-1} autoComplete="off" value={value} onChange={(e) => onChange(e.target.value)} />
      </label>
    </div>
  );
}

export function Select({
  label,
  error,
  options,
  ...select
}: { label: string; error?: string; options: string[] } & SelectHTMLAttributes<HTMLSelectElement>) {
  const id = useId();
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[14px] font-medium">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          {...select}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-msg` : undefined}
          className={cx(base, "h-[52px] appearance-none pr-12", error ? "border-red" : "border-line")}
        >
          <option value="">Select…</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <ChevronDownOutline18 width={16} height={16} aria-hidden="true" className="pointer-events-none absolute top-1/2 right-5 -translate-y-1/2 text-muted" />
      </div>
      {error && (
        <p id={`${id}-msg`} className="text-[13px] text-red">
          {error}
        </p>
      )}
    </div>
  );
}
