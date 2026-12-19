// Module ID: 16530
// Function ID: 16531
// Name: CanonicalizeUValue
// Dependencies: [16524]
// Exports: CanonicalizeUValue

// Module 16530 (CanonicalizeUValue)
import _mod16524 from "module_16524" /* 16524 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16524.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
