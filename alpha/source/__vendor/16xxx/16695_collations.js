// Module ID: 16695
// Function ID: 16696
// Name: collations
// Dependencies: [16696]
// Exports: getSupportedCollations

// Module 16695 (collations)
import _mod16696 from "module_16696" /* 16696 */;


export function getSupportedCollations(locale) {
  let closure_0 = locale;
  const collations = _mod16696.collations;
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
