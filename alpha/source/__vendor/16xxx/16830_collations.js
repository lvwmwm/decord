// Module ID: 16830
// Function ID: 16831
// Name: collations
// Dependencies: [16831]
// Exports: getSupportedCollations

// Module 16830 (collations)
import _mod16831 from "module_16831" /* 16831 */;


export function getSupportedCollations(locale) {
  let closure_0 = locale;
  const collations = _mod16831.collations;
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
