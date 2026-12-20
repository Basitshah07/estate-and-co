const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PK_MOBILE = /^(\+92|0)3\d{9}$/;

export function nameError(v: string): string | undefined {
  if (!v.trim()) return "Please enter your full name.";
  if (v.trim().length < 3) return "Name looks too short — please enter your full name.";
  return undefined;
}
export function emailError(v: string): string | undefined {
  if (!v.trim()) return "Please enter your email address.";
  if (!EMAIL.test(v.trim())) return "Enter a valid email address, e.g. name@example.com.";
  return undefined;
}
export function phoneError(v: string, required = true): string | undefined {
  const phone = v.replace(/[\s()-]/g, "");
  if (!phone) return required ? "Please enter your phone number." : undefined;
  if (!PK_MOBILE.test(phone))
    return "Enter a valid Pakistani mobile number (+92 3xx xxxxxxx or 03xx xxxxxxx).";
  return undefined;
}
export function messageError(v: string, min = 10): string | undefined {
  if (!v.trim()) return "Please write a short message.";
  if (v.trim().length < min) return `Please add a little more detail (at least ${min} characters).`;
  return undefined;
}
export function positiveNumberError(v: string, label: string): string | undefined {
  if (!v.trim()) return `Please enter ${label}.`;
  const n = Number(v.replace(/,/g, ""));
  if (!Number.isFinite(n) || n <= 0) return `${label[0].toUpperCase()}${label.slice(1)} must be a number greater than zero.`;
  return undefined;
}
export function countError(v: string, label: string): string | undefined {
  if (!v.trim()) return `Please enter ${label}.`;
  const n = Number(v);
  if (!Number.isInteger(n) || n < 0 || n > 50) return `${label[0].toUpperCase()}${label.slice(1)} must be a whole number between 0 and 50.`;
  return undefined;
}

/** Focus the first field (in DOM order of `order`) that has an error. */
export function focusFirstError(order: string[], errors: Record<string, string | undefined>) {
  const first = order.find((k) => errors[k]);
  if (first) document.getElementById(first)?.focus();
}
