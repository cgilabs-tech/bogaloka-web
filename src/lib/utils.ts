export type ClassValue =
  | string
  | number
  | null
  | undefined
  | false
  | ClassValue[];

function flatten(value: ClassValue, result: string[]) {
  if (!value) return;
  if (Array.isArray(value)) {
    value.forEach((item) => flatten(item, result));
    return;
  }
  result.push(String(value));
}

export function cn(...inputs: ClassValue[]) {
  const result: string[] = [];
  inputs.forEach((input) => flatten(input, result));
  return result.join(" ");
}

export function formatIndex(value: string) {
  return value.padStart(2, "0");
}

export function createReferenceId(prefix = "BL") {
  const stamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${stamp}-${random}`;
}
