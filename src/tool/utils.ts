/**
 * Shared utilities for AI tool execute functions.
 *
 * Deduplicates two patterns repeated across tool factories:
 *   1. buildParams — assemble a provider-pinned params object, dropping
 *      undefined optional fields.
 *   2. errorMessage — extract a string from an unknown caught value.
 */

/**
 * Build a params object for a market-data client call. Required fields
 * (including `provider`) go in `base`; optional fields whose value may
 * be `undefined` go in `optionals` — only defined values are included.
 *
 * Before:
 *   const params: Record<string, unknown> = { symbol, provider: 'fmp' }
 *   if (start_date !== undefined) params.start_date = start_date
 *   if (end_date !== undefined) params.end_date = end_date
 *   if (limit !== undefined) params.limit = limit
 *
 * After:
 *   const params = buildParams({ symbol, provider: 'fmp' }, { start_date, end_date, limit })
 */
export function buildParams(
  base: Record<string, unknown>,
  optionals: Record<string, unknown> = {},
): Record<string, unknown> {
  const params: Record<string, unknown> = { ...base }
  for (const [key, value] of Object.entries(optionals)) {
    if (value !== undefined) params[key] = value
  }
  return params
}

/**
 * Extract a human-readable message from an unknown error value.
 * Replaces the repeated `err instanceof Error ? err.message : String(err)`
 * pattern (~15 call sites across tool and route files).
 */
export function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err)
}
