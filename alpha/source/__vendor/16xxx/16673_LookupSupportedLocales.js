// Module ID: 16673
// Function ID: 16674
// Name: LookupSupportedLocales
// Dependencies: [16674, 16685, 16686]
// Exports: match

// Module 16673 (LookupSupportedLocales)
import _mod16685 from "module_16685" /* 16685 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16685.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16686").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
