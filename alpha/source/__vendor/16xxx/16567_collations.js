// Module ID: 16567
// Function ID: 16568
// Name: collations
// Dependencies: [16568]
// Exports: getSupportedCollations

// Module 16567 (collations)
import _mod16568 from "module_16568" /* 16568 */;


export function getSupportedCollations(locale) {
  let closure_0 = locale;
  const collations = _mod16568.collations;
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
