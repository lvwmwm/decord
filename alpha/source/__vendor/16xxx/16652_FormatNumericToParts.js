// Module ID: 16652
// Function ID: 16653
// Name: FormatNumericToParts
// Dependencies: [16648, 16620]
// Exports: FormatNumericToParts

// Module 16652 (FormatNumericToParts)
import ToString from "ToString" /* 16620 */;
import PartitionNumberPattern from "PartitionNumberPattern" /* 16648 */;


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
