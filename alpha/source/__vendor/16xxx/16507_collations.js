// Module ID: 16507
// Function ID: 16508
// Name: collations
// Dependencies: [16508]
// Exports: getSupportedCollations

// Module 16507 (collations)
import _mod16508 from "module_16508" /* 16508 */;


export function getSupportedCollations(locale) {
  let closure_0 = locale;
  const collations = _mod16508.collations;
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
