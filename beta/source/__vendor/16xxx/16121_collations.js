// Module ID: 16121
// Function ID: 16122
// Name: collations
// Dependencies: [16122]
// Exports: getSupportedCollations

// Module 16121 (collations)
import _mod16122 from "module_16122" /* 16122 */;


export function getSupportedCollations(locale) {
  let closure_0 = locale;
  const collations = _mod16122.collations;
  return collations.filter((item) => {
    function isSupported(item, arg1) {
      let str = arg1;
      if (undefined === arg1) {
        str = "en";
      }
      try {
        const _Intl = Intl;
        const concat = "".concat;
        const combined = "".concat(str, "-u-co-");
        const CollatorResult = Collator(combined.concat(item));
        return CollatorResult.resolvedOptions().collation === item;
      } catch (err) {
        return false;
      }
    }
    return isSupported(item, closure_0);
  });
}
