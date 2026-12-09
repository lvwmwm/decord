// Module ID: 13815
// Function ID: 13816
// Name: getFavoritesAddButtonLabel
// Dependencies: [1113, 3925, 2]
// Exports: getFavoritesAddButtonLabel

// Module 13815 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1113 */;
import _modDef3925 from "module_3925" /* 3925 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef3925.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef3925.xKXcSu);
  }
  return formatToPlainStringResult;
}
