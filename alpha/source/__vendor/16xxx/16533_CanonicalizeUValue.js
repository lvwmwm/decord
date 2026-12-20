// Module ID: 16533
// Function ID: 16534
// Name: CanonicalizeUValue
// Dependencies: [16527]
// Exports: CanonicalizeUValue

// Module 16533 (CanonicalizeUValue)
import _mod16527 from "module_16527" /* 16527 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16527.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
