// Module ID: 16663
// Function ID: 16664
// Name: CanonicalizeUValue
// Dependencies: [16657]
// Exports: CanonicalizeUValue

// Module 16663 (CanonicalizeUValue)
import _mod16657 from "module_16657" /* 16657 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16657.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
