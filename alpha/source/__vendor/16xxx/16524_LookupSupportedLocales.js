// Module ID: 16524
// Function ID: 16525
// Name: LookupSupportedLocales
// Dependencies: [16525, 16536, 16537]
// Exports: match

// Module 16524 (LookupSupportedLocales)
import _mod16536 from "module_16536" /* 16536 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16536.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16537").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
