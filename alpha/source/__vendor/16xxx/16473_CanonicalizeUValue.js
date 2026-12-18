// Module ID: 16473
// Function ID: 16474
// Name: CanonicalizeUValue
// Dependencies: [16467]
// Exports: CanonicalizeUValue

// Module 16473 (CanonicalizeUValue)
import _mod16467 from "module_16467" /* 16467 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16467.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
