// Module ID: 19436
// Function ID: 19437
// Name: conjureAppSlotsLeftLabel
// Dependencies: [1113, 4379, 2]
// Exports: conjureAppSlotsLeftLabel

// Module 19436 (conjureAppSlotsLeftLabel)
import intl3 from "intl" /* 1113 */;
import _modDef4379 from "module_4379" /* 4379 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureAppSlotsLeftLabel.tsx");

export function conjureAppSlotsLeftLabel(count) {
  let stringResult;
  if (0 === count) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4379.s28pGG);
  } else {
    const intl = intl3.intl;
    const obj = { count };
    stringResult = intl.formatToPlainString(_modDef4379.Wy5aK4, obj);
  }
  return stringResult;
}
