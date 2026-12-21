// Module ID: 16527
// Function ID: 16528
// Name: FormatNumericToParts
// Dependencies: [16523, 16495]
// Exports: FormatNumericToParts

// Module 16527 (FormatNumericToParts)
import ToString from "ToString" /* 16495 */;
import PartitionNumberPattern from "PartitionNumberPattern" /* 16523 */;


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
