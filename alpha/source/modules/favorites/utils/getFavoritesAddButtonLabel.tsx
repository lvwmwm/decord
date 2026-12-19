// Module ID: 14133
// Function ID: 14134
// Name: getFavoritesAddButtonLabel
// Dependencies: [1114, 4012, 2]
// Exports: getFavoritesAddButtonLabel

// Module 14133 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1114 */;
import _modDef4012 from "module_4012" /* 4012 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4012.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef4012.xKXcSu);
  }
  return formatToPlainStringResult;
}
