// Module ID: 16674
// Function ID: 16675
// Name: CanonicalizeUValue
// Dependencies: [16668]
// Exports: CanonicalizeUValue

// Module 16674 (CanonicalizeUValue)
import _mod16668 from "module_16668" /* 16668 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16668.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
