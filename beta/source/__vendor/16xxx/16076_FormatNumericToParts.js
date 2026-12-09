// Module ID: 16076
// Function ID: 16077
// Name: FormatNumericToParts
// Dependencies: [16072, 16044]
// Exports: FormatNumericToParts

// Module 16076 (FormatNumericToParts)
import ToString from "ToString" /* 16044 */;
import PartitionNumberPattern from "PartitionNumberPattern" /* 16072 */;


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
