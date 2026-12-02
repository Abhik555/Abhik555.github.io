export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function isTodoValue(value?: string | null): boolean {
  if (!value) return true;
  const trimmed = value.trim();
  return trimmed.length === 0 || trimmed.toUpperCase().startsWith("TODO");
}

export function isRealUrl(value?: string | null): value is string {
  if (isTodoValue(value)) return false;
  return /^https?:\/\//i.test(value!.trim());
}
