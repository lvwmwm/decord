// Module ID: 19466
// Function ID: 19467
// Name: conjureAppSlotsLeftLabel
// Dependencies: [1113, 4381, 2]
// Exports: conjureAppSlotsLeftLabel

// Module 19466 (conjureAppSlotsLeftLabel)
import intl3 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/create/conjureAppSlotsLeftLabel.tsx");

export function conjureAppSlotsLeftLabel(count) {
  let stringResult;
  if (0 === count) {
    const intl2 = intl3.intl;
    stringResult = intl2.string(_modDef4381.s28pGG);
  } else {
    const intl = intl3.intl;
    const obj = { count };
    stringResult = intl.formatToPlainString(_modDef4381.Wy5aK4, obj);
  }
  return stringResult;
}
