// Module ID: 13783
// Function ID: 13784
// Name: getFavoritesAddButtonLabel
// Dependencies: [1113, 3922, 2]
// Exports: getFavoritesAddButtonLabel

// Module 13783 (getFavoritesAddButtonLabel)
import intl3 from "intl" /* 1113 */;
import _modDef3922 from "module_3922" /* 3922 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/favorites/utils/getFavoritesAddButtonLabel.tsx");

export function getFavoritesAddButtonLabel(length) {
  let formatToPlainStringResult;
  if (length >= 2) {
    const intl2 = intl3.intl;
    const obj = { count: length };
    formatToPlainStringResult = intl2.formatToPlainString(_modDef3922.LbCa8x, obj);
  } else {
    const intl = intl3.intl;
    formatToPlainStringResult = intl.string(_modDef3922.xKXcSu);
  }
  return formatToPlainStringResult;
}
