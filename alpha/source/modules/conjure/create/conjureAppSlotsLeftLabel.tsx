// Module ID: 19389
// Function ID: 19390
// Name: conjureAppSlotsLeftLabel
// Dependencies: [1113, 4345, 2]
// Exports: conjureAppSlotsLeftLabel

// Module 19389 (conjureAppSlotsLeftLabel)
import intl3 from "intl" /* 1113 */;
import _modDef4345 from "module_4345" /* 4345 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureAppSlotsLeftLabel.tsx");

export function conjureAppSlotsLeftLabel(count) {
  let stringResult;
  if (0 === count) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4345.s28pGG);
  } else {
    const intl = intl3.intl;
    const obj = { count };
    stringResult = intl.formatToPlainString(_modDef4345.Wy5aK4, obj);
  }
  return stringResult;
}
