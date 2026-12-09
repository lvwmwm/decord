// Module ID: 16089
// Function ID: 16090
// Name: CanonicalizeUValue
// Dependencies: [16083]
// Exports: CanonicalizeUValue

// Module 16089 (CanonicalizeUValue)
import _mod16083 from "module_16083" /* 16083 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16083.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
