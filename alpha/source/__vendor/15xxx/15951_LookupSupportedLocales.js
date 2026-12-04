// Module ID: 15951
// Function ID: 15952
// Name: LookupSupportedLocales
// Dependencies: [15952, 15963, 15964]
// Exports: match

// Module 15951 (LookupSupportedLocales)
import _mod15963 from "module_15963" /* 15963 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod15963.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_15964").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
