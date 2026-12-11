// Module ID: 13855
// Function ID: 13856
// Name: getFavoritesAddButtonLabel
// Dependencies: [1113, 3959, 2]
// Exports: getFavoritesAddButtonLabel

// Module 13855 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1113 */;
import _modDef3959 from "module_3959" /* 3959 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef3959.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef3959.xKXcSu);
  }
  return formatToPlainStringResult;
}
