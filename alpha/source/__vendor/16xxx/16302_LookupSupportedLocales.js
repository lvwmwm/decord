// Module ID: 16302
// Function ID: 16303
// Name: LookupSupportedLocales
// Dependencies: [16303, 16314, 16315]
// Exports: match

// Module 16302 (LookupSupportedLocales)
import _mod16314 from "module_16314" /* 16314 */;

const require = globalThis.__r;


export function match(arg0, arg1, arg2, algorithm) {
  let closure_0 = arg2;
  const ResolveLocale = require("ResolveLocale").ResolveLocale;
  const result = _mod16314.CanonicalizeLocaleList(arg0);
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
export const LookupSupportedLocales = require("module_16315").LookupSupportedLocales;
export const ResolveLocale = require("ResolveLocale").ResolveLocale;
