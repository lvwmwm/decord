// Module ID: 16572
// Function ID: 16573
// Name: collations
// Dependencies: [16573]
// Exports: getSupportedCollations

// Module 16572 (collations)
import _mod16573 from "module_16573" /* 16573 */;


export function getSupportedCollations(locale) {
  let closure_0 = locale;
  const collations = _mod16573.collations;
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
