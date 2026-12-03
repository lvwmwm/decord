// Module ID: 15892
// Function ID: 15893
// Name: CanonicalizeUValue
// Dependencies: [15886]
// Exports: CanonicalizeUValue

// Module 15892 (CanonicalizeUValue)
import _mod15886 from "module_15886" /* 15886 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod15886.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
