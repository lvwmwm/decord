// Module ID: 16462
// Function ID: 16463
// Name: FormatNumericToParts
// Dependencies: [16458, 16430]
// Exports: FormatNumericToParts

// Module 16462 (FormatNumericToParts)
import ToString from "ToString" /* 16430 */;
import PartitionNumberPattern from "PartitionNumberPattern" /* 16458 */;


export function FormatNumericToParts(arg0, isNaN, getInternalSlots) {
  let length;
  const result = PartitionNumberPattern.PartitionNumberPattern(getInternalSlots.getInternalSlots(arg0), isNaN);
  let num = 0;
  const ArrayCreateResult = ToString.ArrayCreate(0);
  if (0 < result.length) {
    do {
      let iter = result[num];
      let obj = { type: iter.type, value: iter.value };
      let arr = ArrayCreateResult.push(obj);
      num = num + 1;
      length = result.length;
    } while (num < length);
  }
  return ArrayCreateResult;
}
