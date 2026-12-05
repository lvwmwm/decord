// Module ID: 15947
// Function ID: 15948
// Name: FormatNumericRange
// Dependencies: [15948]
// Exports: FormatNumericRange

// Module 15947 (FormatNumericRange)
import PartitionNumberRangePattern from "PartitionNumberRangePattern" /* 15948 */;


export function FormatNumericRange(arg0, isNaN, isNaN2, getInternalSlots) {
  const obj = { getInternalSlots: getInternalSlots.getInternalSlots };
  const result = PartitionNumberRangePattern.PartitionNumberRangePattern(arg0, isNaN, isNaN2, obj);
  const mapped = result.map((value) => value.value);
  return mapped.join("");
}
