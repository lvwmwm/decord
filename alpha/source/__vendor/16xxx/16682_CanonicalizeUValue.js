// Module ID: 16682
// Function ID: 16683
// Name: CanonicalizeUValue
// Dependencies: [16676]
// Exports: CanonicalizeUValue

// Module 16682 (CanonicalizeUValue)
import _mod16676 from "module_16676" /* 16676 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16676.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
