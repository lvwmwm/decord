// Module ID: 16217
// Function ID: 16218
// Name: CanonicalizeUValue
// Dependencies: [16211]
// Exports: CanonicalizeUValue

// Module 16217 (CanonicalizeUValue)
import _mod16211 from "module_16211" /* 16211 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16211.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
