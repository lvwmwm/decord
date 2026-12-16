// Module ID: 16311
// Function ID: 16312
// Name: CanonicalizeUValue
// Dependencies: [16305]
// Exports: CanonicalizeUValue

// Module 16311 (CanonicalizeUValue)
import _mod16305 from "module_16305" /* 16305 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16305.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
