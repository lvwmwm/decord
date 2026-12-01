// Module ID: 15681
// Function ID: 15682
// Name: LookupSupportedLocales
// Dependencies: [15682, 15693, 15694]
// Exports: match

// Module 15681 (LookupSupportedLocales)
import _mod15693 from "module_15693" /* 15693 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod15693.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_15694").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
