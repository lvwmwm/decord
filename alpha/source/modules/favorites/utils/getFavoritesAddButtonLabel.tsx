// Module ID: 14065
// Function ID: 14066
// Name: getFavoritesAddButtonLabel
// Dependencies: [1114, 4042, 2]
// Exports: getFavoritesAddButtonLabel

// Module 14065 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1114 */;
import _modDef4042 from "module_4042" /* 4042 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4042.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef4042.xKXcSu);
  }
  return formatToPlainStringResult;
}
