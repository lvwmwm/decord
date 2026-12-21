// Module ID: 16529
// Function ID: 16530
// Name: LookupSupportedLocales
// Dependencies: [16530, 16541, 16542]
// Exports: match

// Module 16529 (LookupSupportedLocales)
import _mod16541 from "module_16541" /* 16541 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16541.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16542").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
