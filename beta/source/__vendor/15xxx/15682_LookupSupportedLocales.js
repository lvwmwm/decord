// Module ID: 15682
// Function ID: 15683
// Name: LookupSupportedLocales
// Dependencies: [15683, 15694, 15695]
// Exports: match

// Module 15682 (LookupSupportedLocales)
import _mod15694 from "module_15694" /* 15694 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod15694.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_15695").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
