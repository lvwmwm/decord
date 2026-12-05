// Module ID: 16032
// Function ID: 16033
// Name: CanonicalizeUValue
// Dependencies: [16026]
// Exports: CanonicalizeUValue

// Module 16032 (CanonicalizeUValue)
import _mod16026 from "module_16026" /* 16026 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16026.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
