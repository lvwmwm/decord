// Module ID: 16309
// Function ID: 16310
// Name: CanonicalizeUValue
// Dependencies: [16303]
// Exports: CanonicalizeUValue

// Module 16309 (CanonicalizeUValue)
import _mod16303 from "module_16303" /* 16303 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16303.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
