// Module ID: 13973
// Function ID: 13974
// Name: getFavoritesAddButtonLabel
// Dependencies: [1114, 4031, 2]
// Exports: getFavoritesAddButtonLabel

// Module 13973 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1114 */;
import _modDef4031 from "module_4031" /* 4031 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef4031.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef4031.xKXcSu);
  }
  return formatToPlainStringResult;
}
