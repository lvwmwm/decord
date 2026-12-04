// Module ID: 15949
// Function ID: 15950
// Name: FormatNumericToParts
// Dependencies: [15945, 15917]
// Exports: FormatNumericToParts

// Module 15949 (FormatNumericToParts)
import ToString from "ToString" /* 15917 */;
import PartitionNumberPattern from "PartitionNumberPattern" /* 15945 */;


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
