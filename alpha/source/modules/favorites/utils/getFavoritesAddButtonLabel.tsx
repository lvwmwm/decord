// Module ID: 14042
// Function ID: 14043
// Name: getFavoritesAddButtonLabel
// Dependencies: [1114, 4034, 2]
// Exports: getFavoritesAddButtonLabel

// Module 14042 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1114 */;
import _modDef4034 from "module_4034" /* 4034 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4034.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef4034.xKXcSu);
  }
  return formatToPlainStringResult;
}
