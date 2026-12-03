// Module ID: 13611
// Function ID: 13612
// Name: getFavoritesAddButtonLabel
// Dependencies: [1112, 3938, 2]
// Exports: getFavoritesAddButtonLabel

// Module 13611 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1112 */;
import _modDef3938 from "module_3938" /* 3938 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef3938.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef3938.xKXcSu);
  }
  return formatToPlainStringResult;
}
