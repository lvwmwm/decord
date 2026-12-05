// Module ID: 15950
// Function ID: 15951
// Name: FormatNumericToParts
// Dependencies: [15946, 15918]
// Exports: FormatNumericToParts

// Module 15950 (FormatNumericToParts)
import ToString from "ToString" /* 15918 */;
import PartitionNumberPattern from "PartitionNumberPattern" /* 15946 */;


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
