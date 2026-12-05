// Module ID: 13737
// Function ID: 13738
// Name: getFavoritesAddButtonLabel
// Dependencies: [1113, 3920, 2]
// Exports: getFavoritesAddButtonLabel

// Module 13737 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1113 */;
import _modDef3920 from "module_3920" /* 3920 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef3920.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef3920.xKXcSu);
  }
  return formatToPlainStringResult;
}
