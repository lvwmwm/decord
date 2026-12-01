// Module ID: 15691
// Function ID: 15692
// Name: CanonicalizeUValue
// Dependencies: [15685]
// Exports: CanonicalizeUValue

// Module 15691 (CanonicalizeUValue)
import _mod15685 from "module_15685" /* 15685 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod15685.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
