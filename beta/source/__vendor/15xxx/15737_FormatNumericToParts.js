// Module ID: 15737
// Function ID: 15738
// Name: FormatNumericToParts
// Dependencies: [15733, 15705]
// Exports: FormatNumericToParts

// Module 15737 (FormatNumericToParts)
import ToString from "ToString" /* 15705 */;
import PartitionNumberPattern from "PartitionNumberPattern" /* 15733 */;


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
