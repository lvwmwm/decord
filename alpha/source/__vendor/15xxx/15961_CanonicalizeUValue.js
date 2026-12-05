// Module ID: 15961
// Function ID: 15962
// Name: CanonicalizeUValue
// Dependencies: [15955]
// Exports: CanonicalizeUValue

// Module 15961 (CanonicalizeUValue)
import _mod15955 from "module_15955" /* 15955 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod15955.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
