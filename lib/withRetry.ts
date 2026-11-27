import type { Result } from "./fetchJson";

export async function withRetry<T>(
  fn: () => Promise<Result<T>>,
  attempts = 3,
  baseDelayMs = 300
): Promise<Result<T>> {
  let result = await fn();

  for (let i = 1; i < attempts; i++) {
    if (!result.error || !result.error.retryable) return result;

    const delay = baseDelayMs * 2 ** (i - 1) + Math.random() * 111;
    await new Promise((resolve) => setTimeout(resolve, delay));

    result = await fn();
  }

  return result;
}