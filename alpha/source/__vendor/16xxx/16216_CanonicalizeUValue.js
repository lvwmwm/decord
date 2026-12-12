// Module ID: 16216
// Function ID: 16217
// Name: CanonicalizeUValue
// Dependencies: [16210]
// Exports: CanonicalizeUValue

// Module 16216 (CanonicalizeUValue)
import _mod16210 from "module_16210" /* 16210 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16210.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
