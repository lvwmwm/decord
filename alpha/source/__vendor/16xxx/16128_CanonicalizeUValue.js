// Module ID: 16128
// Function ID: 16129
// Name: CanonicalizeUValue
// Dependencies: [16122]
// Exports: CanonicalizeUValue

// Module 16128 (CanonicalizeUValue)
import _mod16122 from "module_16122" /* 16122 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16122.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
