// The roast itself, and the small gate that keeps it inside the house rules:
// one line, 1 to 200 characters, never only whitespace.
export const ROAST_LINE =
  "My alarm clock doesn't know what a weekend is — it rang at 6 AM on a Saturday like a snitch with a perfect attendance record.";

export const MAX_CHARS = 200;

export function validateRoast(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length < 1) {
    throw new Error("roast is empty");
  }
  if (trimmed.length > MAX_CHARS) {
    throw new Error(`roast is ${trimmed.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("roast must be a single line");
  }
  return trimmed;
}
