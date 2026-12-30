// Module ID: 16796
// Function ID: 16797
// Name: CanonicalizeUValue
// Dependencies: [16790]
// Exports: CanonicalizeUValue

// Module 16796 (CanonicalizeUValue)
import _mod16790 from "module_16790" /* 16790 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16790.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
