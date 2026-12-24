// Module ID: 14306
// Function ID: 14307
// Name: getFavoritesAddButtonLabel
// Dependencies: [1114, 4077, 2]
// Exports: getFavoritesAddButtonLabel

// Module 14306 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4077.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef4077.xKXcSu);
  }
  return formatToPlainStringResult;
}
