// Module ID: 16350
// Function ID: 16351
// Name: CanonicalizeUValue
// Dependencies: [16344]
// Exports: CanonicalizeUValue

// Module 16350 (CanonicalizeUValue)
import _mod16344 from "module_16344" /* 16344 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod16344.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
