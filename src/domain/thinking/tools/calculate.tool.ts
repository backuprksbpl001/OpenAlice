/**
 * Safe mathematical expression evaluation
 *
 * Only allows numbers and basic arithmetic operators, preventing code injection.
 * Uses an isolated Function constructor (no access to scope variables) instead
 * of eval() to eliminate arbitrary code-execution risk.
 */
export function calculate(expression: string): number {
  try {
    // Safety check: only allow digits, arithmetic operators, parentheses,
    // decimal points, and whitespace. The regex is anchored and uses a
    // character class (the dot is literal inside []).
    if (!/^[\d+\-*/().\s]+$/.test(expression)) {
      throw new Error(
        'Invalid expression: only numbers and basic operators allowed',
      );
    }

    // Reject empty or whitespace-only input
    if (/^\s*$/.test(expression)) {
      throw new Error('Empty expression');
    }

    // Use Function constructor in strict mode — no access to local scope,
    // and the allowlist above prevents constructing identifiers or strings.
    // eslint-disable-next-line @typescript-eslint/no-implied-eval
    const fn = new Function(`"use strict"; return (${expression});`) as () => unknown;
    const result = fn();

    if (typeof result !== 'number' || !isFinite(result)) {
      throw new Error('Invalid calculation result');
    }
    // Precision control: round to 4 decimal places
    return Math.round(result * 10000) / 10000;
  } catch (error) {
    throw new Error(
      `Calculation error: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}
