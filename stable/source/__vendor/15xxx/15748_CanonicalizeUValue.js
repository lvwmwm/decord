// Module ID: 15748
// Function ID: 15749
// Name: CanonicalizeUValue
// Dependencies: [15742]
// Exports: CanonicalizeUValue

// Module 15748 (CanonicalizeUValue)
import _mod15742 from "module_15742" /* 15742 */;


export function CanonicalizeUValue(formatted, localeMatcher) {
  formatted = localeMatcher.toLowerCase();
  _mod15742.invariant(undefined !== formatted, "ukey must be defined");
  return formatted;
}
