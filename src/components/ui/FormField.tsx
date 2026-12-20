import type { ReactNode } from "react";

export const inputCls = (error?: string) =>
  `min-h-12 w-full border bg-white px-3.5 text-[15px] text-ink placeholder:text-muted focus:outline-none ${
    error ? "border-red-700" : "border-line focus:border-brass-dark"
  }`;

export function Field({
  id,
  label,
  error,
  hint,
  children,
  className = "",
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint && !error ? <p className="mt-1.5 text-xs text-muted">{hint}</p> : null}
      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const describedBy = (id: string, error?: string) =>
  error ? `${id}-error` : undefined;
