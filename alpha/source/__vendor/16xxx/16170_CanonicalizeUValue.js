// Module ID: 16170
// Function ID: 16171
// Name: CanonicalizeUValue
// Dependencies: [16164]
// Exports: CanonicalizeUValue

// Module 16170 (CanonicalizeUValue)
import _mod16164 from "module_16164" /* 16164 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16164.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
