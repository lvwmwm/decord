// Module ID: 16664
// Function ID: 16665
// Name: LookupSupportedLocales
// Dependencies: [16665, 16676, 16677]
// Exports: match

// Module 16664 (LookupSupportedLocales)
import _mod16676 from "module_16676" /* 16676 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16676.CanonicalizeLocaleList(arg0);
  let str;
  if (null != algorithm) {
    str = algorithm.algorithm;
  }
  if (!str) {
    str = "best fit";
  }
  const obj = { localeMatcher: str };
  return ResolveLocale(arg1, result, obj, [], {}, () => closure_0).locale;
}
export const LookupSupportedLocales = require("module_16677").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
