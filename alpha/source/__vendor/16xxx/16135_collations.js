// Module ID: 16135
// Function ID: 16136
// Name: collations
// Dependencies: [16136]
// Exports: getSupportedCollations

// Module 16135 (collations)
import _mod16136 from "module_16136" /* 16136 */;


export function getSupportedCollations(locale) {
  let closure_0 = locale;
  const collations = _mod16136.collations;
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
