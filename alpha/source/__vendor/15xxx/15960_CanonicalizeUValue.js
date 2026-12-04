// Module ID: 15960
// Function ID: 15961
// Name: CanonicalizeUValue
// Dependencies: [15954]
// Exports: CanonicalizeUValue

// Module 15960 (CanonicalizeUValue)
import _mod15954 from "module_15954" /* 15954 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod15954.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
