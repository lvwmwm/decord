// Module ID: 19440
// Function ID: 19441
// Name: conjureAppSlotsLeftLabel
// Dependencies: [1112, 4356, 2]
// Exports: conjureAppSlotsLeftLabel

// Module 19440 (conjureAppSlotsLeftLabel)
import intl3 from "intl" /* 1112 */;
import _modDef4356 from "module_4356" /* 4356 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureAppSlotsLeftLabel.tsx");

export function conjureAppSlotsLeftLabel(count) {
  let stringResult;
  if (0 === count) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4356.s28pGG);
  } else {
    const intl = intl3.intl;
    const obj = { count };
    stringResult = intl.formatToPlainString(_modDef4356.Wy5aK4, obj);
  }
  return stringResult;
}
