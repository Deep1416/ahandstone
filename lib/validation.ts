export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
export const isIndianPhone = (value: string) => /^(\+?91)?[6-9]\d{9}$/.test(value.replace(/[\s-]/g, ""));
export const isPinCode = (value: string) => /^[1-9]\d{5}$/.test(value.trim());

export type Errors = Record<string, string>;

/** Runs validators over a form and returns values plus any messages, keyed by field name. */
export function validateForm(form: HTMLFormElement, rules: Record<string, (value: string) => string | false>) {
  const data = new FormData(form);
  const errors: Errors = {};
  for (const [name, rule] of Object.entries(rules)) {
    const message = rule(String(data.get(name) ?? "").trim());
    if (message) errors[name] = message;
  }
  const first = Object.keys(errors)[0];
  if (first) (form.elements.namedItem(first) as HTMLElement | null)?.focus();
  return { data, errors, valid: !first };
}
