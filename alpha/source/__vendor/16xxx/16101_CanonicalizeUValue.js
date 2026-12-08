// Module ID: 16101
// Function ID: 16102
// Name: CanonicalizeUValue
// Dependencies: [16095]
// Exports: CanonicalizeUValue

// Module 16101 (CanonicalizeUValue)
import _mod16095 from "module_16095" /* 16095 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16095.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
