// Module ID: 16251
// Function ID: 16252
// Name: collations
// Dependencies: [16252]
// Exports: getSupportedCollations

// Module 16251 (collations)
import _mod16252 from "module_16252" /* 16252 */;


export function getSupportedCollations(locale) {
  let closure_0 = locale;
  const collations = _mod16252.collations;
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
