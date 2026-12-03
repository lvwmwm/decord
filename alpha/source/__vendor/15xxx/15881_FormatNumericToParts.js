// Module ID: 15881
// Function ID: 15882
// Name: FormatNumericToParts
// Dependencies: [15877, 15849]
// Exports: FormatNumericToParts

// Module 15881 (FormatNumericToParts)
import ToString from "ToString" /* 15849 */;
import PartitionNumberPattern from "PartitionNumberPattern" /* 15877 */;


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
