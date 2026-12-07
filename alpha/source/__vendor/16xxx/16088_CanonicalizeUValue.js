// Module ID: 16088
// Function ID: 16089
// Name: CanonicalizeUValue
// Dependencies: [16082]
// Exports: CanonicalizeUValue

// Module 16088 (CanonicalizeUValue)
import _mod16082 from "module_16082" /* 16082 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16082.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
