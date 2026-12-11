// Module ID: 13872
// Function ID: 13873
// Name: getFavoritesAddButtonLabel
// Dependencies: [1113, 3961, 2]
// Exports: getFavoritesAddButtonLabel

// Module 13872 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1113 */;
import _modDef3961 from "module_3961" /* 3961 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef3961.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef3961.xKXcSu);
  }
  return formatToPlainStringResult;
}
