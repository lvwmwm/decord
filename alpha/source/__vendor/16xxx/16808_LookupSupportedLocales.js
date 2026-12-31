// Module ID: 16808
// Function ID: 16809
// Name: LookupSupportedLocales
// Dependencies: [16809, 16820, 16821]
// Exports: match

// Module 16808 (LookupSupportedLocales)
import _mod16820 from "module_16820" /* 16820 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16820.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16821").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
